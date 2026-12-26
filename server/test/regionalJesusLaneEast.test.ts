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
import n62 from '../../client/src/three/blocks/w100355809'
import n63 from '../../client/src/three/blocks/w100355810'
import n64 from '../../client/src/three/blocks/w100355811'
import n71 from '../../client/src/three/blocks/w100355812'
import n70 from '../../client/src/three/blocks/w100355813'
import n69 from '../../client/src/three/blocks/w100355814'
import n68 from '../../client/src/three/blocks/w100355815'
import n67 from '../../client/src/three/blocks/w100355816'
import n66 from '../../client/src/three/blocks/w100355817'
import n65 from '../../client/src/three/blocks/w100355818'
import n72 from '../../client/src/three/blocks/w100355820'
import workshop from '../../client/src/three/blocks/w653197956'
import { foundationLevel } from '../../client/src/three/foundations'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import {
  along,
  area,
  cornerRing,
  doorStep,
  foldBay,
  foldWall,
  frontLine,
  houses,
  jesusLaneEastSolids,
  nookWall,
  pair,
  pairArea,
  pairSteps,
  paving,
  rearLine,
  sideBay,
  sideWall,
  steps,
  wings,
} from '../../client/src/three/regional/jesusLaneEastPlan'
import { nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

const models = [n72, n71, n70, n69, n68, n67, n66, n65, n64, n63, n62, workshop]
const site = (id: string) => region.buildings.find((f) => f.id === id)!
const apart = ([a, b]: Vec2, [c, d]: Vec2) => Math.hypot(a - c, b - d)

test('The pavement starts at the area railings of every house', () => {
  for (const [id, { place }] of Object.entries({ ...houses, ...pair })) {
    const near = (id in pair ? pairArea : area) + 0.08,
      line = frontLine(place),
      [a, b] = [line.at(0, near), line.at(line.w, near)]
    for (const [p, q] of paving(place, near))
      for (const v of [p, q]) assert.ok(nearest(...v, a, b) < 0.03 ** 2, `${id}: grass before the railings`)
  }
})

test('The plan of 62 to 72 Jesus Lane follows the mapped party lines', () => {
  for (const [id, { place }] of Object.entries({ ...houses, ...pair })) {
    const ring = site(id).points
    for (const p of [frontLine(place).a, frontLine(place).b, rearLine(place).a, rearLine(place).b])
      assert.ok(Math.min(...ring.map((q) => apart(p, q))) < 0.02, `${id} ${p}`)
  }
})

test('The row, the listed pair and the workshop are closed from outside and above', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  const row = new Group()
  for (const model of models) {
    const k = new Kit('building')
    assert.ok(model.mass!(k, site(model.id)))
    const group = k.finish()
    group.position.y = foundationLevel(site(model.id))
    row.add(group)
    t.after(() => disposeGroup(group))
    let triangles = 0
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
    t.diagnostic(`${model.name}: ${Math.round(triangles)} triangles`)
    assert.ok(triangles < 14000, `${model.name} has ${triangles} triangles`)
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
  const down = new Vector3(0, -1, 0)
  for (const model of models) {
    const f = model === n72 ? { ...site(model.id), points: cornerRing } : site(model.id),
      p = f.points,
      [xs, zs] = [p.map((q) => q[0]), p.map((q) => q[1])]
    const least = model === workshop ? 4.5 : 10
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.83)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.79) {
        if (!occupies(x, z, f) || p.some((a, i) => nearest(x, z, a, p[(i + 1) % p.length]) < 0.09)) continue
        const hit = look(new Vector3(x, 30, z), down)
        assert.ok(
          hit?.shown && hit.at.y > least,
          `${model.name} is open above ${x.toFixed(1)}, ${z.toFixed(1)}`
        )
      }
    // From four sides at many heights, no wall may show its back.
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length],
        w = apart(a, b)
      if (w < 0.5) return
      const out = new Vector3(a[1] - b[1], 0, b[0] - a[0]).divideScalar(w)
      for (const s of [0.05, 0.25, 0.5, 0.75, 0.95])
        for (const y of [4.4, 6.4, 8.6, 11.4, 13.6, 14.7, 15.8]) {
          const from = new Vector3(a[0] + s * (b[0] - a[0]), y, a[1] + s * (b[1] - a[1])).addScaledVector(
            out,
            2.6
          )
          const over = look(new Vector3(from.x, 30, from.z), down)
          if (over && over.at.y > y) continue
          const hit = look(from, out.clone().negate())
          assert.ok(!hit || hit.shown, `${model.name} shows the back of a wall at edge ${i}, ${s}, ${y} m`)
        }
    })
  }
})

test('Steps, areas, bays and rear wings are solid where they are drawn, and the pavement stays open', () => {
  const solid = (p: Vec2, what: string) => assert.ok(!streetClear(...p, 0.2), what)
  const open = (p: Vec2, what: string) => assert.ok(streetClear(...p, 0.33), what)
  for (const [id, { place, door, wing }] of Object.entries(houses)) {
    const line = frontLine(place),
      x = along(door, line.w),
      rear = rearLine(place),
      z = along(door === 'left' ? 'right' : 'left', rear.w)
    for (let u = 0.4; u < line.w - 0.5; u += 0.8) {
      solid(line.at(u, area - 0.1), `area of ${id} at ${u.toFixed(1)}`)
      open(line.at(u, area + 0.55), `pavement of ${id} at ${u.toFixed(1)}`)
    }
    open(line.at(x(0.66), steps.reach + 0.45), `foot of the steps, ${id}`)
    solid(rear.at(z(wings[wing].half / 2), wings[wing].out - 0.1), `rear wing of ${id}`)
  }
  for (const [id, { place, door }] of Object.entries(pair)) {
    const line = frontLine(place),
      x = along(door, line.w)
    solid(line.at(x(3), pairArea - 0.1), id)
    open(line.at(x(0.66), pairSteps.reach + 0.45), `foot of the steps, ${id}`)
  }
  solid(sideWall.at(sideBay.at, sideBay.out - 0.05), 'bay beside the splay')
  solid(foldWall.at(foldBay.at, foldBay.out - 0.05), 'bay towards King Street')
  open(nookWall.at(nookWall.w - doorStep[3][0], doorStep[3][1] + 0.6), 'before the door of No. 72')
  open(sideWall.at(sideBay.at + 1.1, sideBay.out + 0.45), 'pavement beside the bay')
  // The map draws no wall between the splay and the angle. The drawn one is solid.
  solid(nookWall.at(0.3, 0.05), 'range beside the door')
  for (const { id, view } of models) open([view[0], view[1]], `camera of ${id}`)
  assert.ok(jesusLaneEastSolids.length > 25)
})
