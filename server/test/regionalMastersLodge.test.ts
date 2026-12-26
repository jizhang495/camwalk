import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { leaves, piers, runs } from '../../client/src/three/regional/mastersLodgePlan'
import { streetClear } from '../../client/src/three/streetPlan'

const middle = ([a, b]: Vec2[]): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

test('the wall, piers and gate leaves of the Lodge stop a walker', () => {
  for (const run of runs) assert.equal(streetClear(...middle(run), 0.33), false)
  for (const pier of piers) assert.equal(streetClear(...pier, 0.33), false)
  for (const leaf of leaves) assert.equal(streetClear(...middle(leaf), 0.33), false)
})

test('the drive leads through the open gates into the court', () => {
  const [x, z] = middle(piers)
  for (const [u, v] of [
    [2.5, 0.5],
    [0, 0],
    [-1, -0.2],
    [-2.6, -0.5],
  ])
    assert.ok(streetClear(x + u, z + v, 0.33), `blocked ${u} m from the gate`)
})

test('the small way beside 37 Bridge Street is open', () => {
  const [a, b] = [runs[1][runs[1].length - 1], runs[2][0]]
  assert.ok(streetClear(...middle([a, b]), 0.33))
})
