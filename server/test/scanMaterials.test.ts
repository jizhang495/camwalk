import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import * as T from 'three'
import { barkFiles, surface, woodTexture } from '../../client/src/three/materials'

const folder = new URL('../../client/public/materials/', import.meta.url)
const scans = readdirSync(folder).filter((file) => file.endsWith('-rough.jpg'))

test('Custom trunks borrow the two grove maps and keep the painted colour if the scan fails', () => {
  woodTexture(barkFiles[0], new T.DataTexture(new Uint8Array(4), 1, 1))
  const fallback = surface('bark') as T.MeshStandardMaterial
  assert.equal(fallback.map, null)
  assert.equal(fallback.color.getHex(), 0xffffff)
  fallback.dispose()
  const [colour, normal] = barkFiles.map((file) => woodTexture(file, new T.Texture()))
  const mat = surface('bark') as T.MeshStandardMaterial
  assert.equal(mat.map, colour)
  assert.equal(mat.normalMap, normal)
  assert.equal(colour.colorSpace, T.SRGBColorSpace)
  assert.equal(normal.colorSpace, T.NoColorSpace)
  for (const tex of [colour, normal]) {
    assert.equal(tex.userData.shared, true)
    assert.equal(tex.wrapS, T.RepeatWrapping)
    assert.equal(tex.wrapT, T.RepeatWrapping)
  }
  mat.dispose()
})

test('Single-channel roughness preserves every sample used by both wear and reflections', async () => {
  assert.ok(scans.length)
  for (const file of scans) {
    const image = sharp(fileURLToPath(new URL(file, folder)))
    const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })
    for (let i = 0; i < data.length && info.channels > 1; i += info.channels)
      if (data[i] !== data[i + 1]) assert.fail(file + ' has separate red and green data')
  }
})

test('Stone and slate remove the mean tilt only when their normal scan is present', async (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const programs = new Set<string>()
  for (const name of ['stone', 'slate']) {
    const mat = surface(name)
    assert.ok(mat instanceof T.MeshStandardMaterial)
    const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
    mat.onBeforeCompile(shader, {} as T.WebGLRenderer)
    programs.add(mat.customProgramCacheKey())
    const mean = shader.uniforms.mineralMean.value as T.Vector4
    const normals = await sharp(fileURLToPath(new URL(name + '-normal.jpg', folder))).stats()
    const rough = await sharp(fileURLToPath(new URL(name + '-rough.jpg', folder))).stats()
    assert.ok(Math.abs(normals.channels[0].mean / 127.5 - 1 - mean.x) < 0.002)
    assert.ok(Math.abs(normals.channels[1].mean / 127.5 - 1 - mean.y) < 0.002)
    assert.ok(Math.abs(rough.channels[0].mean / 255 - mean.z) < 0.002)
    const { fragmentShader } = shader
    assert.match(
      fragmentShader,
      /textureSize\(normalMap, 0\).x > 1\) mapN.xy -= mineralMean.xy;[\s\S]*mapN.z = sqrt/
    )
    assert.match(fragmentShader, /textureSize\(roughnessMap, 0\).x > 1 \? texelRoughness.r - mineralMean.z/)
    // Count both alternatives of Three's object/tangent-space normal branch.
    const original = T.ShaderChunk.normal_fragment_maps + T.ShaderChunk.roughnessmap_fragment
    const reads = (s: string) => s.match(/texture2D\(/g)?.length
    assert.equal(reads(fragmentShader), reads(original))
    mat.dispose()
  }
  assert.equal(programs.size, 1)
})

test('Scanned surfaces and clones sample red and share only matching programs', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const surfaces = [
    ...scans.map((file) => file.replace(/-rough\.jpg$/, '')),
    'enamel',
    'portland',
    'render',
    'castConcrete',
    'concreteBlock',
    'ribbedMetal',
    'paintedStock',
    'brindle',
    'york',
    'wornFlags',
    'greenSetts',
    'graniteFan',
    'aggregate',
    'marking',
    'tactile',
    'xuGravel',
  ]
  const programs = new Map<string, string>()
  for (const name of surfaces) {
    for (const instanced of [false, true]) {
      const source = surface(name, instanced)
      for (const mat of [source, source.clone()]) {
        assert.ok(mat instanceof T.MeshStandardMaterial)
        assert.equal(mat.roughnessMap?.format, T.RedFormat, name)
        assert.equal(mat.normalMap?.format, T.RGFormat, name)
        const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
        mat.onBeforeCompile(shader, {} as T.WebGLRenderer)
        assert.match(shader.fragmentShader, /(?:mapN|relief)\.z\s*=\s*sqrt\(max\(/, name)
        assert.match(shader.fragmentShader, /texelRoughness\.r|textureGrad\(roughnessMap,[^)]*\)\.r/, name)
        assert.doesNotMatch(shader.fragmentShader, /texelRoughness\.g|\(roughnessMap,[^)]*\)\.g/, name)
        const key = mat.customProgramCacheKey()
        const code = shader.vertexShader + shader.fragmentShader
        assert.equal(programs.get(key) ?? code, code, name)
        programs.set(key, code)
        mat.dispose()
      }
    }
  }
  const plain = ['cobble', 'setts', 'pavers', 'pavement', 'herringbone'].map((name) => surface(name))
  assert.equal(new Set(plain.map((m) => m.customProgramCacheKey())).size, 1)
  assert.equal(new Set(plain.map((m) => (m as T.MeshStandardMaterial).map)).size, plain.length)
  for (const mat of plain) mat.dispose()
  assert.match(T.ShaderChunk.roughnessmap_fragment, /texelRoughness\.g/)
})
