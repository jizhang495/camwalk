import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import house from '../../client/src/three/blocks/w112685873'
import hallModel from '../../client/src/three/blocks/w112682562'
import small from '../../client/src/three/blocks/w133765513'
import store from '../../client/src/three/blocks/w133765514'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import {
  board,
  canopy,
  eastFront,
  hall,
  inHall,
  piers,
  westRoadMusicSolids,
} from '../../client/src/three/regional/westRoadMusicPlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

/** Paint a model on its own. Keep its flat faces and the middles of its boxes in map metres. */
function capture(model: BuildingDetail) {
  const k = new Kit('building'),
    base = () => (k as unknown as { base: Matrix4 }).base
  const faces: Vector3[][] = [],
    boxes: { at: Vector3; size: number[] }[] = []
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
    boxes.push({ at: new Vector3(x, y, z).applyMatrix4(base()), size: [w, h, d] })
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
  return { faces, boxes, count }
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

function inside(x: number, z: number, ring: Vec2[], margin: number) {
  let hit = false,
    near = Infinity
  for (const [i, [a, b]] of ring.entries()) {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) hit = !hit
    const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)))
    near = Math.min(near, Math.hypot(x - a - t * (c - a), z - b - t * (d - b)))
  }
  return hit && near > margin
}

test('The concert hall, its stores and 17 West Road have closed roofs over their whole plan', () => {
  for (const [model, limit] of [
    [hallModel, 60_000],
    [house, 25_000],
    [store, 1_500],
    [small, 500],
  ] as const) {
    const { faces, count } = capture(model),
      ring = site(model.id).points
    assert.ok(count < limit, `${model.id} has ${count} triangles`)
    const [xs, zs] = [0, 1].map((i) => ring.map((p) => p[i]))
    const open: string[] = []
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.73)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.73) {
        if (!inside(x, z, ring, 0.25) || roof(faces, x, z) > 2) continue
        if (model === hallModel) {
          // The west recess and the small court south of the hall are open to the ground.
          const u = (x - inHall(0, 0)[0]) * Math.cos(0.115) - (z - inHall(0, 0)[1]) * Math.sin(0.115),
            v = (x - inHall(0, 0)[0]) * Math.sin(0.115) + (z - inHall(0, 0)[1]) * Math.cos(0.115)
          if (u < -21.1 && v > 13 && v < 19.7) continue
          if (u > -7 && u < -0.4 && v > 14.5 && v < 20.5) continue
        }
        open.push(`${x.toFixed(1)},${z.toFixed(1)}`)
      }
    assert.deepEqual(open, [], model.id)
  }
})

test('The auditorium and its fins keep to the measured heights', () => {
  const { faces, boxes } = capture(hallModel)
  assert.ok(Math.abs(roof(faces, ...inHall(-1, 0)) - 12.8) < 0.01)
  // Both slopes fall from the upright band to the brick walls.
  for (const [u, low, high] of [
    [hall.west + 0.6, 6.6, 8],
    [hall.east - 0.6, 6.9, 8.5],
  ]) {
    const y = roof(faces, ...inHall(u, 1.2))
    assert.ok(y > low && y < high, `slope ${u}: ${y}`)
  }
  // Seven posts stand on each side.
  for (const u of [hall.west, hall.east]) {
    const [x, z] = inHall(u, 0)
    const posts = boxes.filter(
      ({ at, size }) =>
        size[2] === 0.38 && size[0] === 0.16 && size[1] > 4 && Math.hypot(at.x - x, at.z - z) < 12
    )
    assert.equal(posts.length, 7)
  }
})

test('A visitor walks from the drive under the canopy to the door', () => {
  const front = frameOf(...eastFront)
  const door = front(canopy.middle, 0.75),
    under = front(canopy.middle, canopy.reach + 1),
    drive: Vec2 = [-670, 167.1]
  for (const p of [door, under, drive]) assert.ok(streetClear(...p), p.join(','))
  assert.ok(!crossesWall(drive, under) && !crossesWall(under, door))
  for (const [u, v] of piers) assert.ok(!streetClear(...front(u, v)))
  assert.ok(!streetClear(...board.at))
  // The board and the hedge leave the drive free. It ends beside the canopy.
  const road = region.roads.find((r) => r.id === 'w132558194')!
  for (const s of westRoadMusicSolids.filter(({ id }) => !id.includes('pier')))
    for (const [x, z] of s.points)
      for (const [a, b] of road.points.slice(1).map((q, i) => [road.points[i], q])) {
        const t = Math.max(
          0,
          Math.min(
            1,
            ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) /
              ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2)
          )
        )
        assert.ok(Math.hypot(x - a[0] - t * (b[0] - a[0]), z - a[1] - t * (b[1] - a[1])) > 1.85, s.id)
      }
})
