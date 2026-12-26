import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DataTexture, DoubleSide, InstancedMesh, Mesh, Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Material } from 'three'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import east from '../../client/src/three/blocks/w172298669'
import north from '../../client/src/three/blocks/w171887781'
import vet from '../../client/src/three/blocks/w145162489'
import middle from '../../client/src/three/blocks/w171887777'
import south from '../../client/src/three/blocks/w170821091'
import hall from '../../client/src/three/blocks/w145168165'
import earl from '../../client/src/three/blocks/w145162483'
import studio from '../../client/src/three/blocks/w171463864'
import { disposeGroup, Kit } from '../../client/src/three/kit'
import { area, bays, frame, gates, railed, stoops } from '../../client/src/three/regional/clarendonPlan'
import { clarendon, kerbs } from '../../client/src/three/regional/clarendonStreet'
import { offsetAt } from '../../client/src/three/regional/laidStreet'
import place from '../../client/src/three/regional/places/clarendonStreet'
import { length, nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

const models = [vet, south, hall, east, north, middle, earl, studio]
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

test('Clarendon Street is closed from the street, the yards and above', (t) => {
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
    // The long outline on the east side holds nineteen houses behind railings.
    assert.ok(triangles < (model === east ? 60000 : 30000), model.id + ' has ' + triangles + ' triangles')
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
    let roof = 0
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.93)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.89) {
        if (!inside(x, z)) continue
        const hit = faces(new Vector3(x, 30, z), new Vector3(0, -1, 0))
        if (!hit?.up || hit.at.y < 2.2) faults.push(`${model.id} above ${x.toFixed(1)}, ${z.toFixed(1)}`)
        roof++
      }
    assert.ok(roof > 20, model.id)
    // Level towards every wall, at three heights and from outside.
    for (let i = 0; i < p.length; i++) {
      const [a, b] = [p[i], p[(i + 1) % p.length]],
        w = length(a, b)
      if (w < 2) continue
      // The rear of two ranges in Earl Street stands behind the mapped line.
      const far = model === earl && i === 5 ? 4.6 : 1.8
      const out = new Vector3(a[1] - b[1], 0, b[0] - a[0]).divideScalar(w)
      for (let s = 0.3 / w; s < 1 - 0.3 / w; s += 1.137 / w)
        for (const y of [0.4, 1.3, 2.1]) {
          const from = new Vector3(a[0] + s * (b[0] - a[0]), y, a[1] + s * (b[1] - a[1])).addScaledVector(out, far)
          const hit = faces(from, out.clone().negate())
          if (!hit || hit.at.distanceTo(from) > far + 1.8) faults.push(`${model.id} edge ${i}, ${(s * w).toFixed(1)} m, ${y} m up`)
        }
    }
  }
  assert.deepEqual(faults.slice(0, 40), [])
})

test('Railings, bays and cars leave both pavements and every door of Clarendon Street open', (t) => {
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
  // Along both pavements, midway between the kerb and what stands behind it.
  const blocked: string[] = []
  for (let s = 24; s < 172; s += 0.7)
    for (const side of ['west', 'east'] as const) {
      const right = offsetAt(kerbs[side], s),
        ways = [0.15, 0.4, 0.6, 0.8].map((d) => clarendon.at(s, right + Math.sign(right) * d))
      if (!ways.some(([x, z]) => streetClear(x, z, 0.3))) blocked.push(side + ' ' + s.toFixed(1))
    }
  assert.deepEqual(blocked, [])
  const reached = (at: [number, number], label: string) => assert.ok(streetClear(...at, 0.3), label + ' ' + at)
  // To the foot of all steps, but not into the areas or the bays.
  for (const { at } of stoops) reached(frame('east')(at, area.rail + 0.4), 'Steps')
  for (const [l, r] of railed) assert.ok(!streetClear(...frame('east')((l + r) / 2, area.rail - 0.1), 0.2))
  for (const { at, out } of bays) assert.ok(!streetClear(...frame('south')(at, out - 0.1), 0.2))
  assert.ok(!streetClear(...frame('south')((gates.inner + gates.outer) / 2, gates.at), 0.2))
  for (const x of [4.6, 10.1, 15.65, 20.35, 29.5]) reached(frame('south')(x, 0.6), 'Door')
  const line = region.roads.find((f) => f.id === 'w3986857')!.points,
    long = line.slice(1).reduce((sum, b, i) => sum + distance(line[i], b), 0),
    route = walkingRoute(line[0], line.at(-1)!)
  const walked = route.slice(1).reduce((sum, b, i) => sum + distance(route[i], b), 0)
  assert.ok(route.length && walked < long * 1.35 + 12, 'Clarendon Street ' + walked)
})
