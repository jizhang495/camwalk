import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { BufferGeometry } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import model from '../../client/src/three/blocks/w158913929'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit, rigid } from '../../client/src/three/kit'
import {
  datum,
  fisherCeilings,
  fisherId,
  lodge,
  lowerRing,
  passage,
  toMap,
} from '../../client/src/three/regional/fisherPlan'
import { overhead } from '../../client/src/three/regional/openings'
import { brook, crossings } from '../../client/src/three/regional/places/plans/fisherCourt'
import { occupies, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const site = region.buildings.find((b) => b.id === fisherId)!
const name = (p: Vec2) => p.map((n) => n.toFixed(1)).join()
const steps = (a: Vec2, b: Vec2) => {
  const n = Math.ceil(distance(a, b) / 0.15)
  return Array.from(
    { length: n + 1 },
    (_, i): Vec2 => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]
  )
}
const within = ([x, z]: Vec2, ring: Vec2[]) => {
  let odd = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) odd = !odd
  })
  return odd
}

test('A walker can cross the cloister, the entrance and the way below the link', () => {
  assert.equal(site.points.length, 40)
  const lines: [string, Vec2[]][] = [
    [
      'cloister',
      [
        [3.2, -3.6],
        [3.2, 27.9],
      ].map((p) => toMap(p as Vec2)),
    ],
    [
      'between the piers',
      [
        [-2, 7.9],
        [3.2, 7.9],
      ].map((p) => toMap(p as Vec2)),
    ],
    [
      'link',
      [
        [passage.east - 1.5, -7.35],
        [passage.west + 1.5, -7.35],
      ].map((p) => toMap(p as Vec2)),
    ],
    ['footbridge', [[-250, -568.6] as Vec2, [-243.7, -563.6] as Vec2]],
  ]
  for (const [what, [a, b]] of lines) {
    for (const p of steps(a, b)) assert.ok(streetClear(...p, 0.4), `${what} ${name(p)}`)
    const path = walkingRoute(a, b)
    const walk = path.slice(1).reduce((sum, q, i) => sum + distance(path[i], q), 0)
    assert.ok(walk < distance(a, b) + 3, `${what} ${walk.toFixed(1)}`)
  }
  // Rooms, the octagon at the entrance and the water stay shut.
  for (const p of [
    [12, 8],
    [28, 5],
    [34, -4],
    [-0.9, -2.8],
  ] as Vec2[])
    assert.ok(!streetClear(...toMap(p)), name(toMap(p)))
  for (const p of brook.slice(1, -1))
    if (crossings.every((c) => distance(p, c) > 3)) assert.ok(!streetClear(...p, 0), name(p))
  assert.ok(!occupies(...toMap([3, 10]), site) && occupies(...toMap([12, 8]), site))
  for (const c of fisherCeilings) {
    assert.ok(overhead.includes(c))
    for (const p of c.roof) assert.ok(c.low - walkHeight(...p) > 2.1, name(p))
  }
})

test('The Fisher Building is closed from above and keeps its triangle budget', () => {
  const k = new Kit()
  k.sign = () => undefined
  rigid(k, foundationLevel(site), () => model.mass!(k, site))
  const { faces, batches } = k as unknown as {
    faces: Map<string, { count: number; positions: Float64Array }>
    batches: Map<string, { geometry: BufferGeometry; instances: unknown[] }>
  }
  let total = 0
  const roof: number[][] = []
  for (const { count, positions: p } of faces.values()) {
    total += count
    for (let i = 0; i < count * 9; i += 9) {
      const t = Array.from(p.subarray(i, i + 9))
      assert.ok(t.every(Number.isFinite))
      assert.ok(Math.max(t[1], t[4], t[7]) < 18.6 - datum, 'above the lanterns')
      roof.push(t)
    }
  }
  for (const { geometry, instances } of batches.values())
    total += (instances.length * (geometry.index ?? geometry.attributes.position).count) / 3
  assert.ok(total > 8000 && total < 22_000, String(total))
  const top = ([x, z]: Vec2) =>
    roof.reduce((high, [a, h, b, c, i, d, e, j, f]) => {
      const area = (c - a) * (f - b) - (d - b) * (e - a)
      if (Math.abs(area) < 1e-9) return high
      const u = ((x - a) * (f - b) - (z - b) * (e - a)) / area,
        v = ((c - a) * (z - b) - (d - b) * (x - a)) / area
      return u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6 ? high : Math.max(high, h + u * (i - h) + v * (j - h))
    }, -Infinity)
  let tried = 0
  const open: string[] = []
  for (let u = -2.5; u < 40; u += 0.83)
    for (let v = -8.4; v < 28.5; v += 0.83) {
      const p: Vec2 = [u, v]
      const under = [lowerRing, lodge].some((ring) => within(p, ring)) || (u > 0 && u < 4.2 && v > 0)
      // The landings stand back from the walls beside them.
      if (!under || (u > 30.4 && u < 31.8 && v < -5.2)) continue
      tried++
      // The walls stand up to 10 cm inside the mapped line.
      const over = Math.max(...[-0.12, 0.12].map((d) => top(toMap([u + d, v - Math.abs(d)]))))
      if (over + datum < 9.2) open.push(name(p))
    }
  assert.deepEqual(open, [])
  assert.ok(tried > 900, String(tried))
})
