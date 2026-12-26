import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { king, kerbs, manor, pavements } from '../../client/src/three/regional/kingStreetGround'
import { behind, offsetAt } from '../../client/src/three/regional/laidStreet'
import kingStreet, { cars, islands, lamps } from '../../client/src/three/regional/places/plans/kingStreet'
import miltonsWalk, { gate, nets, railing } from '../../client/src/three/regional/places/plans/miltonsWalk'
import { streetClear } from '../../client/src/three/streetPlan'

const middle = ([a, b]: Vec2[]): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
const inside = ([x, z]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [u, v], i) => {
    const [p, q] = ring[(i + 1) % ring.length]
    return v > z !== q > z && x < ((p - u) * (z - v)) / (q - v) + u ? !odd : odd
  }, false)

test('King Street keeps a lane between its kerbs and parked cars, and pavements up to the houses', () => {
  for (let s = 8; s < 232; s += 2) {
    const road = offsetAt(kerbs.south, s) - offsetAt(kerbs.north, s)
    assert.ok(road > 4.1 && road < 9.6, 'width at ' + s)
    assert.ok(streetClear(...king.at(s, -0.6)), 'blocked at ' + s)
  }
  // The slabs reach the walls: just inside each house stands on a pavement or in the house.
  const flags = pavements.map(({ kerb, back }) => [...kerb, ...back.slice().reverse()])
  for (const s of [30, 60, 84, 126, 174, 204])
    for (const line of [kerbs.north, kerbs.south]) {
      const p = behind(king, line, s, 0.8)
      assert.ok(
        flags.some((ring) => inside(p, ring)),
        'no pavement at ' + p
      )
    }
  for (const s of [12, 20, 30]) assert.ok(streetClear(...manor.at(s, 1)), 'Manor Street at ' + s)
})

test('Cars, stands and lamps leave the pavements of King Street open', () => {
  for (const { at } of cars) assert.ok(!streetClear(...at))
  for (const { hoops } of islands) for (const p of hoops) assert.ok(!streetClear(...p))
  for (const { at } of lamps) assert.ok(!streetClear(...at))
  // A person can pass behind every car. The narrowest pavement is in the west, where none stand.
  for (const s of [80, 110, 122, 140])
    assert.ok(streetClear(...behind(king, kerbs.south, s, 0.75)), 'behind ' + s)
  for (const s of [175, 185, 195]) assert.ok(streetClear(...behind(king, kerbs.south, s, 0.8)), 'behind ' + s)
})

test('The paths behind King Street stay open beside the wall, the railing and the courts', () => {
  const ways = ['w3986781', 'w585725773', 'w60494656', 'w104486300', 'w585725772', 'w104588382', 'w147488016']
  const [l, t, r, b] = miltonsWalk.bounds
  for (const id of ways) {
    const { points } = region.roads.find((f) => f.id === id)!
    points.slice(1).forEach((q, i) => {
      const p = points[i],
        n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.6)
      for (let j = 1; j < n; j++) {
        const at: Vec2 = [p[0] + ((q[0] - p[0]) * j) / n, p[1] + ((q[1] - p[1]) * j) / n]
        if (at[0] < l || at[0] > r || at[1] < t || at[1] > b) continue
        assert.ok(streetClear(...at), id + ' at ' + at.map((v) => v.toFixed(1)))
      }
    })
  }
  for (const line of railing) assert.ok(!streetClear(...middle(line)))
  for (const net of nets) assert.ok(!streetClear(...middle(net)))
  assert.ok(streetClear(...middle(gate)))
  assert.ok(kingStreet.unraised.every((id) => kingStreet.ways.includes(id)))
})
