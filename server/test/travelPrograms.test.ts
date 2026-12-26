import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DoubleSide, InstancedMesh, Mesh, MeshStandardMaterial, type Group } from 'three'
import { build, disposeGroup } from '../../client/src/three/kit'
import { travelPrograms } from '../../client/src/three/Optics'
import { casement } from '../../client/src/three/regional/homeFronts'
import { parkedCar } from '../../client/src/three/regional/parking'

// Three selects the RGB program from the material flag. Only a fourth
// component on the geometry changes it to the vertex alpha variant.
function stamps(group: Group) {
  return group.children.flatMap((mesh) => {
    if (!(mesh instanceof InstancedMesh) || !mesh.instanceColor) return []
    const m = mesh.material
    if (!(m instanceof MeshStandardMaterial) || m.map || m.side !== DoubleSide) return []
    if (!m.vertexColors) return ['instance']
    return [mesh.geometry.getAttribute('color')?.itemSize === 4 ? 'rgba' : 'rgb']
  })
}

test('The opening compiles each shared parked car and glazing bar program once', (t) => {
  const opening = travelPrograms()
  t.after(opening.dispose)
  const street = build((k) => {
    parkedCar(k, { centre: [1561, -9], yaw: 0, scale: 1, height: 1, paint: 0 })
    casement(k, 0, 1, 1.2, 1.3, 0, 2, 'top')
  })
  t.after(() => disposeGroup(street))

  const variants = [...new Set(stamps(street))].sort()
  assert.deepEqual(variants, ['instance', 'rgb'])
  assert.equal(opening.group.visible, false)
  assert.deepEqual(stamps(opening.group).sort(), variants)
})

test('Travel prepares a cutout sign without an emissive or instance variant', (t) => {
  const opening = travelPrograms()
  t.after(opening.dispose)
  const signs = opening.group.children.filter((mesh) => {
    if (!(mesh instanceof Mesh) || mesh instanceof InstancedMesh) return false
    const m = mesh.material
    return (
      m instanceof MeshStandardMaterial &&
      m.map &&
      !m.emissiveMap &&
      !m.transparent &&
      !m.vertexColors &&
      m.alphaTest > 0
    )
  })
  assert.equal(signs.length, 1)
})
