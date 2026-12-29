import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { finish } from '../../client/src/export/materials/finish'
import { nightGlow, surface } from '../../client/src/three/materials'

test('street reflections share the plain glass program and retain glass on export', () => {
  const programs = new Set<string>()
  for (const name of ['glass', 'streetWindow', 'lamplitGlass']) {
    const pane = surface(name)
    assert.ok(pane instanceof T.MeshStandardMaterial)
    assert.equal(pane.map, null)
    const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
    pane.onBeforeCompile(shader, {} as T.WebGLRenderer)
    assert.equal(shader.uniforms.streetWindow.value, name === 'streetWindow')
    programs.add(pane.customProgramCacheKey())
    if (name === 'streetWindow') {
      pane.name = name
      const { material } = finish(pane, false, new Map(), new Set())
      assert.equal(material.name, 'camwalk:streetWindow:glass')
      assert.equal(material.roughness, pane.roughness)
      material.dispose()
    }
    pane.dispose()
  }
  assert.equal(programs.size, 1)
})

test('Sashes and casements use one photo-free program and retain their portable glass tint', () => {
  const programs = new Set<string>()
  for (const name of ['sash', 'lattice']) {
    const mat = surface(name, true)
    assert.ok(mat instanceof T.MeshStandardMaterial)
    assert.equal(mat.map, null)
    const shader = { ...T.ShaderLib.standard, uniforms: {} } as T.WebGLProgramParametersWithUniforms
    mat.onBeforeCompile(shader, {} as T.WebGLRenderer)
    assert.equal(shader.uniforms.casement.value, name === 'lattice')
    assert.equal(shader.uniforms.nightGlow, nightGlow)
    programs.add(mat.customProgramCacheKey())

    mat.name = name
    const { material, tint } = finish(mat, false, new Map(), new Set())
    assert.equal(material.map, null)
    assert.equal(tint.getHex(), 0x748b9c)
    assert.equal(material.name, 'camwalk:' + name)
    material.dispose()
    mat.dispose()
  }
  assert.equal(programs.size, 1)
})
