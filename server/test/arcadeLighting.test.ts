import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { lightArcade } from '../../client/src/three/grandArcade/arcadeLighting'
import { surface } from '../../client/src/three/materials'

test('Arcade skylight keeps stone and brick shaders without relighting signs or glass', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  const model = new T.Group()
  const box = new T.BoxGeometry()
  function frame(name: string, sign = false) {
    const mat = surface(name, true)
    const part = new T.InstancedMesh(box, mat, 1)
    part.setColorAt(0, new T.Color())
    part.userData.sign = sign
    model.add(part)
    return { mat, key: mat.customProgramCacheKey(), compile: mat.onBeforeCompile }
  }
  const lit = [frame('stone'), frame('stock'), frame('pantile')]
  const clear = frame('stock')
  clear.mat.transparent = true
  const excluded = [
    frame('stone', true),
    clear,
    frame('glass'),
    frame('flint'),
    frame('portland'),
    frame('ribbedMetal'),
  ]
  lightArcade(model, 'hall', false, false)
  lightArcade(model, 'hall', false, false)
  const standard = () => ({ ...T.ShaderLib.standard, uniforms: {} }) as T.WebGLProgramParametersWithUniforms
  const renderer = {} as T.WebGLRenderer
  for (const { mat, key, compile } of lit) {
    assert.equal(mat.customProgramCacheKey(), 'arcade-skylight-' + key)
    const base = standard()
    compile.call(mat, base, renderer)
    const shader = standard()
    mat.onBeforeCompile(shader, renderer)
    assert.equal(shader.fragmentShader, base.fragmentShader)
    assert.match(shader.vertexShader, /uvMetres/)
    assert.match(shader.vertexShader, /vColor\.rgb \*= arcadeLight/)
    assert.deepEqual(shader.uniforms.arcadeWeather.value.toArray(), [0, 1])
  }
  assert.equal(new Set(lit.map(({ mat }) => mat.customProgramCacheKey())).size, lit.length)
  for (const { mat, key, compile } of excluded) {
    assert.equal(mat.customProgramCacheKey(), key)
    assert.equal(mat.onBeforeCompile, compile)
  }
})
