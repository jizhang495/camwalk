import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import hostel from '../../client/src/three/blocks/w137027729'
import first from '../../client/src/three/blocks/w137027733'
import willow from '../../client/src/three/blocks/w137027736'
import fairStreet from '../../client/src/three/blocks/w137027737'
import coach from '../../client/src/three/blocks/w137027743'
import second from '../../client/src/three/blocks/w172306876'
import seven from '../../client/src/three/blocks/w303098377'
import nine from '../../client/src/three/blocks/w303098379'
import corner from '../../client/src/three/blocks/w303098380'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import {
  beside,
  dollsCloseRings,
  fair,
  fairAt,
  gateAt,
  laneGates,
  laneWalls,
  willow as row,
  willowAt,
} from '../../client/src/three/regional/dollsClosePlan'
import { nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

test('The houses round Willow Walk are closed from above, within their budgets', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const rings = new Map(dollsCloseRings)
  for (const [model, limit, low] of [
    [willow, 60000, 5.4],
    [fairStreet, 30000, 5.3],
    [hostel, 25000, 2.8],
    [first, 5000, 5.4],
    [second, 5000, 5.4],
    [seven, 5000, 5.4],
    [nine, 5000, 5.4],
    [corner, 5000, 5.4],
    [coach, 5000, 2.2],
  ] as [BuildingDetail, number, number][]) {
    const f = region.buildings.find((b) => b.id === model.id)!,
      points = rings.get(model.id) ?? f.points,
      k = new Kit('building')
    assert.ok(model.mass!(k, f))
    const group = k.finish()
    t.after(() => disposeGroup(group))
    let triangles = 0
    group.updateMatrixWorld(true)
    group.traverse((o) => {
      if (!(o instanceof Mesh)) return
      const { position } = o.geometry.attributes
      for (const v of position.array) assert.ok(Number.isFinite(v), model.id)
      triangles +=
        ((o.geometry.index?.count ?? position.count) / 3) * (o instanceof InstancedMesh ? o.count : 1)
      const m = (o.material as Material).clone()
      m.side = DoubleSide
      o.material = m
    })
    t.diagnostic(model.id + ' has ' + Math.round(triangles) + ' triangles')
    assert.ok(triangles < limit, model.id + ' has ' + triangles + ' triangles')
    // Straight down: the first face met must be the upper side of a roof.
    const ray = new Raycaster(),
      [xs, zs] = [points.map((q) => q[0]), points.map((q) => q[1])]
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.93)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.89) {
        if (!occupies(x, z, { ...f, points })) continue
        // The survey has this house narrower than the map, with a gate beside it.
        if (model === second && x > 690.8) continue
        if (points.some((a, i) => nearest(x, z, a, points[(i + 1) % points.length]) < 0.3)) continue
        ray.set(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        const hit = ray.intersectObject(group, true)[0],
          where = `${model.id} is open above ${x.toFixed(1)}, ${z.toFixed(1)}`
        assert.ok(hit?.face && hit.point.y > low, where + ' at ' + hit?.point.y.toFixed(2))
        const m = hit.object.matrixWorld.clone()
        if (hit.object instanceof InstancedMesh) {
          const part = m.clone()
          hit.object.getMatrixAt(hit.instanceId!, part)
          m.multiply(part)
        }
        assert.ok(hit.face.normal.clone().transformDirection(m).y > 0, where + ' from behind')
      }
  }
})

test('Walkers can use the carriage arch and the lane behind it', () => {
  const middle = (fair.hostel + fair.houses) / 2
  for (let v = 1; v > -7.5; v -= 0.4)
    for (const u of [-0.9, 0, 0.9]) assert.ok(streetClear(...fairAt(middle + u, v), 0.33), `arch at ${u}, ${v}`)
  for (const v of [-1, -3, -5]) {
    assert.equal(streetClear(...fairAt(fair.hostel + 0.1, v), 0.33), false, 'south side of the arch')
    assert.equal(streetClear(...fairAt(fair.houses - 0.1, v), 0.33), false, 'north side of the arch')
  }
  for (let x = 681; x < 791; x += 1) assert.ok(streetClear(...beside(x, 0), 0.4), 'lane at ' + x)
  for (const {
    line: [a, b],
  } of laneWalls) {
    const p: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    assert.equal(streetClear(...p, 0.2), false, 'garden wall at ' + p)
  }
  for (const { at } of laneGates) assert.equal(streetClear(...at, 0.2), false, 'gate at ' + at)
  for (const name of ['no1', 'no2'] as const) assert.equal(streetClear(...gateAt(name)(0, 0), 0.2), false, name)
  // Every door of Willow Walk can be reached from the pavement.
  for (let i = 0; i < 16; i++)
    assert.ok(streetClear(...willowAt((i + 0.5) * (row.w / 16), 0.75), 0.33), 'pavement at house ' + i)
})
