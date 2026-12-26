import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import lodge from '../../client/src/three/blocks/w145160315'
import remnant from '../../client/src/three/blocks/w145160316'
import court from '../../client/src/three/blocks/w145160318'
import cottageRange from '../../client/src/three/blocks/w145162487'
import row from '../../client/src/three/blocks/w145162501'
import terrace from '../../client/src/three/blocks/w171465029'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { offsetAt } from '../../client/src/three/regional/laidStreet'
import { front, plot } from '../../client/src/three/regional/elmPlan'
import {
  beds,
  cottages,
  frame,
  fronts,
  homes,
  kerbs,
  orchard,
} from '../../client/src/three/regional/orchardPlan'
import { railed, steps } from '../../client/src/three/regional/orchardRowPlan'
import elmPlace from '../../client/src/three/regional/places/elmStreet'
import orchardPlace from '../../client/src/three/regional/places/orchardStreet'
import { length, nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

const models = [cottageRange, remnant, row, court, terrace, lodge]
const site = (id: string) => region.buildings.find((f) => f.id === id)!
const way = (id: string) => region.roads.find((f) => f.id === id)!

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

test('Orchard Street and Elm Street are closed from the street, the yards and above', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  for (const model of models) {
    const f = site(model.id),
      k = new Kit('building')
    assert.ok(model.mass!(k, f))
    const group = k.finish()
    t.after(() => disposeGroup(group))
    const triangles = meshes(group, model.id)
    t.diagnostic(model.id + ' ' + triangles)
    // Two of these outlines hold thirteen and fifteen houses.
    const most = model === cottageRange || model === row ? 60000 : 30000
    assert.ok(triangles < most, model.id + ' has ' + triangles + ' triangles')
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
    const p = f.points
    const inside = (x: number, z: number) =>
      occupies(x, z, f) && p.every((a, i) => nearest(x, z, a, p[(i + 1) % p.length]) > 0.5 ** 2)
    const [xs, zs] = [p.map((q) => q[0]), p.map((q) => q[1])]
    const open: string[] = []
    let roof = 0
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.83)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.79) {
        if (!inside(x, z)) continue
        const hit = faces(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        if (!hit?.up || hit.at.y < 2.2) open.push(x.toFixed(1) + ', ' + z.toFixed(1))
        roof++
      }
    assert.deepEqual(open.slice(0, 8), [], model.id + ' is open above')
    assert.ok(roof > 20, model.id)
    // Level towards every wall, at three heights and from outside.
    for (let i = 0; i < p.length; i++) {
      const [a, b] = [p[i], p[(i + 1) % p.length]],
        w = length(a, b)
      if (w < 2) continue
      const out = new Vector3(a[1] - b[1], 0, b[0] - a[0]).divideScalar(w)
      for (let s = 0.04; s < 1; s += 1.1 / w)
        for (const y of [0.4, 1.3, 2.1]) {
          const from = new Vector3(a[0] + s * (b[0] - a[0]), y, a[1] + s * (b[1] - a[1])).addScaledVector(
            out,
            1.8
          )
          const hit = faces(from, out.clone().negate())
          assert.ok(
            hit?.up && hit.at.distanceTo(from) < 3.4,
            `${model.id} is open at edge ${i}, ${(s * w).toFixed(1)} m, ${y} m up`
          )
        }
    }
  }
})

test('Beds, railings and walls leave the pavements, the doors and the footpath open', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  t.mock.method(RGBELoader.prototype, 'load', () => new DataTexture())
  for (const [name, place] of Object.entries({ orchardPlace, elmPlace })) {
    const k = new Kit()
    for (const _ of place.paint!(k) ?? []);
    const group = k.finish()
    t.after(() => disposeGroup(group))
    const triangles = meshes(group, name)
    t.diagnostic(name + ' ' + triangles)
    assert.ok(triangles < 90000, name + ' has ' + triangles + ' triangles')
  }
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.4), id)
  // Along both pavements, midway between the kerb and what stands behind it.
  const blocked: string[] = []
  for (let s = 12; s < 131; s += 0.7)
    for (const side of ['north', 'south'] as const) {
      const right = offsetAt(kerbs[side], s),
        ways = [0.1, 0.3, 0.45, 0.6].map((d) => orchard.at(s, right + Math.sign(right) * d))
      if (!ways.some(([x, z]) => streetClear(x, z, 0.3))) blocked.push(side + ' ' + s.toFixed(1))
    }
  assert.deepEqual(blocked, [])
  // Up to every door, but not into the beds and front areas.
  const reached = (at: Vec2, label: string) => assert.ok(streetClear(...at, 0.3), label + ' ' + at)
  for (const [i, { edge, l, door }] of homes.entries())
    for (const out of [0.45, 0.8, 1.1]) reached(frame(cottages, edge)(l + door, out), 'Cottage ' + (i + 1))
  for (const { edge, l, r, out } of beds)
    assert.ok(!streetClear(...frame(cottages, edge)((l + r) / 2, out - 0.1), 0.2))
  for (const { side, l, r, out } of [
    ...railed,
    ...steps.map(({ side, at, half, out }) => ({ side, l: at - half, r: at + half, out })),
  ])
    assert.ok(!streetClear(...frame(fronts, side)((l + r) / 2, out - 0.1), 0.2), side + ' ' + l)
  for (let i = 0; i < 8; i++)
    for (const out of [0.45, 1.2, 2.2]) reached(front(i * plot + 1.02, out), 'Elm Street ' + (8 - i))
  for (const id of ['w3986851', 'w145160319', 'w147495415']) {
    const line = way(id).points,
      long = line.slice(1).reduce((sum, b, i) => sum + distance(line[i], b), 0),
      route = walkingRoute(line[0], line.at(-1)!)
    const walked = route.slice(1).reduce((sum, b, i) => sum + distance(route[i], b), 0)
    assert.ok(route.length && walked < long * 1.35 + 12, id + ' ' + walked)
  }
})
