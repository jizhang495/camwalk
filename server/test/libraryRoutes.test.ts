import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { arcadeStops } from '../../client/src/geo/arcadeStops'
import { arcadeFloor, hallLocal, hallPoint } from '../../client/src/three/arcadePlan'
import { arcadeHeight } from '../../client/src/three/grandArcade/collision'
import { costaAisle, costaHatch } from '../../client/src/three/grandArcade/courtFixtures'
import { escalatorLocal, escalatorPoint } from '../../client/src/three/grandArcade/escalators'
import {
  inLibrary,
  libraryDoor,
  libraryEscalators,
  libraryHeights,
  libraryLift,
  libraryStair,
} from '../../client/src/three/grandArcade/libraryPlan'
import { arcadePath, arcadeRoute, type ArcadePoint } from '../../client/src/three/grandArcade/routes'
import { radius } from '../../client/src/three/motor'
import { streetClear } from '../../client/src/three/streetPlan'

const at = (level: number, point: Vec2) => ({ pos: hallPoint(...point), level })

// Exercise the map's floor selection without passing a precomputed height.
// Check the entire line between bends, including the handrails on each flight.
function walk(from: ArcadePoint, to: ArcadePoint) {
  const route = arcadePath(from, to)
  const label = [from, to].map((p) => [p.level, ...hallLocal(...p.pos)]).join(' to ')
  assert.ok(route.length > 1, label)
  assert.equal(route[0].level, from.level, label)
  assert.equal(route.at(-1)?.level, to.level, label)
  for (let i = 1; i < route.length; i++) {
    const a = route[i - 1],
      b = route[i]
    const dx = b.pos[0] - a.pos[0],
      dz = b.pos[1] - a.pos[1]
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.12))
    for (let j = 0; j <= n; j++) {
      const t = j / n
      const x = a.pos[0] + t * dx,
        z = a.pos[1] + t * dz
      const y = a.y + t * (b.y - a.y)
      const floor = arcadeHeight(x, z, y)
      assert.ok(floor !== undefined && Math.abs(floor - y) < 0.3, label + ' missing floor')
      assert.ok(streetClear(x, z, radius, false, floor), label + ' blocked at ' + hallLocal(x, z))
    }
  }
  return route.map((p) => {
    const [x, s] = hallLocal(...p.pos)
    return { ...p, x, s, h: p.y - arcadeFloor }
  })
}

test('Both the ramp and the five steps meet the library doors on the lowered landing', () => {
  const foyer = at(1, [libraryDoor.x, 113])
  for (const x of [74.3, 75.95]) {
    const bridge = at(1, [x, 104.6])
    for (const [a, b] of [
      [bridge, foyer],
      [foyer, bridge],
    ]) {
      const route = walk(a, b)
      assert.ok(route.every((p) => p.level === 1))
      assert.ok(route.some((p) => Math.hypot(p.x - libraryDoor.x, p.s - libraryDoor.s) < 0.01))
      const bends = a === foyer ? route.reverse() : route
      const i = bends.findIndex((p) => p.s >= 107)
      const start = bends[i - 1],
        end = bends[i]
      const crossing = start.x + ((107 - start.s) * (end.x - start.x)) / (end.s - start.s)
      assert.equal(crossing < 75, x < 75, 'Wrong side of the handrail')
      const inside = bends.at(-1)!
      assert.equal(inside.room, 'library')
      assert.ok(Math.abs(inside.h - libraryHeights[0]) < 0.001)
    }
  }
  assert.equal(walk(at(1, [libraryDoor.x, 109.3]), at(1, [libraryDoor.x, 109.7])).length, 2)
})

test('All named sections connect to the Lion Yard bridge and return indoors', () => {
  const bridge = arcadeStops.find((p) => p.label === 'Library bridge')!
  const sections = arcadeStops.filter((p) => p.level > 0 && inLibrary(...hallLocal(...p.pos)))
  assert.ok(sections.length)
  for (const section of sections) {
    for (const [from, to] of [
      [bridge, section],
      [section, bridge],
    ]) {
      const route = arcadeRoute(() => assert.fail('Left the arcade'), from.pos, to.pos, from.y, to.y)
      assert.ok(route && route.path.length > 1, section.name)
      assert.equal(route.heights[0], from.y, section.name)
      assert.equal(route.heights.at(-1), to.y, section.name)
      assert.ok(
        route.heights.every((y) => y !== undefined && y >= arcadeFloor + libraryHeights[0]),
        section.name
      )
    }
  }
})

test('Single escalators only lead uphill and the return uses the public stairs', () => {
  for (const [i, flight] of libraryEscalators.entries()) {
    const foot = at(i + 1, escalatorPoint(flight, 0, -flight.depth / 2 - 0.8))
    const head = at(i + 2, escalatorPoint(flight, 0, flight.depth / 2 + 0.8))
    const up = walk(foot, head)
    assert.ok(up.some((p) => Math.abs(escalatorLocal(flight, p.x, p.s)[1]) < 0.01))
    assert.ok(up.every((p) => Math.abs(escalatorLocal(flight, p.x, p.s)[0]) < 0.01))
    const down = walk(head, foot)
    assert.ok(down.some((p) => p.s > libraryStair.near && p.x > libraryStair.right))
    for (const s of [120.05, 121.75]) {
      const bottom = at(i + 1, [libraryStair.left - 0.7, s])
      const top = at(i + 2, [libraryStair.right + 0.7, s])
      for (const [a, b] of [
        [bottom, top],
        [top, bottom],
      ]) {
        const path = walk(a, b)
        assert.ok(path.every((p) => Math.abs(p.s - s) < 0.01))
        const half = (libraryHeights[i] + libraryHeights[i + 1]) / 2
        assert.ok(path.some((p) => Math.abs(p.h - half) < 0.001))
      }
    }
  }
})

test('One map point connects all three library floors without leaving the building', () => {
  const low = at(1, [118, 117.3])
  const high = at(3, [118, 117.3])
  for (const [a, b] of [
    [low, high],
    [high, low],
  ]) {
    const path = walk(a, b)
    assert.ok(path.every((p) => p.room === 'library'))
    for (const h of libraryHeights) assert.ok(path.some((p) => Math.abs(p.h - h) < 0.001))
  }
  walk(at(1, [154.5, 117.3]), at(2, [154.5, 117.3]))
})

test('A pin beyond the shorter third floor or inside the shaft stays off the street grid', () => {
  const start = hallPoint(118, 117.3)
  const y = arcadeFloor + libraryHeights[2]
  for (const end of [hallPoint(138, 117.3), hallPoint(libraryLift.x, libraryLift.s + 0.8)]) {
    const plan = arcadeRoute(() => assert.fail('Unexpected street fallback'), start, end, y, y)
    assert.deepEqual(plan, { path: [], heights: [] })
  }
})

test('The route to Costa crosses between the tables and turns toward the hatch', () => {
  const court = at(0, costaAisle[0])
  const counter = at(0, costaHatch)
  for (const [a, b] of [
    [court, counter],
    [counter, court],
  ]) {
    const route = walk(a, b)
    const [x, s] = costaAisle[2]
    assert.ok(route.some((p) => Math.hypot(p.x - x, p.s - s) < 0.1))
  }
})
