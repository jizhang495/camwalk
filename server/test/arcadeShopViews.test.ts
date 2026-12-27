import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { acceleratedRaycast, MeshBVH } from 'three-mesh-bvh'
import { arcadeFloor, hallPoint } from '../../client/src/three/arcadePlan'
import { arcadeSections } from '../../client/src/three/grandArcade/interior'
import { shops } from '../../client/src/three/grandArcade/retailPlan'
import { shopPoint } from '../../client/src/three/grandArcade/retailTypes'
import { beginBuild, disposeGroup } from '../../client/src/three/kit'
import { standingEyeHeight } from '../../client/src/three/motor'

for (const wing of new Set(shops.map((shop) => shop.wing))) {
  test('Arcade shops have open doors and clear sales aisles in ' + wing, (t) => {
    t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
    t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
    const units = shops.filter((shop) => shop.wing === wing)
    const model = beginBuild(function* (k) {
      yield* arcadeSections(k, false, false, wing)
      for (const shop of units) yield* arcadeSections(k, false, false, `shop:${shop.id}`)
    })(Infinity)!
    t.after(() => disposeGroup(model))
    model.updateMatrixWorld()
    model.traverse((mesh) => {
      if (!(mesh instanceof Mesh) || mesh instanceof InstancedMesh) return
      const g = mesh.geometry
      if (g.userData.shared || g.attributes.position.count < 512) return
      g.boundsTree ??= new MeshBVH(g)
      mesh.raycast = acceleratedRaycast
    })
    const ray = new Raycaster()
    ray.firstHitOnly = true
    function hit(a: Vector3, b: Vector3) {
      ray.set(a, b.clone().sub(a).normalize())
      ray.far = a.distanceTo(b)
      return ray.intersectObject(model)[0]
    }
    // Keep glass in the survey. A misplaced pane or one-sided display
    // backdrop can close an entrance even when the collision mesh is clear.
    function clear(a: Vector3, b: Vector3, label: string) {
      assert.ok(!hit(a, b) && !hit(b, a), 'Blocked ' + label)
    }
    for (const shop of units) {
      const { id, door, opening, width, depth, height } = shop
      const floor = arcadeFloor + shop.base
      function at(u: number, d: number, h = standingEyeHeight) {
        const [x, z] = hallPoint(...shopPoint(shop, u, d))
        return new Vector3(x, floor + h, z)
      }
      const inside = (2 * depth) / 3
      for (const h of [0.48, standingEyeHeight]) {
        clear(at(door, -0.48, h), at(door, inside, h), id + ' aisle at ' + h)
        for (const side of [-1, 1]) {
          const u = door + side * (opening / 2 - 0.06)
          clear(at(u, -0.48, h), at(u, 1.4, h), id + ' jamb ' + side + ' at ' + h)
        }
      }
      for (const side of [-1, 1]) {
        const u = door + side * (opening / 2 + 0.09)
        assert.ok(hit(at(u, -0.48), at(u, 0.48)), id + ' missing sidelight ' + side)
      }
      // Follow the first cross aisle behind the display plinths.
      clear(at(0.72 - width / 2, 1.47), at(width / 2 - 0.72, 1.47), id + ' cross aisle')
      const eye = at(door, inside)
      const paving = hit(eye, at(door, inside, -0.04))
      const ceiling = hit(eye, at(door, inside, height + 0.05))
      assert.ok(paving && Math.abs(paving.point.y - floor) < 0.035, id + ' sales floor')
      assert.ok(ceiling && ceiling.point.y - floor > 2.08, id + ' headroom')
    }
  })
}
