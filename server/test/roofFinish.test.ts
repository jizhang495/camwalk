import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Kit } from '../../client/src/three/kit'
import { surface, texture } from '../../client/src/three/materials'
import { coat } from '../../client/src/three/regional/homeFinish'
import { area, heightAt, type HomePlan } from '../../client/src/three/regional/homePlan'
import { tiles, type Slope } from '../../client/src/three/regional/homeRoof'
import { roofMeans } from '../../client/src/three/regional/roofFinish'
import { representative } from '../../tools/materials/representative'

test('Both roof gauges share aggregate maps and only the aged finishes use the extra program', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const programs = new Set<string>(),
    keys = new Set<string>()
  for (const [name, width, gauge, interlock] of [
    ['plainClay', 0.165, 0.1, 0],
    ['concreteTile', 0.3, 0.32, 1],
    ['agedClay', 0.165, 0.1, 0],
    ['mossyClay', 0.165, 0.1, 0],
  ] as const) {
    const source = surface(name)
    for (const mat of [source, source.clone()]) {
      assert.ok(mat instanceof T.MeshStandardMaterial)
      assert.equal(mat.map, texture('asphalt'))
      assert.equal(mat.normalMap, texture('asphalt', 'normal'))
      assert.equal(mat.normalMap?.format, T.RGFormat)
      assert.equal(mat.roughnessMap, texture('asphalt', 'rough'))
      assert.equal(mat.roughnessMap?.format, T.RedFormat)
      assert.deepEqual(mat.color.toArray(), representative(name, new T.Color(0xffffff)))
      const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
      mat.onBeforeCompile(shader, {} as T.WebGLRenderer)
      const { x, y, z } = shader.uniforms.tileLayout.value as T.Vector3
      assert.ok(Math.abs(width * x * mat.map!.repeat.x - 1) < 1e-6)
      assert.ok(Math.abs(gauge * y * mat.map!.repeat.y - 1) < 1e-6)
      assert.equal(z, interlock)
      const aged = name === 'agedClay' || name === 'mossyClay'
      assert.equal(shader.uniforms.roofMoss?.value, aged ? Number(name === 'mossyClay') : undefined)
      assert.match(shader.fragmentShader, /texelRoughness\.r/)
      assert.match(shader.fragmentShader, /mapN\.z = sqrt[\s\S]+turn \* tbn/)
      assert.match(shader.fragmentShader, /roughnessFactor -= [^;]*mix\(\.5, fired, detail\)/)
      assert.doesNotMatch(shader.fragmentShader, /texelRoughness\.g/)
      programs.add(shader.vertexShader + shader.fragmentShader)
      keys.add(mat.customProgramCacheKey())
      mat.dispose()
    }
  }
  assert.equal(keys.size, 2)
  assert.equal(programs.size, 2)
  assert.ok(!keys.has(surface('asphalt').customProgramCacheKey()))
})

const slope: Slope = {
  ring: [
    [0, 0],
    [4, 0],
    [4, 3],
    [0, 3],
  ],
  plane: [0, 0.6, 5],
}
function draw(cover: string, roof = slope, x = 120, far = false, scope: Kit['scope'] = 'district', lift = 0) {
  const tris: Parameters<Kit['tri']>[] = []
  const kit = {
    scope,
    tri: (...args) => {
      tris.push(args)
    },
  } as Kit
  const plan = { frame: { x, z: 17, dx: 1, dz: 0 }, eaves: 5, far } as HomePlan
  tiles(kit, plan, roof, cover, lift)
  return tris
}

test('Courses cross the party wall without changing the slope, splitting by colour or adding rows of faces', () => {
  for (const [cover, material] of [
    ['plain', 'plainClay'],
    ['concrete', 'concreteTile'],
  ]) {
    const left = draw(cover + ':#884d36')
    const right = draw(cover + ':#725340', slope, 124)
    assert.equal(left.length, 2)
    assert.equal(left[0][3], material + ':#884d36')
    assert.equal(right[0][3], material + ':#725340')
    assert.deepEqual(left[0][4]![1], right[0][4]![0])
    assert.deepEqual(left[0][4]![2], right[1][4]![2])
    assert.ok(draw(cover, slope, 0, false, 'building').every((t) => t[3].startsWith('slate:')))
    assert.ok(draw(cover, { ...slope, plane: [0, 0, 5] }).every((t) => t[3].startsWith('matte:')))
  }
})

test('Long slate planes retain the surveyed outline and UV scale over multiple repeats', () => {
  const roof: Slope = {
    ring: [
      [-1, 0],
      [4, 0],
      [3.5, 8],
      [-0.5, 8],
    ],
    plane: [0.25, 0.95, 4.3],
  }
  const lift = 0.004
  for (const scope of ['district', 'building'] as const) {
    const tris = draw('slate', roof, -350, false, scope, lift)
    assert.equal(tris.length, 2)
    let footprint = 0
    for (const [a, b, c, tint, uv] of tris) {
      assert.match(tint, /^slate:/)
      assert.ok(uv)
      const corners = [a, b, c]
      footprint += area(corners.map(([x, , z]) => [x, -z]))
      for (const [i, [x, y, z]] of corners.entries()) {
        assert.ok(roof.ring.some(([u, v]) => x === u && -z === v))
        assert.equal(y, heightAt(roof.plane, [x, -z]) + lift)
        const metres = Math.hypot(x - a[0], y - a[1], z - a[2])
        const span = Math.hypot(uv[i][0] - uv[0][0], uv[i][1] - uv[0][1])
        assert.ok(Math.abs(span - metres * coat('slate').scale) < 1e-6)
      }
    }
    assert.equal(footprint, area(roof.ring))
  }
})

test('Pantile rolls cover the measured hip once and meet the same colour target in the flat version', () => {
  const hip: Slope = {
    ring: [
      [0, 0],
      [4, 0],
      [3, 3],
      [0, 3],
    ],
    plane: [-0.2, 0.55, 3],
  }
  const target = '#d98e6a'
  const high = draw('pantile:' + target)
  assert.equal(high.length, 2)
  assert.match(high[0][3], /^pantile:/)
  for (const far of [false, true]) {
    const tris = draw('pantile:' + target, hip, -901, far)
    const skin = tris.filter((t) => t[3].startsWith('pantile:'))
    assert.ok(far ? tris.length === 2 : skin.length > 30 && tris.length < 240)
    let footprint = 0,
      peak = 0
    for (const [a, b, c] of skin) {
      footprint += area([a, b, c].map(([x, , z]) => [x, -z]))
      for (const [x, y, z] of [a, b, c]) {
        const lift = y - heightAt(hip.plane, [x, -z])
        assert.ok(lift > -1e-6 && lift <= 0.045001)
        peak = Math.max(peak, lift)
      }
    }
    assert.ok(Math.abs(footprint - area(hip.ring)) < 1e-4)
    assert.ok(far ? peak < 1e-6 : peak > 0.044)
    const tint = new T.Color(skin[0][3].split(':')[1]).multiplyScalar(skin[0][5]![0])
    const mean = tint.multiply(new T.Color(...roofMeans.pantile))
    const expected = new T.Color(target)
    assert.ok(
      Math.max(Math.abs(mean.r - expected.r), Math.abs(mean.g - expected.g), Math.abs(mean.b - expected.b)) <
        0.003
    )
  }
})
