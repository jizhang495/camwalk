import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import {
  destinations,
  distance,
  resolveWaypoint,
  walkingOptions,
  walkingRoute,
} from '../../client/src/geo/walkingRoute'
import { assertGuidedWalk, land, openCity } from './walkWorld'

openCity()

const { parade } = destinations

test('The four college gates offer a round trip without a shortcut into the courts', () => {
  for (const queries of [
    ['Trinity Chapel', 'Nevile’s Court'],
    ['Sherlock Library', 'St Catharine’s Main Court', 'Catz Chapel'],
    ['Christ’s Chapel'],
    ['Corpus Christi Chapel', 'Marlowe plaque'],
  ]) {
    const { gate } = walkingOptions(parade, resolveWaypoint(queries[0])!)
    assert.ok(gate, queries[0])
    assertGuidedWalk(parade, gate.pos, 4, gate.name)
    assertGuidedWalk(gate.pos, parade, 4, 'Returning from ' + gate.name)
    for (const query of queries) {
      const view = resolveWaypoint(query)!
      assert.deepEqual(walkingRoute(gate.pos, view.pos), [], query)
      assert.deepEqual(walkingRoute(view.pos, gate.pos), [], query)
      assert.deepEqual(walkingRoute(view.pos, parade), [], query)
    }
  }
})

test('St Paul’s Walk arrives on the Hills Road footway before the residential gate', () => {
  const [hills, gate] = region.roads.find((way) => way.id === 'w4235425')!.points
  const stop = resolveWaypoint("St Paul's Walk")!.pos
  assert.ok(distance(hills, stop) + distance(stop, gate) < distance(hills, gate) + 0.01)
  assert.ok(distance(stop, gate) > 1.5)
  assert.equal(land(stop).snapped, false)
  for (const [from, to] of [
    [parade, stop],
    [stop, parade],
  ]) {
    const route = walkingRoute(from, to)
    assert.ok(route.length && distance(route.at(-1)!, to) < 1.5)
  }
  assertGuidedWalk(hills, stop, 4, 'St Paul’s Walk')
  assertGuidedWalk(stop, hills, 4, 'Returning to Hills Road')
})
