import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, snapDestination, walkingRoute } from '../../client/src/geo/walkingRoute'
import { radius } from '../../client/src/three/motor'
import { followRoute, safeLanding } from '../../client/src/three/navigation'
import { occupies, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'
import { capsule, land, motor, openCity, player, world } from './walkWorld'

openCity()
const way = (id: string) => region.roads.find((f) => f.id === id)!.points

function closed(from: Vec2, pin: Vec2) {
  assert.ok(streetClear(...from))
  assert.ok(!streetClear(...pin, 0))
  assert.equal(snapDestination(pin), undefined)
  assert.equal(safeLanding(world, R, player, pin), undefined)
  assert.deepEqual(walkingRoute(from, pin, walkHeight(...from)), [])
  assert.deepEqual(walkingRoute(pin, from), [])
}

test('Ryle Yard parking pins cannot reuse a walk to the public hotel garden', () => {
  const [door, turn, end] = way('w1064072660')
  const yard: Vec2 = [-2082.2986, -1689.3465]
  const garden: Vec2 = [-2068.8, -1696.8]
  const walk = walkingRoute(yard, garden, walkHeight(...yard))
  assert.ok(walk.length && distance(walk.at(-1)!, garden) < 1)
  closed(yard, end)
  closed(garden, end)
  closed(yard, turn)
  closed(yard, [end[0] - 0.8, end[1]])
  assert.deepEqual(walkingRoute(yard, end, walkHeight(...yard), walkHeight(...end)), [])

  const approach = snapDestination(door)
  assert.ok(approach && approach[0] < door[0] && distance(approach, door) < 2.5)
  assert.ok(walkingRoute(yard, door).length)
  // A normal building pin in the same wing can still use the street.
  assert.ok(walkingRoute(yard, [-2084, -1703]).length)
})

test('A nearby landing across the side wall cannot bypass the Ryle Yard shutter', () => {
  const [door, turn] = way('w1064072660')
  // The wall falls inside the 2.4 m landing search for this side of the drive.
  const inside: Vec2 = [turn[0], turn[1] + 1.5]
  const outside: Vec2 = [turn[0], turn[1] + 3.5]
  assert.ok(distance(inside, outside) < 2.4 && streetClear(...outside))
  assert.equal(safeLanding(world, R, player, inside), undefined)
  assert.ok(safeLanding(world, R, player, outside))
  const stop = safeLanding(world, R, player, door)
  assert.ok(stop && stop.x < door[0] && distance([stop.x, stop.z], door) < 1)
})

test('The Ryle Yard and Ridgeway approaches to Block 8A remain clear', () => {
  const [yard, street] = way('w1153597160')
  const d = distance(yard, street)
  for (const [a, b] of [
    [yard, street],
    [street, yard],
  ]) {
    const outside: Vec2 = [a[0] + (2 * (a[0] - b[0])) / d, a[1] + (2 * (a[1] - b[1])) / d]
    const stop = safeLanding(world, R, player, outside)
    assert.ok(stop && distance([stop.x, stop.z], outside) < 0.5)
  }
  // The mapped link alone does not establish public access past the lobby.
  assert.ok(!streetClear((yard[0] + street[0]) / 2, (yard[1] + street[1]) / 2, radius))
})

test('The private IfM stairs keep their street landing', () => {
  const [inside, door] = way('w164365666')
  const street: Vec2 = [-2058, -639.1]
  closed(street, inside)
  const walk = walkingRoute(street, door)
  assert.ok(walk.length && distance(walk.at(-1)!, door) < 2)
})

test('A walker must fit between the walls of a mapped courtyard', () => {
  // Each centre lies 16 cm inside a court. The last ring uses the long-outline index.
  const courts: [string, Vec2][] = [
    ['r2192008', [-2060.07, -626.29]], // Institute for Manufacturing
    ['r2192010', [-2547.35, -1010.1]], // British Antarctic Survey
    ['r2201037', [1229.11, 1730.2]], // Hills Road Sixth Form College
    ['r5507184', [-1960.54, -1770.27]], // University Primary School
  ]
  for (const [id, point] of courts) {
    const site = region.buildings.find((f) => f.id === id)!
    assert.ok(!occupies(...point, site) && !occupies(...point, site, 0.1), id)
    assert.ok(occupies(...point, site, radius) && !streetClear(...point, radius), id)
    const water = { ...site, id: 'pond', tags: { natural: 'water' } }
    assert.ok(!occupies(...point, water, radius), id)
  }
})

test('Walks within the IfM and Rubicon courts reach the safe side of the wall', () => {
  const [inside, stairs] = way('w164365664')
  const approaches: [string, Vec2, Vec2][] = [
    ['IfM steps', inside, stairs],
    ['Rubicon foyer', [-2253.35, -1457.6], way('w1218117003')[1]],
  ]
  for (const [name, court, pin] of approaches) {
    // The mapped threshold is in the wall. Follow the route requested for
    // that pin and check the capsule against the actual stopping point.
    const { p } = land(court)
    const guide = followRoute(p, pin)
    const stop = snapDestination(pin)
    assert.ok(stop && streetClear(...stop, radius) && distance(stop, pin) < 1.5, name)
    assert.deepEqual([...guide.waypoints()].at(-1), stop, name)
    let move = guide.step(p, 4, world.timestep)
    for (let i = 0; typeof move !== 'string' && i < 5 / world.timestep; i++) {
      motor.move(player, capsule, p, move.x, move.z, false)
      world.step()
      move = guide.step(p, 4, world.timestep)
    }
    assert.equal(move, 'arrived', name)
    assert.ok(distance([p.x, p.z], stop) < 0.15, name)
  }
})

test('Reception and foyer pins keep both thresholds without admitting an interior walk', () => {
  // Halfway between the two walls. The IfM way continues into the yard.
  const interiors: [string, Vec2, Vec2][] = [
    ['w164365675', [-2058, -639.1], [-2062.06, -632.16]],
    ['w1218117003', [-2236.6, -1473.9], [-2241.7, -1466.05]],
  ]
  for (const [id, street, pin] of interiors) {
    const points = way(id)
    closed(street, pin)
    for (const door of [points[0], points.at(-1)!]) {
      const stop = snapDestination(door)
      assert.ok(stop && distance(stop, door) < 2, id)
      const landing = safeLanding(world, R, player, door)
      assert.ok(landing && distance([landing.x, landing.z], door) < 2, id)
    }
    assert.deepEqual(walkingRoute(points[0], points.at(-1)!), [])
  }
})
