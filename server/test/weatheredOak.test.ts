import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { finish } from '../../client/src/export/materials/finish'
import { surface } from '../../client/src/three/materials'
import { releaseWeatheredOak } from '../../client/src/three/weatheredOak'
import { representative } from '../../tools/materials/representative'

test('Oak boards share filtered, lengthwise grain and retain the authored mean tint', (t) => {
  const name = 'weatheredOak'
  const a = surface(name)
  const b = surface(name)
  t.after(() => {
    a.dispose()
    b.dispose()
    releaseWeatheredOak()
  })
  function grain(mat: T.Material) {
    const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
    mat.onBeforeCompile(shader, {} as T.WebGLRenderer)
    assert.match(shader.fragmentShader, /fwidth\(oakMetres\)/)
    return shader.uniforms.oakGrain.value
  }
  const map = grain(a)
  assert.ok(map instanceof T.DataTexture)
  assert.equal(grain(b), map)
  assert.equal(map.format, T.RedFormat)
  assert.equal(map.minFilter, T.LinearMipmapLinearFilter)
  assert.ok(map.generateMipmaps)
  const { data, width } = map.image
  assert.ok(data instanceof Uint8Array)
  const mean = data.reduce((sum, v) => sum + v, 0) / data.length
  assert.ok(Math.abs(mean - 128) <= 0.5)
  // Compare equal 15 mm offsets in each direction. A solid stripe would
  // lack the variation along the grain visible in the Trinity photograph.
  const change = (d: number) => data.reduce((sum, v, i) => sum + Math.abs(v - data[(i + d) % data.length]), 0)
  assert.ok(change(width) > 0 && change(width) < change(3))

  assert.ok(a instanceof T.MeshStandardMaterial)
  a.name = name
  a.color.set('#66646d')
  const { material, tint } = finish(a, false, new Map(), new Set())
  assert.equal(material.name, 'camwalk:weatheredOak')
  assert.equal(material.map, null)
  assert.deepEqual(tint.toArray(), representative(name, a.color))
  material.dispose()
})
