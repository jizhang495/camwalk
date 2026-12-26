import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  DataTexture,
  DoubleSide,
  Group,
  InstancedMesh,
  Mesh,
  Raycaster,
  Texture,
  TextureLoader,
  Vector3,
} from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import corner from '../../client/src/three/blocks/w100355797'
import n50 from '../../client/src/three/blocks/w100355798'
import n51 from '../../client/src/three/blocks/w100355799'
import n52 from '../../client/src/three/blocks/w100355800'
import n53 from '../../client/src/three/blocks/w100355801'
import n54 from '../../client/src/three/blocks/w100355802'
import n55 from '../../client/src/three/blocks/w100355803'
import n56 from '../../client/src/three/blocks/w100355804'
import n57 from '../../client/src/three/blocks/w100355805'
import n58 from '../../client/src/three/blocks/w100355806'
import n59 from '../../client/src/three/blocks/w100355807'
import n61 from '../../client/src/three/blocks/w100355808'
import n48 from '../../client/src/three/blocks/w100355823'
import wing from '../../client/src/three/blocks/w100357131'
import n49 from '../../client/src/three/blocks/w100357135'
import manor from '../../client/src/three/blocks/w104112880'
import n60 from '../../client/src/three/blocks/w27370202'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import {
  frontOf,
  fronts,
  laneGate,
  radegundSolids,
  reach,
  wallOf,
} from '../../client/src/three/regional/radegundPlan'
import {
  besideWall,
  length,
  nearest,
  occupies,
  roadWidth,
  streetClear,
} from '../../client/src/three/streetPlan'

const models = [corner, n48, manor, n49, wing, n50, n51, n52, n53, n54, n55, n56, n57, n58, n59, n60, n61]
const site = (id: string) => region.buildings.find((f) => f.id === id)!
// Belmont Place fills the gap beside No. 61 from wall to wall, so it has no kerb to keep clear of.
const near = region.roads.filter(
  (f) => f.id !== 'w3993115' && f.points.some(([x, z]) => x > 380 && x < 600 && z > -510 && z < -400)
)
const kerb = (p: Vec2, f: (typeof near)[number]) =>
  Math.sqrt(Math.min(...f.points.slice(1).map((b, i) => nearest(...p, f.points[i], b)))) - roadWidth(f) / 2

test('Each house of the terraces is closed from outside and above, within its triangle budget', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const row = new Group()
  for (const model of models) {
    const k = new Kit('building')
    assert.ok(model.mass!(k, site(model.id)))
    const group = k.finish()
    row.add(group)
    t.after(() => disposeGroup(group))
    let triangles = 0
    group.traverse((o) => {
      if (!(o instanceof Mesh)) return
      const { position } = o.geometry.attributes
      for (const v of position.array) assert.ok(Number.isFinite(v), model.id)
      const count = (o.geometry.index?.count ?? position.count) / 3
      triangles += count * (o instanceof InstancedMesh ? o.count : 1)
      const m = (o.material as Material).clone()
      m.side = DoubleSide
      o.material = m
    })
    assert.ok(triangles < 10000, `${model.name} has ${triangles} triangles`)
  }
  row.updateMatrixWorld(true)
  const ray = new Raycaster()
  const look = (from: Vector3, to: Vector3) => {
    ray.set(from, to)
    const hit = ray.intersectObject(row, true)[0]
    if (!hit?.face) return
    const m = hit.object.matrixWorld.clone()
    if (hit.object instanceof InstancedMesh) {
      const part = m.clone()
      hit.object.getMatrixAt(hit.instanceId!, part)
      m.multiply(part)
    }
    return { shown: hit.face.normal.clone().transformDirection(m).dot(to) < 0, at: hit.point }
  }
  for (const model of models) {
    const f = site(model.id),
      p = f.points,
      [xs, zs] = [p.map((q) => q[0]), p.map((q) => q[1])]
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.83)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.79) {
        if (!occupies(x, z, f) || p.some((a, i) => nearest(x, z, a, p[(i + 1) % p.length]) < 0.09)) continue
        const hit = look(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        assert.ok(hit?.shown && hit.at.y > 6, `${model.name} is open above ${x.toFixed(1)}, ${z.toFixed(1)}`)
      }
    // Level towards each wall. Above the lower roofs this meets the gables of the taller houses.
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length],
        w = length(a, b),
        out = new Vector3(a[1] - b[1], 0, b[0] - a[0]).divideScalar(w)
      for (const s of [0.05, 0.3, 0.5, 0.7, 0.95])
        for (const y of [3, 6.4, 8.2, 9.2]) {
          const from = new Vector3(a[0] + s * (b[0] - a[0]), y, a[1] + s * (b[1] - a[1])).addScaledVector(
            out,
            2.6
          )
          // Leave out points inside the house next door.
          const over = look(new Vector3(from.x, 30, from.z), new Vector3(0, -1, 0))
          if (over && over.at.y > y) continue
          const hit = look(from, out.clone().negate())
          assert.ok(!hit || hit.shown, `${model.name} shows the back of a wall at edge ${i}, ${s}, ${y} m`)
        }
    })
  }
})

test('Area railings, lane gates and the corner wall leave the pavements and the lane open', () => {
  for (const wall of radegundSolids) {
    assert.ok(besideWall(wall.centre), wall.id)
    for (const f of near)
      for (const p of [...wall.points, wall.centre])
        assert.ok(kerb(p, f) > 0.4, `${wall.id} ${f.id} ${kerb(p, f).toFixed(2)}`)
  }
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
  for (const [id, { flight }] of Object.entries(fronts)) {
    const { at, w } = frontOf(id)
    assert.ok(streetClear(...at(flight, reach + 0.6), 0.33), `foot of the steps, ${id}`)
    for (let u = 0.4; u < w; u += 0.8) {
      assert.ok(streetClear(...at(u, reach + 0.6), 0.33), `pavement of ${id} at ${u.toFixed(1)}`)
      assert.ok(!streetClear(...at(u, reach - 0.3), 0.2), `area of ${id} at ${u.toFixed(1)}`)
    }
  }
  const beside = wallOf('w100355808', 0)
  for (let u = 0.5; u < beside.w; u += 0.5)
    assert.ok(streetClear(...beside.at(u, 1.2), 0.45), `Belmont Place at ${u.toFixed(1)}`)
  // The gates stand open, so the lane beside No. 49 can be walked.
  const lane = wallOf('w100357135', 1)
  for (let v = 2.4; v > -9; v -= 0.4) assert.ok(streetClear(...lane.at(-2, v), 0.45), `lane at ${v.toFixed(1)}`)
  assert.ok(!streetClear(...lane.at(-laneGate.pier / 2, -laneGate.back), 0.1))
})
