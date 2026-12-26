import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import elm from '../../client/src/three/blocks/w145160320'
import yardRange from '../../client/src/three/blocks/w171230689'
import yardBlock from '../../client/src/three/blocks/w171230691'
import shop from '../../client/src/three/blocks/w171230694'
import terrace from '../../client/src/three/blocks/w171230695'
import works from '../../client/src/three/blocks/w171230698'
import press from '../../client/src/three/blocks/w171285867'
import cricketers from '../../client/src/three/blocks/w171421239'
import cityRow from '../../client/src/three/blocks/w171421250'
import seventeen from '../../client/src/three/blocks/w171465014'
import houseB from '../../client/src/three/blocks/w172019941'
import houseC from '../../client/src/three/blocks/w172019953'
import houseA from '../../client/src/three/blocks/w172019954'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { openRings } from '../../client/src/three/regional/openings'
import place from '../../client/src/three/regional/places/prospectRow'
import { beside, kerbs, row } from '../../client/src/three/regional/places/plans/prospectRow'
import { cricketFrame, elmFrame, pressFrame, rowFrame, rowSteps, shopFrame } from '../../client/src/three/regional/prospectPlan'
import { kerbAt } from '../../client/src/three/regional/sturtonEdges'
import { length, nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

const models = [elm, cricketers, seventeen, press, shop, terrace, works, yardRange, yardBlock, cityRow, houseA, houseB, houseC]
const site = (id: string) => region.buildings.find((f) => f.id === id)!

function meshes(group: ReturnType<Kit['finish']>, label: string) {
  let triangles = 0
  group.updateMatrixWorld(true)
  group.traverse((o) => {
    if (!(o instanceof Mesh)) return
    const { position } = o.geometry.attributes
    for (const v of position.array) assert.ok(Number.isFinite(v), label)
    const count = (o.geometry.index?.count ?? position.count) / 3
    triangles += count * (o instanceof InstancedMesh ? o.count : 1)
    // Meet the back of a face too, to tell a hole from a wall.
    const m = (o.material as Material).clone()
    m.side = DoubleSide
    o.material = m
  })
  return triangles
}

test('The buildings of Prospect Row and City Road are closed from all sides and above', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const faults: string[] = []
  for (const model of models) {
    const f = site(model.id),
      k = new Kit('building')
    assert.ok(model.mass!(k, f))
    const group = k.finish()
    t.after(() => disposeGroup(group))
    const triangles = meshes(group, model.id)
    t.diagnostic(model.id + ' ' + triangles)
    assert.ok(triangles < (model === terrace ? 50000 : 25000), model.id + ' has ' + triangles + ' triangles')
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
    // The drawn walls. The terrace and the homes in City Road stand behind railings and planters.
    const p = (openRings.get(model.id) ?? f.points) as Vec2[],
      strip = model === terrace ? 1.9 : [houseA, houseB, houseC].includes(model) ? 1 : 0.5,
      mapped = f.points
    const inside = (x: number, z: number) =>
      occupies(x, z, { ...f, points: p }) && p.every((a, i) => nearest(x, z, a, p[(i + 1) % p.length]) > strip ** 2)
    const [xs, zs] = [p.map((q) => q[0]), p.map((q) => q[1])]
    let roof = 0
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.93)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.89) {
        if (!inside(x, z)) continue
        const hit = faces(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        if (!hit?.up || hit.at.y < 2.2) faults.push(`${model.id} above ${x.toFixed(1)}, ${z.toFixed(1)}`)
        roof++
      }
    assert.ok(roof > 8, model.id + ' ' + roof)
    // Level towards every wall, at three heights and from outside.
    const turn = Math.sign(p.reduce((sum, [x, z], i) => sum + x * p[(i + 1) % p.length][1] - z * p[(i + 1) % p.length][0], 0))
    const front = model === terrace ? 19 : 0,
      step = [mapped[front], mapped[(front + 1) % mapped.length]] as const
    for (let i = 0; i < p.length; i++) {
      const [a, b] = [p[i], p[(i + 1) % p.length]],
        w = length(a, b)
      // The Cricketers ends at the gable of 17 Melbourne Place.
      if (w < 2 || (model === cricketers && i === p.length - 1)) continue
      const out = new Vector3(b[1] - a[1], 0, a[0] - b[0]).divideScalar(w * turn)
      for (let s = 0.3 / w; s < 1 - 0.3 / w; s += 1.137 / w)
        for (const y of [0.4, 1.3, 2.1]) {
          // The railings, steps and planters before the walls are not closed.
          const back = Math.sqrt(nearest(a[0] + s * (b[0] - a[0]), a[1] + s * (b[1] - a[1]), ...step))
          if (back > 0.05 && back < strip - 0.35) continue
          const from = new Vector3(a[0] + s * (b[0] - a[0]), y, a[1] + s * (b[1] - a[1])).addScaledVector(out, 1.8)
          const hit = faces(from, out.clone().negate())
          if (!hit || hit.at.distanceTo(from) > 3.75) faults.push(`${model.id} edge ${i}, ${(s * w).toFixed(1)} m, ${y} m up`)
        }
    }
  }
  assert.deepEqual(faults.slice(0, 60), [])
})

test('Tables, fences and railings leave Prospect Row, its doors and the path to City Road open', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const k = new Kit()
  for (const _ of place.paint!(k) ?? []);
  const group = k.finish()
  t.after(() => disposeGroup(group))
  const triangles = meshes(group, 'street')
  t.diagnostic('street ' + triangles)
  assert.ok(triangles < 60000, 'The street has ' + triangles + ' triangles')
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.4), 'Camera of ' + id)
  // Along the pavement of the houses, midway between the kerb and what stands behind it.
  const blocked: string[] = []
  for (let s = 4; s < 100; s += 0.7) {
    const near = kerbAt(kerbs[row][-1], s)
    if (![0.2, 0.45, 0.7].some((d) => streetClear(...beside(row, s, -near - d), 0.3)) && s < 44) blocked.push(s.toFixed(1))
  }
  assert.deepEqual(blocked, [])
  const reached = (at: Vec2, label: string) => assert.ok(streetClear(...at, 0.33), label + ' ' + at.map((v) => v.toFixed(1)))
  for (const { at } of rowSteps) reached(rowFrame(at, 0.45), 'Steps')
  for (const u of [32.1, 38.05, 42.1]) reached(rowFrame(u, -1), 'Door of the row')
  reached(shopFrame(4.35, -1.9), 'Shop')
  reached(shopFrame(-1.2, -1.8), 'Corner of the shop')
  reached(pressFrame(0.2, 0), 'The Free Press')
  reached(cricketFrame(6.35, 0.05), 'The Cricketers')
  reached(elmFrame(0.5, -0.45), 'The Elm Tree')
  for (const [a, b, name] of [
    [beside(row, 2, 0), [890.8, -112.5], 'Prospect Row to City Road'],
    [[826.4, -124], [868, -85.4], 'Eden Street to the end of the terrace'],
  ] as [Vec2, Vec2, string][]) {
    const route = walkingRoute(a, b),
      walked = route.slice(1).reduce((sum, q, i) => sum + distance(route[i], q), 0)
    assert.ok(route.length && walked < distance(a, b) * 1.35 + 12, name + ' ' + walked.toFixed(1))
  }
})
