import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import { region } from '../../client/src/geo/region'
import type { Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import west, { walls as westWalls } from '../../client/src/three/blocks/w191209734'
import east, { walls as eastWalls } from '../../client/src/three/blocks/w882173876'
import shrubbery, { outline } from '../../client/src/three/blocks/w169445982'
import gabled from '../../client/src/three/blocks/w169445971'
import pebble from '../../client/src/three/blocks/w1571385430'
import yard from '../../client/src/three/blocks/w169445984'
import garage from '../../client/src/three/blocks/w169446006'
import tall from '../../client/src/three/blocks/w882173875'
import { windowsOn } from '../../client/src/three/regional/beaulandsFlats'
import { boundary, onMap, yardEdges } from '../../client/src/three/regional/defrevilleYardsPlan'
import { roofHeight } from '../../client/src/three/regional/homePlan'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

type Point = [number, number, number]
const inside = (x: number, z: number, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a ? !odd : odd
  }, false)
const siteOf = (id: string) => region.buildings.find((b) => b.id === id)!

/** Every triangle of a model and the lid of every level box, in map metres above its floor. */
function collect(model: BuildingDetail) {
  const k = new Kit('building')
  let frame = new Matrix4(),
    count = 0
  const faces: [Point, Point, Point][] = []
  const at = (p: Point) => new Vector3(...p).applyMatrix4(frame).toArray() as Point
  k.at = (x, y, z, yaw, paint) => {
    const parent = frame
    frame = parent.clone().multiply(new Matrix4().makeRotationY(yaw).setPosition(x, y, z))
    paint()
    frame = parent
  }
  const add = (...points: [Point, Point, Point]) => {
    const face = points.map(at) as [Point, Point, Point]
    assert.ok(face.flat().every(Number.isFinite), model.name + ' has a broken face')
    faces.push(face)
  }
  k.tri = (a, b, c) => {
    count++
    add(a, b, c)
  }
  k.box = (x, y, z, w, h, d, _tint, rx = 0, _ry = 0, rz = 0) => {
    assert.ok([x, y, z, w, h, d].every(Number.isFinite), model.name + ' has a broken box')
    count += 12
    if (rx || rz) return
    const [l, r, n, f, top] = [x - w / 2, x + w / 2, z + d / 2, z - d / 2, y + h / 2]
    add([l, top, n], [r, top, n], [r, top, f])
    add([l, top, n], [r, top, f], [l, top, f])
  }
  k.rod = k.ball = () => void (count += 20)
  k.cyl = () => void (count += 32)
  assert.equal(model.mass!(k, siteOf(model.id)), true)
  return { faces, count }
}

/** What a bird sees at each half metre of the outline: the height, and whether it is the upper side of a face. */
function fromAbove(model: BuildingDetail, points = siteOf(model.id).points) {
  const { faces, count } = collect(model)
  const xs = points.map((p) => p[0]),
    zs = points.map((p) => p[1])
  const seen: { place: Vec2; y: number; up: boolean }[] = []
  for (let x = Math.min(...xs) + 0.27; x < Math.max(...xs); x += 0.5)
    for (let z = Math.min(...zs) + 0.23; z < Math.max(...zs); z += 0.5) {
      // Stay a little inside, where the drawn wall may leave the mapped one.
      const clear = [
        [0.35, 0],
        [-0.35, 0],
        [0, 0.35],
        [0, -0.35],
      ].every(([u, v]) => inside(x + u, z + v, points))
      if (!clear) continue
      let y = -Infinity,
        up = false
      for (const [a, b, c] of faces) {
        const n = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
        if (Math.abs(n) < 1e-6) continue
        const s = ((b[2] - z) * (c[0] - x) - (b[0] - x) * (c[2] - z)) / n,
          t = ((c[2] - z) * (a[0] - x) - (c[0] - x) * (a[2] - z)) / n,
          r = 1 - s - t
        if (s < -1e-6 || t < -1e-6 || r < -1e-6) continue
        const h = s * a[1] + t * b[1] + r * c[1]
        if (h > y + 1e-6) [y, up] = [h, n > 0]
      }
      seen.push({ place: [x, z], y, up })
    }
  return { seen, count }
}

const rows: [model: BuildingDetail, low: number, high: number, most: number, points?: Vec2[]][] = [
  [west, 4.9, 10.1, 25000],
  [east, 4.9, 9.6, 25000],
  [tall, 1.9, 11.5, 8000],
  // The map gives this house square corners where it has bays.
  [shrubbery, 5.6, 9.9, 20000, outline.map(([u, v]) => onMap(u, v))],
  [gabled, 4.4, 7.6, 6000],
  [pebble, 2.4, 5.2, 4000],
  [yard, 1.8, 4, 4000],
  [garage, 2.4, 4.1, 2000],
]
for (const [model, low, high, most, points] of rows)
  test(`${model.name}: the roof is closed over the whole outline`, () => {
    const { seen, count } = fromAbove(model, points)
    const holes = seen.filter(({ y, up }) => !up || y < low || y > high)
    assert.deepEqual(holes, [])
    assert.ok(count < most, `${count} triangles`)
  })

test('Windows of the flats stay under their roofs and clear of each other', () => {
  for (const s of [...westWalls, ...eastWalls]) {
    const long = Math.hypot(s.to[0] - s.from[0], s.to[1] - s.from[1])
    const at = (x: number): Vec2 => [
      s.from[0] + ((s.to[0] - s.from[0]) * x) / long,
      s.from[1] + ((s.to[1] - s.from[1]) * x) / long,
    ]
    const found = windowsOn(s)
    for (const o of found) {
      const [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
      assert.ok(l >= -1e-6 && r <= long + 1e-6, `window beyond the wall from ${s.from}`)
      for (const x of [l, r])
        assert.ok(
          (typeof s.under === 'number' ? s.under : roofHeight(s.under, at(x))) > o.top + 0.15,
          `window in the roof of the wall from ${s.from}`
        )
      for (const p of found)
        if (p !== o && p.low < o.top && o.low < p.top)
          assert.ok(Math.abs(p.x - o.x) >= (p.w + o.w) / 2 + 0.1, `windows meet on the wall from ${s.from}`)
    }
  }
})

test('Walkers pass along the pavement outside The Shrubbery and not through its boundary', () => {
  for (const e of yardEdges) assert.ok(!streetClear(...e.centre, 0), e.id)
  for (let u = -15; u <= 7.8; u += 0.4) {
    assert.ok(streetClear(...boundary(u, -1), 0.4), `pavement at ${u}`)
    assert.ok(crossesWall(boundary(u, -0.5), boundary(u, 1.4)), `boundary at ${u}`)
  }
})

test('The mapped path into the flats stays open beside the stairs', () => {
  const { points } = region.roads.find((r) => r.id === 'w882173865')!
  // The path turns back at both ends just before the rear wall.
  points.slice(1).forEach(([x, z], i) => {
    const [a, b] = points[i]
    for (let t = 0.1; t < 0.9; t += 0.1) assert.ok(streetClear(a + (x - a) * t, b + (z - b) * t), `${i} ${t}`)
  })
})
