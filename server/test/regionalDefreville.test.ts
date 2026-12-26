import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import pair from '../../client/src/three/blocks/w161580414'
import kingsford from '../../client/src/three/blocks/w161576986'
import mervyn from '../../client/src/three/blocks/w161576943'
import allendale from '../../client/src/three/blocks/w161576961'
import georges from '../../client/src/three/blocks/w161576969'
import corner from '../../client/src/three/blocks/w161576950'
import briarcroft from '../../client/src/three/blocks/w161580450'
import { coat, slope, wall, type Point } from '../../client/src/three/regional/defrevilleParts'
import { defrevilleSolids, onMap, plots, type Villa } from '../../client/src/three/regional/defrevillePlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

const models = [corner, allendale, georges, briarcroft, pair, mervyn, kingsford]

function record(paint: (k: Kit) => void) {
  const k = new Kit('district')
  let frame = { x: 0, y: 0, z: 0, yaw: 0 }
  const world = ([x, y, z]: Point): Point => [
    frame.x + x * Math.cos(frame.yaw) + z * Math.sin(frame.yaw),
    frame.y + y,
    frame.z - x * Math.sin(frame.yaw) + z * Math.cos(frame.yaw),
  ]
  const faces: { points: Point[]; finish: string }[] = []
  let count = 0
  k.at = (x, y, z, yaw, inner) => {
    const before = frame
    const [u, v, w] = world([x, y, z])
    frame = { x: u, y: v, z: w, yaw: before.yaw + yaw }
    inner()
    frame = before
  }
  k.place = (_level, inner) => inner()
  k.ground = () => 0
  k.box = (x, y, z, w, h, d, finish) => {
    assert.ok(
      [x, y, z, w, h, d].every(Number.isFinite) && Math.min(w, h, d) > 0,
      `${finish} ${[x, y, z, w, h, d]}`
    )
    count += 12
  }
  k.cyl = (x, y, z, a, b, h, _tint, n = 8) => {
    assert.ok([x, y, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0)
    count += 4 * n
  }
  k.ball = () => (count += 80)
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite))
    count += 24
  }
  k.sign = () => (count += 2)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    faces.push({ points: [world(a), world(b), world(c)], finish })
    count++
  }
  paint(k)
  return { faces, count }
}
const area = ([a, b, c]: Point[]) => {
  const [u, v] = [b, c].map((p) => p.map((n, i) => n - a[i]))
  return Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2
}

test('A wall with several gables drops to the eaves between them', () => {
  const tops: Vec2[] = [
    [0, 6],
    [2, 9],
    [4, 6],
    [7, 6],
    [9, 8],
    [11, 6],
    [12, 6.5],
  ]
  const plain = { brick: coat('gault:#c0b186'), red: coat('brick:#985f4a'), stone: '#ffffff' }
  const { faces } = record((k) =>
    wall(k, [0, 0], [12, 0], tops, plain, {
      base: 0,
      lights: [{ x: 2, w: 1, low: 5.5, top: 7, panes: 'open' }],
    })
  )
  const brick = faces.filter(
    (f) => f.finish === plain.brick.tint && f.points.every((p) => Math.abs(p[2]) < 1e-9)
  )
  // The rectangle, three gables and the opening which is cut out of them.
  const expected = 72 + 6 + 4 + 0.25 - 1.5
  assert.ok(Math.abs(brick.reduce((s, f) => s + area(f.points), 0) - expected) < 1e-6)
})

test('A long slope keeps its area and faces up in every length of slates', () => {
  const ring: Point[] = [
    [0, 3, 0],
    [9, 3, 0],
    [7, 9, -8],
    [2, 9, -8],
  ]
  const { faces } = record((k) => slope(k, ring, coat('slate:#6c6f74')))
  const total = faces.reduce((s, f) => s + area(f.points), 0)
  assert.ok(Math.abs(total - 70) < 1e-6, String(total))
  for (const {
    points: [a, b, c],
  } of faces)
    assert.ok((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0)
})

test('The corner villas keep to their triangle budgets', () => {
  for (const m of models) {
    const { count } = record((k) =>
      assert.equal(m.mass!(k, region.buildings.find((b) => b.id === m.id)!), true)
    )
    assert.ok(count < (m === corner ? 60000 : 25000), `${m.name}: ${count}`)
  }
})

test('Hedges, walls and wings leave the mapped ways and the gates open', () => {
  const near = region.roads.filter((r) =>
    r.points.some(([x, z]) => x > 860 && x < 1090 && z > -1240 && z < -800)
  )
  assert.ok(near.length > 4)
  for (const solid of defrevilleSolids)
    for (const [x, z] of solid.points)
      for (const road of near)
        for (let i = 1; i < road.points.length; i++) {
          const gap = Math.sqrt(nearest(x, z, road.points[i - 1], road.points[i]))
          assert.ok(gap > 1.2, `${solid.id} stands ${gap.toFixed(2)} m from ${road.id}`)
        }
  const gates: [Villa, Vec2[]][] = [
    [
      'corner',
      [
        [6.1, -4.8],
        [16.2, -4.8],
      ],
    ],
    ['allendale', [[-0.3, -4]]],
    [
      'pair',
      [
        [4.5, -5.9],
        [6.9, -5.9],
      ],
    ],
    [
      'mervyn',
      [
        [5.3, -5.6],
        [-2.52, 6.25],
      ],
    ],
    ['kingsford', [[5, -5.5]]],
    ['briarcroft', [[-9.2, -4.1]]],
  ]
  for (const [villa, points] of gates)
    for (const [u, v] of points) assert.ok(streetClear(...onMap(villa)(u, v), 0.33), `${villa} ${u}, ${v}`)
  // A hedge stops a walker in the middle of every run.
  for (const villa of Object.keys(plots) as Villa[])
    for (const { line } of plots[villa].boundaries)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]]
        assert.ok(!streetClear(...onMap(villa)((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), 0.3), villa)
      }
})

test('Porches and rooms outside the mapped outlines stop a walker', () => {
  const built: [Villa, string, Vec2][] = [
    ['corner', 'garden room of 38', [-0.8, 8]],
    ['allendale', 'porch of 36', [5.5, 1.5]],
    ['georges', 'porch of 56', [5.9, 1.7]],
    ['briarcroft', 'bay of 89', [3.05, 0.4]],
  ]
  for (const [villa, where, p] of built) assert.ok(!streetClear(...onMap(villa)(...p), 0.1), where)
  // Both porches of 38 to 44 are open up to their doors.
  for (const u of [6.2, 16.7]) assert.ok(streetClear(...onMap('corner')(u, 1.4), 0.33), `door at ${u}`)
  // The gate of 89 stands open inside its hedge.
  const gate = defrevilleSolids.find((s) => s.id.includes('briarcroft-gate'))!
  assert.ok(!streetClear(...gate.centre, 0.1))
  assert.ok(streetClear(934.6, -847.2, 0.33))
})
