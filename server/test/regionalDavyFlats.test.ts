import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import house from '../../client/src/three/blocks/w1125251976'
import northWest from '../../client/src/three/blocks/w173049683'
import westSouth from '../../client/src/three/blocks/w173049688'
import middle from '../../client/src/three/blocks/w173049690'
import eastNorth from '../../client/src/three/blocks/w173049697'
import eastSouth from '../../client/src/three/blocks/w173049698'
import westNorth from '../../client/src/three/blocks/w173049699'
import northEast from '../../client/src/three/blocks/w173049702'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { cycleStore, davySolids, paths, toMap, units } from '../../client/src/three/regional/davyPlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import { gardenRow } from '../../client/src/three/regional/yardPlan'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

// Two models also draw the service road, the flowers and the trees of the green.
const models: [BuildingDetail, budget: number][] = [
  [northWest, 25000],
  [westSouth, 25000],
  [middle, 60000],
  [eastNorth, 25000],
  [eastSouth, 32000],
  [westNorth, 25000],
  [northEast, 25000],
  [house, 12000],
]
/** Triangles of a model in the real kit, which refuses points that are not numbers. */
function cost(model: BuildingDetail, scope: 'district' | 'building') {
  const k = new Kit(scope)
  let count = 0
  const { box, cyl, ball, rod, tri } = k
  k.box = (...p) => {
    assert.ok(p.slice(0, 6).every(Number.isFinite as (n: unknown) => boolean), String(p))
    assert.ok(Math.min(p[3], p[4], p[5]) > 0, String(p))
    count += 12
    box.apply(k, p)
  }
  k.cyl = (...p) => {
    count += 4 * (p[7] ?? 8)
    cyl.apply(k, p)
  }
  k.ball = (...p) => {
    count += 80
    ball.apply(k, p)
  }
  k.rod = (...p) => {
    count += 2 * (p[8] ?? 8)
    rod.apply(k, p)
  }
  k.tri = (...p) => {
    assert.ok([...p[0], ...p[1], ...p[2]].every(Number.isFinite), String(p))
    count++
    tri.apply(k, p)
  }
  const site = region.buildings.find((b) => b.id === model.id)!
  assert.equal(model.mass!(k, site), true)
  return count
}

test('The flats on Davy Road and the house behind them keep to their budgets', () => {
  for (const [m, budget] of models) {
    const count = cost(m, 'district'),
      alone = cost(m, 'building')
    if (process.env.SHOW) console.log(m.id, m.name, count, alone)
    assert.ok(count < budget && alone <= count, `${m.name}: ${count} triangles, ${alone} alone`)
  }
})

test('Every stair has a clear path from the service road, between its bins', () => {
  assert.equal(paths.length, units.length)
  for (const { id, side, stair, reach } of paths) {
    assert.ok(reach > 4 && reach < 25, `${id} ${reach}`)
    const at = (v: number) => toMap(side, stair, -v)
    for (let v = 0.5; v < reach; v += 0.2) assert.ok(streetClear(...at(v), 0.4), `${id} at ${v.toFixed(1)}`)
    assert.ok(!crossesWall(at(0.5), at(reach)), id)
    const walk = walkingRoute(at(reach), at(1))
    assert.ok(walk.length > 1, id)
  }
})

test('The cycle store of 30A Davy Road holds a walker at its walls and nowhere else', () => {
  const { from, to, deep } = cycleStore
  const at = frameOf(from, to),
    half = distance(from, to) / 2
  for (const s of [-1, 1])
    for (const v of [0.2, deep - 0.2]) {
      assert.ok(!streetClear(...at(s * (half - 0.2), v), 0.05), `Open wall at ${s}, ${v}`)
      assert.ok(streetClear(...at(s * (half + 0.45), v), 0.33), `Unseen wall at ${s}, ${v}`)
    }
})

test('The fence between two gardens runs on to the end of the longer one', () => {
  const row = (foot: number[], rears: number[]) =>
    gardenRow({ parties: [0, 6, 12, 18], rears, foot, seed: 1 }).edges!.map(({ line }) => [
      line[0][0],
      line[1][0],
    ])
  assert.deepEqual(row([-20, -27, -21], [-6, -9, -7]), [
    [-6, -20],
    [-6, -27],
    [-7, -27],
    [-7, -21],
  ])
  assert.deepEqual(row([20, 27, 21], [6, 9, 7]), [
    [6, 20],
    [6, 27],
    [7, 27],
    [7, 21],
  ])
  // With a figure for each party line the fence ends there.
  assert.deepEqual(
    row([20, 27, 21, 23], [6, 9, 7]).map(([, to]) => to),
    [20, 27, 21, 23]
  )
  // Between the last long garden of Davy Road and the short one beside the house 30A.
  assert.ok(!streetClear(1779.35, 1140.6))
})

test('Rails, bins, trees and walls leave the mapped ways open', () => {
  assert.equal(new Set(davySolids.map((s) => s.id)).size, davySolids.length)
  const near = region.roads.filter((r) =>
    r.points.some(([x, z]) => x > 1770 && x < 1950 && z > 1110 && z < 1220)
  )
  assert.ok(near.length > 2)
  for (const { id, points } of near)
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]]
      const n = Math.ceil(distance(a, b) / 0.4)
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        for (const s of davySolids) assert.ok(!inside(p, s.points), `${s.id} stands on ${id}`)
      }
    }
})
/** Whether p lies in a convex ring of either winding. */
function inside([x, z]: Vec2, ring: Vec2[]) {
  const turns = ring.map(([ax, az], i) => {
    const [bx, bz] = ring[(i + 1) % ring.length]
    return (bx - ax) * (z - az) - (bz - az) * (x - ax)
  })
  return turns.every((t) => t > -1e-6) || turns.every((t) => t < 1e-6)
}
