import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { finish } from '../../client/src/export/materials/finish'
import { nightGlow, surface } from '../../client/src/three/materials'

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
