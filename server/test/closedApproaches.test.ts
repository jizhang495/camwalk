import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, snapDestination, walkingRoute } from '../../client/src/geo/walkingRoute'
import { safeLanding } from '../../client/src/three/navigation'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'
import { openCity, player, world } from './walkWorld'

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

test('The private IfM stairs keep their street landing', () => {
  const [inside, door] = way('w164365666')
  const street: Vec2 = [-2058, -639.1]
  closed(street, inside)
  const walk = walkingRoute(street, door)
  assert.ok(walk.length && distance(walk.at(-1)!, door) < 2)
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
