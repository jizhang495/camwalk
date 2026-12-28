import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  DoubleSide,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  type Group,
  ShaderLib,
  Texture,
  TextureLoader,
  type WebGLProgramParametersWithUniforms,
  type WebGLRenderer,
} from 'three'
import { chapelProjection } from '../../client/src/three/ChapelPhoto'
import { build, disposeGroup } from '../../client/src/three/kit'
import { travelPrograms } from '../../client/src/three/Optics'
import { applyPointing } from '../../client/src/three/masonry'
import { tileMaterial } from '../../client/src/three/regional/roofFinish'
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

test('Travel links the chapel, tiled roofs and both pointed wall batches without requesting images', (t) => {
  const loader = t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const opening = travelPrograms()
  t.after(opening.dispose)
  const map = new Texture()
  const wall = new MeshStandardMaterial({ map, normalMap: map, roughnessMap: map })
  applyPointing(wall, 'brick', map, false)
  const boxes = new MeshStandardMaterial({ map, normalMap: map, roughnessMap: map })
  applyPointing(boxes, 'brick', map, true)
  const roof = tileMaterial(
    'concreteTile',
    new MeshStandardMaterial({ map, normalMap: map, roughnessMap: map })
  )
  const projection = chapelProjection(map, 2.2, 0)
  for (const target of [roof, wall, boxes, projection]) {
    const matches = opening.group.children.filter(
      (mesh) => mesh instanceof Mesh && mesh.material.customProgramCacheKey() === target.customProgramCacheKey()
    )
    assert.equal(matches.length, 1)
    const mesh = matches[0] as Mesh
    const material = mesh.material
    assert.ok(material instanceof MeshStandardMaterial && material.map && !material.map.image)
    assert.equal(mesh instanceof InstancedMesh, target === boxes)
    if (mesh instanceof InstancedMesh) assert.ok(mesh.instanceColor)
    const merged = target === roof || target === wall
    assert.equal(material.vertexColors, merged)
    assert.equal(material.side, merged ? DoubleSide : target.side)
    assert.equal(material.normalMap, target === projection ? null : material.map)
    assert.equal(material.roughnessMap, target === projection ? null : material.map)
    // Auxiliary samplers are bound at compilation, after construction.
    const shader = { ...ShaderLib.standard, uniforms: {} } as WebGLProgramParametersWithUniforms
    material.onBeforeCompile(shader, {} as WebGLRenderer)
    if (target === projection) assert.equal(shader.uniforms.limestone.value, material.map)
    if (target === wall || target === boxes) {
      assert.equal(shader.uniforms.jointMap.value, material.map)
      assert.equal(shader.vertexShader.includes('uvMetres'), target === boxes)
    }
    target.dispose()
  }
  assert.equal(loader.mock.callCount(), 0)
})
