import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { arcadeLevel, droppedPin, routeRuns, showsArcade, viewFloor } from '../../client/src/geo/arcadeMap'
import { arcadeDirectory, arcadeFloors, arcadeStops } from '../../client/src/geo/arcadeStops'
import { addressLabels, annotations, hitPlace, sites } from '../../client/src/geo/mapLabels'
import { resolveWaypoint, searchWaypoints } from '../../client/src/geo/walkingRoute'
import { hallPoint } from '../../client/src/three/arcadePlan'
import { jlLift } from '../../client/src/three/grandArcade/jlPlan'
import { liftDepth, liftPoint } from '../../client/src/three/grandArcade/liftPlan'

test('The indoor directory, dropped pins and player marker agree on the public floor', () => {
  for (const { name, pos, y, level, category, address } of arcadeStops) {
    const [x, z] = pos
    assert.deepEqual(resolveWaypoint(name), { name, pos, y })
    assert.equal(sites.find((p) => p.name === name)?.category, category, name)
    assert.equal(addressLabels[name], address)
    assert.equal(arcadeLevel({ x, z, y }), level, name)
    const pin = droppedPin(pos, level)
    assert.ok(pin?.y !== undefined && Math.abs(pin.y - y) < 0.01, name)
  }
  assert.equal(resolveWaypoint('John Lewis')?.y, undefined)
  assert.equal(searchWaypoints('Ori Cafe')[0].name, 'John Lewis · Ori Caffè')
  assert.equal(searchWaypoints('Sports Direct')[0].name, 'Sports Direct · Lion Yard')
  assert.equal(droppedPin(hallPoint(40, 93), 1), undefined, 'Open atrium above the shop walk')
  assert.deepEqual(droppedPin([0, 0], 1), { name: 'Dropped pin', pos: [0, 0] })
  const [x, z] = hallPoint(...liftPoint(jlLift, 0, -liftDepth / 2))
  for (const { level, y } of arcadeFloors) {
    assert.equal(arcadeLevel({ x, z, y }), level)
    assert.equal(droppedPin([x, z], level), undefined)
  }
})

test('Indoor captions and hits at the same X,Z select a single floor', (t) => {
  if (typeof Path2D === 'undefined') {
    Object.defineProperty(globalThis, 'Path2D', { value: class {}, configurable: true })
    t.after(() => {
      Reflect.deleteProperty(globalThis, 'Path2D')
    })
  }
  const noop = () => {}
  const pen = {
    measureText: (name: string) => ({ width: name.length * 7 }),
    save: noop,
    restore: noop,
    translate: noop,
    rotate: noop,
    fillText: noop,
    strokeText: noop,
    beginPath: noop,
    arc: noop,
    fill: noop,
    stroke: noop,
  } as unknown as CanvasRenderingContext2D
  const [x, z] = hallPoint(-30, 28)
  const view = { x, z, scale: 8, width: 880, height: 610 }
  assert.ok(showsArcade(view))
  assert.ok(!showsArcade({ ...view, scale: 1.4 }))
  assert.ok(!showsArcade({ ...view, x: 95, z: -146 }))
  for (const { level, y } of arcadeFloors) {
    const hits = annotations(pen, view, false, [], [], undefined, level)
    for (const { place } of hits) {
      const stop = arcadeDirectory.get(place.name)
      if (stop) assert.equal(stop.level, level)
    }
    assert.equal(hitPlace(hits, [440, 305])?.y, y)
    assert.equal(viewFloor(view, level), view)
  }
  assert.ok(!annotations(pen, view, false, [], []).some((hit) => arcadeDirectory.has(hit.place.name)))
})

test('A detour via an upper floor leaves two separate route strokes on the ground floor', () => {
  const ground = arcadeFloors[1].y,
    upper = arcadeFloors[2].y
  const path: Vec2[] = [
    [0, 0],
    [1, 0],
    [1, 0],
    [2, 0],
    [2, 0],
    [3, 0],
  ]
  const heights = [ground, ground, upper, upper, ground, ground]
  assert.deepEqual(routeRuns(path, heights, 0), [path.slice(0, 2), path.slice(4)])
  assert.deepEqual(routeRuns(path, heights, 1), [path.slice(2, 4)])
  assert.deepEqual(routeRuns(path, heights), [path])
})
