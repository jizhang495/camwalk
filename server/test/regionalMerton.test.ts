import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import garage from '../../client/src/three/blocks/w158932431'
import coach from '../../client/src/three/blocks/w158932435'
import house from '../../client/src/three/blocks/w158932436'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import type { Point } from '../../client/src/three/regional/defrevilleParts'
import {
  flights,
  floor,
  foundation,
  gardenWall,
  mertonFloors,
  mertonSolids,
  onHouse,
  reach,
} from '../../client/src/three/regional/mertonPlan'
import { crossesWall, nearest, occupies, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const siteOf = ({ id }: BuildingDetail) => region.buildings.find((b) => b.id === id)!

/** Draw a model without a browser and keep its faces, relative to the foundation. */
function record(model: BuildingDetail, scope: 'building' | 'district' = 'building') {
  const k = new Kit(scope)
  let frame = { x: 0, y: 0, z: 0, yaw: 0 }
  const world = ([x, y, z]: Point): Point => [
    frame.x + x * Math.cos(frame.yaw) + z * Math.sin(frame.yaw),
    frame.y + y,
    frame.z - x * Math.sin(frame.yaw) + z * Math.cos(frame.yaw),
  ]
  const faces: Point[][] = []
  let count = 0
  k.at = (x, y, z, yaw, inner) => {
    const before = frame
    const [u, v, w] = world([x, y, z])
    frame = { x: u, y: v, z: w, yaw: before.yaw + yaw }
    inner()
    frame = before
  }
  k.place = (_level, inner) => inner()
  k.box = (x, y, z, w, h, d, finish) => {
    assert.ok([x, y, z, w, h, d].every(Number.isFinite) && Math.min(w, h, d) > 0, `${finish} ${[w, h, d]}`)
    count += 12
    // Only the top matters here: copings and stacks close the gables.
    const [p, q, r, t] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([i, j]) => world([x + (i * w) / 2, y + h / 2, z + (j * d) / 2]))
    faces.push([p, q, r], [p, r, t])
  }
  k.cyl = (_x, _y, _z, _a, _b, h, _tint, n = 12) => {
    assert.ok(h > 0)
    count += 4 * n
  }
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite))
    count += 4 * (p[8] ?? 8)
  }
  k.ball = () => (count += 80)
  k.sign = () => (count += 2)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    faces.push([world(a), world(b), world(c)])
    count++
  }
  assert.equal(model.mass!(k, siteOf(model)), true)
  return { faces, count }
}
/** Height of the highest face over a place. */
function cover(faces: Point[][], [x, z]: [number, number]) {
  let top = -1
  for (const [a, b, c] of faces) {
    const [u, v, s, t] = [b[0] - a[0], b[2] - a[2], c[0] - a[0], c[2] - a[2]],
      det = u * t - v * s
    if (Math.abs(det) < 1e-9) continue
    const i = ((x - a[0]) * t - (z - a[2]) * s) / det,
      j = (u * (z - a[2]) - v * (x - a[0])) / det
    if (i >= -1e-6 && j >= -1e-6 && i + j <= 1 + 1e-6)
      top = Math.max(top, a[1] + i * (b[1] - a[1]) + j * (c[1] - a[1]))
  }
  return top
}

test('The roofs of Merton House and its outbuildings are closed and within budget', () => {
  for (const [model, low, high, most] of [
    [house, 1.9, 14.6, 40000],
    [coach, 3.8, 6.3, 6000],
    [garage, 2.5, 2.8, 2500],
  ] as const) {
    const { faces, count } = record(model, 'district')
    if (process.env.COUNT) console.log(model.name, count)
    assert.ok(count < most, `${model.name}: ${count}`)
    const ring = siteOf(model).points,
      xs = ring.map((p) => p[0]),
      zs = ring.map((p) => p[1])
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.4)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.4) {
        // Half a metre in from every wall.
        const within = [0, 1, 2, 3, 4, 5, 6, 7].every((i) => {
          const a = (i * Math.PI) / 4
          return occupies(x + 0.4 * Math.cos(a), z + 0.4 * Math.sin(a), siteOf(model), 0)
        })
        if (!within) continue
        const y = cover(faces, [x, z])
        assert.ok(y > low && y < high, `${model.name} at ${x.toFixed(1)}, ${z.toFixed(1)}: ${y.toFixed(2)}`)
      }
  }
})

test('Both flights lead from the lawn to the ground floor', () => {
  assert.ok(Math.abs(foundationLevel(siteOf(house)) - foundation) < 0.005)
  assert.equal(mertonFloors.length, 4)
  for (const f of Object.values(flights)) {
    const at = (out: number) => onHouse(f.u, f.v - out)
    assert.ok(Math.abs(walkHeight(...at(f.landing / 2)) - foundation - floor) < 0.08)
    assert.ok(streetClear(...at(reach(f) + 0.8), 0.3))
    const rise = floor + foundation - walkHeight(...at(reach(f) + 0.4))
    assert.ok(rise / (f.treads + 1) > 0.15 && rise / (f.treads + 1) < 0.24, String(rise))
  }
})

test('The garden wall stops walkers and leaves the mapped ways open', () => {
  for (const solid of mertonSolids)
    for (const [x, z] of solid.points)
      for (const road of region.roads)
        for (let i = 1; i < road.points.length; i++) {
          const [a, b] = [road.points[i - 1], road.points[i]]
          if (Math.min(Math.abs(a[0] - x), Math.abs(b[0] - x)) > 60) continue
          assert.ok(nearest(x, z, a, b) > 1, `${solid.id} and ${road.id}`)
        }
  for (let i = 1; i < gardenWall.length; i++) {
    const [[x, z], [u, v]] = [gardenWall[i - 1], gardenWall[i]],
      l = Math.hypot(u - x, v - z),
      mid = [(x + u) / 2, (z + v) / 2],
      side = [((z - v) / l) * 0.6, ((u - x) / l) * 0.6]
    assert.ok(crossesWall([mid[0] - side[0], mid[1] - side[1]], [mid[0] + side[0], mid[1] + side[1]]))
  }
})
