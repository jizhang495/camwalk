import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../../client/src/geo'
import { region } from '../../../client/src/geo/region'
import { foundationLevel } from '../../../client/src/three/foundations'
import { radius } from '../../../client/src/three/motor'
import { front, cars } from '../../../client/src/three/regional/places/plans/argyleCooperative'
import walk, { walkFronts } from '../../../client/src/three/regional/places/plans/cambridgePlace'
import { footWidth, roadSection } from '../../../client/src/three/regional/roadSection'
import { length, nearest, streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

const clear = ([x, z]: Vec2) => streetClear(x, z, radius, false, walkHeight(x, z))

test('The east footway beside Clifton Court stays clear across both tapers', () => {
  const road = region.roads.find((f) => f.id === 'w23911335')!
  const { point, d, half } = roadSection(road, 0)
  const middle = half + footWidth(road) / 2
  for (let s = 6; s <= 56; s += 0.25) {
    for (const offset of [-0.3, 0, 0.3]) {
      const [x, , z] = point(s / d, middle + offset, 0)
      assert.ok(clear([x, z]), 'w135859537 at ' + [x, z])
    }
  }
})

test('Argyle Street retains its parked cars and a clear path to all six front doors', () => {
  const [a, b] = region.buildings.find((f) => f.id === 'w133172076')!.points
  const unit = (length(a, b) - 12) / 4
  assert.equal(cars.length, 4)
  for (const [at] of cars) assert.ok(!clear(at), 'car at ' + at)
  for (let s = 13; s <= 28.75; s += 0.125) assert.ok(clear(front(s, 1.51)), 'porch at ' + s)
  // Aligned gates at the two low houses, then paths through and past the bays.
  for (const u of [2.65, 10.1, 18.1, 23.3, 28.75])
    for (let r = 1.51; r <= 4.7; r += 0.1) assert.ok(clear(front(u, r)), 'forecourt at ' + [u, r])
  for (const u of [2.65, 10.1, ...[0, 1, 2, 3].map((i) => 12 + (i + 0.76) * unit)])
    for (let r = 0.4; r <= 1.51; r += 0.1) assert.ok(clear(front(u, r)), 'door at ' + [u, r])
})

test("St Paul's Walk railings guard the lightwells with room for the raised doors", () => {
  const level = foundationLevel(region.buildings.find((f) => f.id === 'w134799582')!)
  const iron = walk.walls.filter(([id]) => id.startsWith('iron-'))
  assert.equal(walkFronts.flatMap((f) => f.doors).length, 9)
  for (const { at, doors, stairs, rails } of walkFronts) {
    for (const [i, u] of doors.entries()) {
      const p = at(u, 0.38)
      assert.ok(
        iron.every(([, [a, b], width]) => nearest(...p, a, b) > (radius + width / 2) ** 2),
        'railing at ' + p
      )
      for (const { from, to, top, height } of stairs[i]) {
        const base = walkHeight(...at(u, (from + to) / 2))
        assert.ok(Math.abs(base + height - level - top) < 0.02, 'step above or below the stone at ' + p)
      }
      assert.ok(clear(at(u, stairs[i].at(-1)!.to + 0.4)), 'foot of stair at ' + p)
    }
    for (const [a, b] of rails) {
      const p = at((a + b) / 2, 0.38)
      assert.ok(
        iron.some(([, [from, to]]) => nearest(...p, from, to) < 0.01),
        'unprotected grating at ' + p
      )
    }
  }
})
