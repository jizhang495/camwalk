import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import trinity from '../../client/src/three/blocks/w13988443'
import catharine from '../../client/src/three/blocks/w13988468'
import bungalow from '../../client/src/three/blocks/w166374879'
import cottage from '../../client/src/three/blocks/w170216418'
import west, { walls as westWalls } from '../../client/src/three/blocks/w93136305'
import middle, { walls as middleWalls } from '../../client/src/three/blocks/w93136309'
import flats, { walls } from '../../client/src/three/blocks/w93136311'
import low, { walls as lowWalls } from '../../client/src/three/blocks/w93136313'
import { Kit } from '../../client/src/three/kit'
import { windowsOn } from '../../client/src/three/regional/beaulandsFlats'
import { beaulandsSolids } from '../../client/src/three/regional/beaulandsPlan'
import {
  belvoirBoatSolids,
  boatFrame,
  catharine as catharineWalls,
  catharineFence,
  trinity as trinityWalls,
} from '../../client/src/three/regional/belvoirBoatsPlan'
import { roofHeight } from '../../client/src/three/regional/homePlan'
import { kerbAt } from '../../client/src/three/regional/places/plans/beaulandsClose'
import { streetClear } from '../../client/src/three/streetPlan'

type Point = [number, number, number]
const siteOf = (id: string) => region.buildings.find((b) => b.id === id)!
const inside = (x: number, z: number, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a ? !odd : odd
  }, false)

/** Every triangle of a model and the lids of its level boxes, in map metres above the floor. */
function collect(model: BuildingDetail) {
  const k = new Kit('building')
  let frame = new Matrix4(),
    count = 0
  const faces: [Point, Point, Point][] = []
  k.at = (x, y, z, yaw, paint) => {
    const parent = frame
    frame = parent.clone().multiply(new Matrix4().makeRotationY(yaw).setPosition(x, y, z))
    paint()
    frame = parent
  }
  const add = (...points: [Point, Point, Point]) => {
    const face = points.map((p) => new Vector3(...p).applyMatrix4(frame).toArray()) as [Point, Point, Point]
    assert.ok(face.flat().every(Number.isFinite), model.name + ' has a broken face')
    faces.push(face)
  }
  k.tri = (a, b, c) => {
    count++
    add(a, b, c)
  }
  k.box = (x, y, z, w, h, d, tint, rx = 0, _ry = 0, rz = 0) => {
    assert.ok([x, y, z].every(Number.isFinite) && Math.min(w, h, d) > 0, `${model.name}: ${tint} ${[w, h, d]}`)
    count += 12
    if (rx || rz) return
    const [l, r, n, f, top] = [x - w / 2, x + w / 2, z + d / 2, z - d / 2, y + h / 2]
    add([l, top, n], [r, top, n], [r, top, f])
    add([l, top, n], [r, top, f], [l, top, f])
  }
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite))
    count += 4 * (p[8] ?? 8)
  }
  k.ball = () => void (count += 80)
  k.cyl = (x, y, z, a, b, h, _tint, n = 12) => {
    assert.ok([x, y, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0, model.name)
    count += 4 * n
  }
  assert.equal(model.mass!(k, siteOf(model.id)), true)
  return { faces, count }
}

const rows: [model: BuildingDetail, low: number, high: number, most: number, ring: Vec2[]][] = [
  // The painted walls stand inside both outlines on the river.
  [
    trinity,
    2.7,
    10,
    30000,
    [
      [1.2, 1.8],
      [18.3, 1.8],
      [18.3, 21.8],
      [1.2, 21.8],
    ].map(([u, v]) => boatFrame('trinity')(u, v)),
  ],
  [
    catharine,
    2.7,
    9.2,
    30000,
    [
      [1.6, 1.7],
      [13.3, 1.7],
      [13.3, 20.7],
      [1.6, 20.7],
    ].map(([u, v]) => boatFrame('catharine')(u, v)),
  ],
  [flats, 7.2, 10, 25000, siteOf(flats.id).points],
  [west, 5, 10.2, 25000, siteOf(west.id).points],
  [middle, 6.9, 10.2, 25000, siteOf(middle.id).points],
  [low, 2.4, 7.7, 25000, siteOf(low.id).points],
  [bungalow, 1.9, 5.3, 6000, siteOf(bungalow.id).points],
  [cottage, 2.2, 5.3, 8000, siteOf(cottage.id).points],
]
for (const [model, low, high, most, points] of rows)
  test(`${model.name}: the roof is closed and the model keeps to its budget`, () => {
    const { faces, count } = collect(model)
    const xs = points.map((p) => p[0]),
      zs = points.map((p) => p[1]),
      holes: string[] = []
    for (let x = Math.min(...xs) + 0.27; x < Math.max(...xs); x += 0.6)
      for (let z = Math.min(...zs) + 0.23; z < Math.max(...zs); z += 0.6) {
        // Stay a little inside, where the drawn wall may leave the mapped one.
        const clear = [
          [0.45, 0],
          [-0.45, 0],
          [0, 0.45],
          [0, -0.45],
        ].every(([u, v]) => inside(x + u, z + v, points))
        if (!clear) continue
        let y = -Infinity,
          up = false
        for (const [a, b, c] of faces) {
          if (Math.min(a[0], b[0], c[0]) > x || Math.max(a[0], b[0], c[0]) < x) continue
          const n = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
          if (Math.abs(n) < 1e-6) continue
          const s = ((b[2] - z) * (c[0] - x) - (b[0] - x) * (c[2] - z)) / n,
            t = ((c[2] - z) * (a[0] - x) - (c[0] - x) * (a[2] - z)) / n,
            r = 1 - s - t
          if (s < -1e-6 || t < -1e-6 || r < -1e-6) continue
          const h = s * a[1] + t * b[1] + r * c[1]
          if (h > y + 1e-6) [y, up] = [h, n > 0]
        }
        if (!up || y < low || y > high) holes.push(`${x.toFixed(1)}, ${z.toFixed(1)}: ${y.toFixed(2)}`)
      }
    assert.deepEqual(holes, [])
    assert.ok(count > 1000 && count < most, `${count} triangles`)
  })

test('Windows of the flats stay under their roofs and clear of each other', () => {
  for (const s of [walls, westWalls, middleWalls, lowWalls].flat()) {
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
          (typeof s.under === 'number' ? s.under : roofHeight(s.under, at(x))) > o.top + 0.12,
          `window in the roof of the wall from ${s.from}`
        )
      for (const p of found)
        if (p !== o && p.low < o.top && o.low < p.top)
          assert.ok(Math.abs(p.x - o.x) >= (p.w + o.w) / 2 + 0.1, `windows meet on the wall from ${s.from}`)
    }
  }
})

test('The river path passes both boathouses, and the fence and the stairs stop a walker', () => {
  const path = region.roads.find((r) => r.id === 'w668339455')!
  for (let i = 1; i < path.points.length; i++) {
    const [a, b] = [path.points[i - 1], path.points[i]]
    if (Math.hypot(a[0] - 885, a[1] + 805) > 40) continue
    for (let t = 0; t < 1; t += 0.02) {
      const [x, z] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      assert.ok(streetClear(x, z, 0.5), `river path at ${x.toFixed(1)}, ${z.toFixed(1)}`)
    }
  }
  for (const s of [...belvoirBoatSolids, ...beaulandsSolids]) assert.ok(!streetClear(...s.centre, 0.1), s.id)
  assert.ok(streetClear(...boatFrame('catharine')(catharineFence.u + 1, 6), 0.4))
})

test('The hard is open up to the doors of the boathouses', () => {
  // The spiral stair of the second house stands further along its front.
  for (const [id, { l, m, face }] of [
    ['trinity', trinityWalls],
    ['catharine', catharineWalls],
  ] as const)
    for (const part of [0.2, 0.4, 0.6]) {
      const u = l + (m - l) * part
      assert.ok(streetClear(...boatFrame(id)(u, face - 0.4), 0.33), `${id} at ${u.toFixed(1)}`)
      assert.ok(!streetClear(...boatFrame(id)(u, face + 0.2), 0.1), `${id} is open at ${u.toFixed(1)}`)
    }
})

test('The kerb of Beaulands Close runs straight on past its last point', () => {
  const rise = (x: number) => kerbAt(x + 0.1)[1] - kerbAt(x)[1]
  assert.ok(Math.abs(rise(1040) - rise(1030)) < 1e-6)
})

for (const way of ['w882173868', 'w882173867', 'w882173866', 'w882173857'])
  test(`The path ${way} to the flats stays open beside the stairs`, () => {
    const { points } = region.roads.find((r) => r.id === way)!
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]],
        long = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (let d = 0; d <= long; d += 0.4) {
        const [x, z]: Vec2 = [a[0] + ((b[0] - a[0]) * d) / long, a[1] + ((b[1] - a[1]) * d) / long]
        // Both ends may lie at the wall behind a recess.
        if ([points[0], points.at(-1)!].some((p) => Math.hypot(p[0] - x, p[1] - z) < 0.75)) continue
        assert.ok(streetClear(x, z, 0.3), `path at ${x.toFixed(1)}, ${z.toFixed(1)}`)
      }
    }
  })
