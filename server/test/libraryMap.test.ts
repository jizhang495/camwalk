import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { arcadeLevel, droppedPin, floorSymbols, routeRuns, viewFloor } from '../../client/src/geo/arcadeMap'
import { arcadeFloorHeight, arcadeFloors, floorForHeight } from '../../client/src/geo/arcadeStops'
import { resolveWaypoint, searchWaypoints } from '../../client/src/geo/walkingRoute'
import { arcadeFloor, hallPoint } from '../../client/src/three/arcadePlan'
import { costaHatch } from '../../client/src/three/grandArcade/courtFixtures'
import {
  libraryBase,
  libraryEscalators,
  libraryLevels,
  libraryLift,
} from '../../client/src/three/grandArcade/libraryPlan'
import { liftDepth, liftPoint } from '../../client/src/three/grandArcade/liftPlan'
import { nearbyStreet } from '../../client/src/three/streetPlan'

const library = 'Cambridge Central Library'

test('The library entrance, reading rooms and Costa hatch keep distinct search results', () => {
  for (const query of [library, 'Central Library', 'Lion Yard Library', '7 Lion Yard']) {
    assert.deepEqual(resolveWaypoint(query), {
      name: library,
      pos: hallPoint(75.9, 104.4),
      y: arcadeFloors[2].y,
    })
  }
  assert.equal(resolveWaypoint('University Library')?.name, 'Cambridge University Library')
  assert.equal(resolveWaypoint('Lion Yard first floor')?.name, 'Library bridge · Lion Yard')
  for (const [query, level] of [
    ['Library level 1', 1],
    ['Children’s Library', 1],
    ['Library fiction', 1],
    ['Library level 2', 2],
    ['Library computers', 2],
    ['Quiet study', 2],
    ['Library level 3', 3],
    ['Cambridgeshire Collection', 3],
    ['EverySpace', 3],
  ] as const) {
    const pin = resolveWaypoint(query)
    assert.ok(pin && pin.name.startsWith(library + ' · '), query)
    assert.equal(pin.y, arcadeFloor + libraryBase(level), query)
    assert.deepEqual(searchWaypoints(query)[0], pin, query)
  }
  assert.equal(resolveWaypoint('Costa')?.name, 'Costa Coffee · Market Hill')
  assert.equal(resolveWaypoint('14 Market Hill')?.name, 'Costa Coffee · Market Hill')
  assert.deepEqual(resolveWaypoint('Costa Grand Arcade'), {
    name: 'Costa Coffee · Grand Arcade',
    pos: hallPoint(...costaHatch),
    y: arcadeFloor,
  })
})

test('A single map point serves Lion Yard and all three library floors', () => {
  const pos = hallPoint(94.5, 117.3)
  const [x, z] = pos
  const view = { x, z, scale: 9, width: 300, height: 240 }
  const ground = droppedPin(pos, 0)
  assert.ok(ground?.y !== undefined)
  assert.equal(nearbyStreet({ x, z, y: ground.y }), 'Lion Yard')
  for (const level of libraryLevels) {
    const y = arcadeFloor + libraryBase(level)
    assert.equal(arcadeFloorHeight(level, pos), y)
    assert.equal(floorForHeight(y, pos).level, level)
    assert.equal(arcadeLevel({ x, z, y }), level)
    assert.equal(nearbyStreet({ x, z, y }), library)
    assert.equal(droppedPin(pos, level)?.y, y)
    assert.equal(viewFloor(view, level), view)
  }
  assert.equal(droppedPin(hallPoint(138, 117.3), 3), undefined, 'The top floor stops before the low roof')
  const third = arcadeFloor + libraryBase(3)
  const path: Vec2[] = [hallPoint(-30, 28), hallPoint(-30, 29), pos, hallPoint(95.5, 117.3)]
  // These feet are nearest the second floor in John Lewis, but the third in the library.
  assert.deepEqual(
    routeRuns(
      path,
      path.map(() => third),
      2
    ),
    [path.slice(0, 2)]
  )
  assert.deepEqual(
    routeRuns(
      path,
      path.map(() => third),
      3
    ),
    [path.slice(2)]
  )
})

test('The library car and escalators use levels 1–3, leaving the ground below independent', () => {
  const car = hallPoint(...liftPoint(libraryLift, 0, -liftDepth / 2))
  const belt = hallPoint(libraryEscalators[0].x, libraryEscalators[0].s)
  for (const { level } of arcadeFloors) {
    const symbols = floorSymbols[level + 1]
    for (const [x, z] of [car, belt])
      assert.equal(
        symbols.some(([u, v]) => x === u && z === v),
        level > 0
      )
  }
  assert.ok(droppedPin(car, 0))
  const between = arcadeFloor + libraryBase(2) + 1.9
  assert.equal(arcadeLevel({ x: car[0], z: car[1], y: between }), 3)
  for (const level of libraryLevels) {
    const y = arcadeFloor + libraryBase(level)
    assert.equal(droppedPin(car, level), undefined)
    assert.equal(arcadeLevel({ x: car[0], z: car[1], y }), level)
    assert.equal(nearbyStreet({ x: car[0], z: car[1], y }), library)
  }
})
