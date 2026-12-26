import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import hostelModel from '../../client/src/three/blocks/w112686744'
import brownModel from '../../client/src/three/blocks/w112686745'
import fortyModel from '../../client/src/three/blocks/w112685869'
import thirtyEightModel from '../../client/src/three/blocks/w112685872'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import {
  brown,
  hostel,
  onMap,
  westRoadHouseSolids,
  westRoadRings,
} from '../../client/src/three/regional/westRoadHousesPlan'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

/** Paint a model on its own and keep its flat faces in map metres. */
function capture(model: BuildingDetail) {
  const k = new Kit('building'),
    base = () => (k as unknown as { base: Matrix4 }).base
  const faces: Vector3[][] = []
  let count = 0
  k.place = (_level, draw) => draw()
  k.tri = (a, b, c, tint) => {
    count++
    const points = [a, b, c].map((v) => new Vector3(...v).applyMatrix4(base()))
    assert.ok(
      points.every((v) => v.toArray().every(Number.isFinite)),
      model.id + ' ' + tint
    )
    faces.push(points)
  }
  k.box = (x, y, z, w, h, d, tint) => {
    count += 12
    assert.ok(
      [x, y, z].every(Number.isFinite) && Math.min(w, h, d) > 0,
      [model.id, tint, x, y, z, w, h, d].join(' ')
    )
  }
  k.cyl = (_x, _y, _z, a, b, h, tint, sides = 12) => {
    count += sides * 4
    assert.ok(Math.max(a, b) > 0 && h > 0, model.id + ' ' + tint)
  }
  k.rod = (x, y, z, u, v, w, r, tint, sides = 8) => {
    count += sides * 4
    assert.ok(r > 0 && Math.hypot(u - x, v - y, w - z) > 0, model.id + ' ' + tint)
  }
  assert.equal(model.mass?.(k, site(model.id)), true)
  return { faces, count }
}

/** Highest face over a point that looks up at the sky. */
function roof(faces: Vector3[][], x: number, z: number) {
  let top = -Infinity
  for (const [a, b, c] of faces) {
    const det = (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x)
    // A positive cross product over X and Z looks down.
    if (det > -1e-7) continue
    const f = ((x - a.x) * (c.z - a.z) - (z - a.z) * (c.x - a.x)) / det,
      g = ((z - a.z) * (b.x - a.x) - (x - a.x) * (b.z - a.z)) / det
    if (f >= -1e-6 && g >= -1e-6 && f + g <= 1.000001)
      top = Math.max(top, a.y + f * (b.y - a.y) + g * (c.y - a.y))
  }
  return top
}
const away = (x: number, z: number, [a, b]: Vec2, [c, d]: Vec2) => {
  const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)))
  return Math.hypot(x - a - t * (c - a), z - b - t * (d - b))
}
function inside(x: number, z: number, ring: Vec2[], margin: number) {
  let hit = false,
    near = Infinity
  for (const [i, [a, b]] of ring.entries()) {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) hit = !hit
    near = Math.min(near, away(x, z, [a, b], [c, d]))
  }
  return hit && near > margin
}

test('The four houses have closed roofs over their whole plan', () => {
  for (const model of [hostelModel, brownModel, fortyModel, thirtyEightModel]) {
    const { faces, count } = capture(model),
      ring = westRoadRings.find(([id]) => id === model.id)![1]
    assert.ok(count < 25_000, `${model.id} has ${count} triangles`)
    const [xs, zs] = [0, 1].map((i) => ring.map((p) => p[i]))
    const open: string[] = []
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.61)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.61)
        if (inside(x, z, ring, 0.2) && !(roof(faces, x, z) > 2.4)) open.push(`${x.toFixed(1)},${z.toFixed(1)}`)
    assert.deepEqual(open, [], model.id)
  }
})

test('The main ridges keep to the measured heights', () => {
  for (const [model, house, u, v, height] of [
    [hostelModel, hostel, 1.5, 0, 11.2],
    [hostelModel, hostel, 7.2, 3, 10.2],
    [brownModel, brown, 1, 3.1, 7.8],
    [brownModel, brown, 8, -1.3, 7.9],
  ] as const) {
    const y = roof(capture(model).faces, ...onMap(house)(u, v))
    assert.ok(Math.abs(y - height) < 0.03, `${model.id} ${y}`)
  }
})

test('Walkers go round the bays and through the gate between the hostels', () => {
  const west = onMap(hostel),
    east = onMap(brown)
  // Bays that the map leaves out are solid, and the recess of the garden front is open.
  for (const p of [west(7.2, 5.9), west(-5.8, 6), west(-9.8, 0), east(-2.8, 7), east(8.1, 6.9)])
    assert.ok(!streetClear(...p, 0.33), p.join(','))
  assert.ok(streetClear(...west(1, 4.4), 0.33))
  // The mapped path between the houses and West-Bye Lane keep their width.
  for (const [id, half] of [
    ['w138996719', 0.7],
    ['w112682550', 2.2],
  ] as const) {
    const line = region.roads.find((r) => r.id === id)!.points
    line.slice(1).forEach((b, i) => {
      const a = line[i]
      assert.ok(!crossesWall(a, b), id)
      for (const s of westRoadHouseSolids)
        for (const [x, z] of s.points) assert.ok(away(x, z, a, b) > half - 0.3, `${id} ${s.id}`)
    })
  }
})
