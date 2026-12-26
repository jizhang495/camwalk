import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import court from '../../client/src/three/blocks/w135711702'
import leanTo from '../../client/src/three/blocks/w135711701'
import houses from '../../client/src/three/blocks/w965378223'
import bath from '../../client/src/three/blocks/w965378224'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

const site = (model: BuildingDetail) => region.buildings.find((f) => f.id === model.id)!
/** Each model and the most triangles it may use. */
const cases: [BuildingDetail, number][] = [
  [bath, 60000],
  [houses, 25000],
  [court, 4000],
  [leanTo, 1000],
]

test('The west end of Jesus Lane has closed roofs and walls inside the mapped outlines', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  for (const [model, budget] of cases) {
    const b = site(model)
    const k = new Kit('building')
    assert.equal(model.mass!(k, b), true)
    const group = k.finish()
    t.after(() => disposeGroup(group))
    group.updateMatrixWorld(true)
    let triangles = 0
    const box = new T.Box3().setFromObject(group)
    const xs = b.points.map((p) => p[0]),
      zs = b.points.map((p) => p[1])
    const over = 0.6
    assert.ok(box.min.x > Math.min(...xs) - over && box.max.x < Math.max(...xs) + over, model.id)
    assert.ok(box.min.z > Math.min(...zs) - over && box.max.z < Math.max(...zs) + over, model.id)
    const solid = new Set<T.Object3D>()
    group.traverse((o) => {
      const mesh = o as T.InstancedMesh
      if (!mesh.isMesh) return
      const g = mesh.geometry
      triangles += ((g.index ?? g.attributes.position).count / 3) * (mesh.isInstancedMesh ? mesh.count : 1)
      const materials = [mesh.material].flat()
      for (const m of materials) m.side = T.DoubleSide
      // Lettering and leaves have one painted face.
      if (!mesh.userData.sign && !/leaves/i.test(materials[0].name)) solid.add(mesh)
    })
    assert.ok(triangles < budget, model.id + ' has ' + triangles + ' triangles')

    // The first surface that daylight meets must face it, from above and from
    // every side. An open gable or a reversed face shows its back.
    const ray = new T.Raycaster()
    const normal = new T.Vector3(),
      matrix = new T.Matrix4()
    let rays = 0
    const check = (from: T.Vector3, to: T.Vector3) => {
      ray.set(from, to.clone().sub(from).normalize())
      const hit = ray.intersectObject(group, true).find((h) => solid.has(h.object))
      if (!hit?.face) return false
      const mesh = hit.object as T.InstancedMesh
      normal.copy(hit.face.normal)
      if (mesh.isInstancedMesh) {
        mesh.getMatrixAt(hit.instanceId!, matrix)
        normal.applyNormalMatrix(new T.Matrix3().getNormalMatrix(matrix))
      }
      rays++
      assert.ok(
        normal.dot(ray.ray.direction) < 1e-4,
        [model.id, 'shows the back of a face at', ...hit.point.toArray().map((v) => v.toFixed(2))].join(' ')
      )
      return true
    }
    const inside = (x: number, z: number) =>
      b.points.every((a, i) => {
        const c = b.points[(i + 1) % b.points.length]
        return (c[0] - a[0]) * (z - a[1]) - (c[1] - a[1]) * (x - a[0]) < 0 && nearest(x, z, a, c) > 0.12 ** 2
      })
    const centre = box.getCenter(new T.Vector3())
    for (let x = box.min.x; x < box.max.x; x += 0.71)
      for (let z = box.min.z; z < box.max.z; z += 0.71) {
        const found = check(new T.Vector3(x, 60, z), new T.Vector3(x, 0, z))
        if (inside(x, z)) assert.ok(found, [model.id, 'is open above', x, z].join(' '))
      }
    for (let i = 0; i < 24; i++)
      for (const h of [4.2, 7.6, 11, 14])
        for (const s of [-0.7, -0.35, 0, 0.35, 0.7]) {
          const a = (i * Math.PI) / 12,
            [c, d] = [Math.cos(a), Math.sin(a)],
            off = s * 9
          const from = new T.Vector3(centre.x + 50 * c - off * d, h + 5, centre.z + 50 * d + off * c)
          check(from, new T.Vector3(centre.x - off * d, h - 3, centre.z + off * c))
        }
    assert.ok(rays > 100, model.id)
  }
})

test('The four buildings can be seen from open ground', () => {
  for (const [{ id, view }] of cases) assert.ok(streetClear(view[0], view[1], 0.45), id)
})
