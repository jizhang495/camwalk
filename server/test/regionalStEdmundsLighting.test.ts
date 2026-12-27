import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { nightGlow } from '../../client/src/three/materials'
import { court, curtain, lamp } from '../../client/src/three/regional/stEdmundsCourts'

test('St Edmund’s occupied panes share the glass shader and switch their warm light off at dawn', (t) => {
  const kit = new Kit('building')
  lamp(kit, -1, 1, 1, 2, 0)
  curtain(kit, 1, 1, 1, 2, 0, court.glass)
  const model = kit.finish()
  const initial = nightGlow.value
  t.after(() => {
    nightGlow.value = initial
    disposeGroup(model)
  })
  function finish(name: string): T.MeshStandardMaterial {
    const face = model.children.find((o) => o instanceof T.Mesh && o.material.name === name)
    assert.ok(face instanceof T.Mesh && face.material instanceof T.MeshStandardMaterial, name)
    return face.material
  }
  const pane = finish('lamplitGlass')
  const glass = finish('glass')
  assert.equal(pane.customProgramCacheKey(), glass.customProgramCacheKey())
  const version = pane.version
  const emission = (material: T.MeshStandardMaterial) => {
    Reflect.apply(material.onBeforeRender, material, [])
    return material.emissive.clone().multiplyScalar(material.emissiveIntensity)
  }
  for (const night of [0, 1, 0]) {
    nightGlow.value = night
    const { r, g, b } = emission(pane)
    if (night) assert.ok(r > g && g > b && b > 0)
    else assert.deepEqual([r, g, b], [0, 0, 0])
    assert.deepEqual(emission(glass).toArray(), [0, 0, 0])
    assert.equal(pane.version, version)
  }
})
