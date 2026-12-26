import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import garage from '../../client/src/three/blocks/w1189978374'
import orchard from '../../client/src/three/blocks/w145162481'
import raised from '../../client/src/three/blocks/w145162482'
import short from '../../client/src/three/blocks/w145162500'
import square from '../../client/src/three/blocks/w171465021'
import north from '../../client/src/three/blocks/w172397103'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import {
  area,
  depthOf,
  earlStreetSolids,
  laneLine,
  rows,
  store,
} from '../../client/src/three/regional/earlStreetPlan'
import { frontFrame } from '../../client/src/three/regional/parkerPlan'
import {
  besideWall,
  length,
  nearest,
  occupies,
  roadWidth,
  streetClear,
} from '../../client/src/three/streetPlan'

const models = [north, short, raised, orchard, square, garage]
const site = (id: string) => region.buildings.find((f) => f.id === id)!
const near = region.roads.filter((f) => f.points.some(([x, z]) => x > 600 && x < 740 && z > -290 && z < -110))
const kerb = (p: Vec2, f: (typeof near)[number]) =>
  Math.sqrt(Math.min(...f.points.slice(1).map((b, i) => nearest(...p, f.points[i], b)))) - roadWidth(f) / 2

test('Every house is closed from the street, the yard and above, within its triangle budget', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  for (const model of models) {
    const f = site(model.id),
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
      const count = (o.geometry.index?.count ?? position.count) / 3
      triangles += count * (o instanceof InstancedMesh ? o.count : 1)
      // Meet the back of a face too, to tell a hole from a wall.
      const m = (o.material as Material).clone()
      m.side = DoubleSide
      o.material = m
    })
    assert.ok(triangles < 25000, model.id + ' has ' + triangles + ' triangles')
    const ray = new Raycaster()
    const faces = (from: Vector3, to: Vector3) => {
      ray.set(from, to)
      const hit = ray.intersectObject(group, true)[0]
      if (!hit?.face) return
      const m = hit.object.matrixWorld.clone()
      if (hit.object instanceof InstancedMesh) {
        const part = m.clone()
        hit.object.getMatrixAt(hit.instanceId!, part)
        m.multiply(part)
      }
      return { up: hit.face.normal.clone().transformDirection(m).dot(to) < 0, at: hit.point }
    }
    // Straight down on to the slates.
    const p = f.points,
      margin = model === garage ? 0.8 : 1.5,
      inside = (x: number, z: number) =>
        occupies(x, z, f) && p.every((a, i) => nearest(x, z, a, p[(i + 1) % p.length]) > margin ** 2)
    const [xs, zs] = [p.map((q) => q[0]), p.map((q) => q[1])]
    let roof = 0
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.83)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.79) {
        if (!inside(x, z)) continue
        const hit = faces(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        // The walled yard at the east end of 30 Earl Street has no roof.
        const yard = model === north && nearest(x, z, p[1], p[2]) < 7.6 ** 2
        assert.ok(
          hit?.up && (yard || hit.at.y > 2.3),
          `${model.id} is open above ${x.toFixed(1)}, ${z.toFixed(1)}`
        )
        roof++
      }
    assert.ok(roof > (model === garage ? 3 : 20), model.id)
    // Level towards every wall, at three heights and from outside.
    for (let i = 0; i < p.length; i++) {
      const [a, b] = [p[i], p[(i + 1) % p.length]],
        w = length(a, b)
      if (w < 2) continue
      const out = new Vector3(a[1] - b[1], 0, b[0] - a[0]).divideScalar(w)
      // The brick store leans on the west end of the garage. Start beyond it.
      const away = 1.6 + (model === garage && i === 2 ? store.r - store.l : 0)
      for (const s of [0.08, 0.5, 0.92])
        for (const y of [0.4, 2.2]) {
          const from = new Vector3(a[0] + s * (b[0] - a[0]), y, a[1] + s * (b[1] - a[1])).addScaledVector(
            out,
            away
          )
          const hit = faces(from, out.clone().negate())
          assert.ok(!hit || hit.up, `${model.id} shows the back of a wall at edge ${i}, ${s}, ${y} m`)
        }
    }
  }
})

test('Railed areas and rear rooms leave the pavement, the lane and the mapped ways open', () => {
  assert.ok(earlStreetSolids.length > 20)
  for (const wall of earlStreetSolids) {
    assert.ok(besideWall(wall.centre), wall.id)
    for (const f of near)
      for (const p of [...wall.points, wall.centre])
        assert.ok(kerb(p, f) > 0.4, `${wall.id} ${f.id} ${kerb(p, f).toFixed(2)}`)
  }
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
  // Walk past the steps of 13 to 23, but not through the railings.
  const at = frontFrame(site(rows.raised.id).points, rows.raised.edge)
  for (let u = 0.5; u < 32; u += 0.9) {
    assert.ok(streetClear(...at(u, area.steps + 0.6), 0.33), `${u}`)
    assert.ok(!streetClear(...at(u, area.rail - 0.2), 0.2), `${u}`)
  }
  // The garden wall in Elm Street stands behind the footway.
  const [a, b] = laneLine(),
    long = length(a, b)
  for (let t = 0.05; t < 1; t += 0.1) {
    const [x, z] = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
    assert.ok(!streetClear(x, z, 0.2))
    assert.ok(streetClear(x - (0.62 * (b[1] - a[1])) / long, z + (0.62 * (b[0] - a[0])) / long, 0.33), `${t}`)
  }
  // Rear rooms begin inside the houses they belong to.
  for (const [name, { id, edge }] of Object.entries(rows)) {
    const front = frontFrame(site(id).points, edge)
    assert.ok(occupies(...front(3, 0.5 - depthOf(name as keyof typeof rows)(3)), site(id)), name)
  }
})
