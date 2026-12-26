import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import { streetClear } from '../../client/src/three/streetPlan'
import {
  conifer,
  fronts,
  houseAt,
  pavement,
  parkTerraceEdges,
  shrubs,
  stretches,
  wallLine,
  wallPoints,
} from '../../client/src/three/regional/parkTerracePlan'

const ids = [
  'w100414435',
  'w100414450',
  'w100414448',
  'w100414447',
  'w100414446',
  'w100414444',
  'w100414443',
  'w100414442',
  'w100414441',
  'w100414439',
  'w100414451',
  'w100414454',
]
const gap = ([x, z]: Vec2, [u, v]: Vec2) => Math.hypot(u - x, v - z)
/** Distance from a point to a segment. */
function away(p: Vec2, a: Vec2, b: Vec2) {
  const l = gap(a, b) ** 2,
    t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l))
  return gap(p, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
}
const room = (p: Vec2) =>
  Math.min(
    ...parkTerraceEdges.flatMap(({ points }) =>
      points.map((a, i) => away(p, a, points[(i + 1) % points.length]))
    )
  )
/** Least room along a straight line. */
function along(a: Vec2, b: Vec2) {
  const n = Math.ceil(gap(a, b) / 0.1)
  return Math.min(
    ...Array.from({ length: n + 1 }, (_, i) =>
      room([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n])
    )
  )
}

test('the gardens of Park Street open in front of every door', () => {
  fronts.forEach(({ no, door }, i) => {
    const plan = homePlans.get(ids[i])?.at(0)
    assert.ok(plan, 'no home ' + no)
    const { at } = houseAt(no)
    // The planner and the kit have to agree where the door is.
    assert.ok(gap(toWorld(plan.frame, [plan.door, 0]), at(door, 0)) < 0.12, 'door of ' + no)
    const least = along(at(door, 1.6), at(door, 11))
    assert.ok(least > 0.4, `${no} has ${least.toFixed(2)} m beside its path`)
  })
  const way = region.roads.find((f) => f.id === 'w1383797169')!
  assert.ok(along(way.points[0], way.points[1]) > 0.6, 'the private footway is blocked')
})

test('walkers go round everything that stands in the gardens', () => {
  for (const s of stretches)
    for (const p of wallPoints(s)) assert.ok(!streetClear(...p, 0.33), 'the wall is open at ' + p)
  for (const [no, u, v] of shrubs) assert.ok(!streetClear(...houseAt(no).at(u, v), 0.33), 'shrub at ' + no)
  assert.ok(!streetClear(...conifer.at, 0.33))
  for (const { no, door } of fronts) {
    const { at } = houseAt(no)
    for (let v = 1.9; v < 10.5; v += 0.3)
      assert.ok(streetClear(...at(door, v), 0.33), `the path of ${no} is shut ${v.toFixed(1)} m out`)
  }
})

test('the garden wall of Park Street stands clear of the pavement and the trees', () => {
  assert.ok(stretches.every((s) => s.to - s.from > 0.35))
  for (const edge of parkTerraceEdges)
    for (const p of edge.points)
      for (let i = 1; i < pavement.length; i++)
        assert.ok(away(p, pavement[i - 1], pavement[i]) > 0.3, edge.id + ' is on the pavement')
  const near = region.trees.filter((t) => wallLine.some((p, i) => i && away(t, wallLine[i - 1], p) < 4))
  assert.ok(near.length >= 3)
  for (const t of near) assert.ok(room(t) > 0.3, 'a tree at ' + t + ' stands in the wall')
  assert.ok(wallLine.every((p, i) => !i || away(conifer.at, wallLine[i - 1], p) > 0.6))
})
