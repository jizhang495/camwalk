import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import { on, zebra } from '../../client/src/three/regional/places/plans/radegundRoad'
import {
  alley,
  at,
  frames,
  hedges,
  pickets,
  type Front,
} from '../../client/src/three/regional/places/plans/radegundFronts'
import { front, frame, middle, porch } from '../../client/src/three/regional/quranicCentrePlan'
import { streetClear } from '../../client/src/three/streetPlan'

const ids = Object.keys(frames) as Front[]
const long = (line: Vec2[]) => line.slice(1).reduce((sum, p, i) => sum + distance(line[i], p), 0)

test('The copied frames of the fronts agree with the homes', () => {
  for (const id of ids) {
    const [{ frame }] = homePlans.get(id)!
    for (const p of [
      [0, 0],
      [8, 0],
      [4, -14],
    ] as Vec2[])
      assert.ok(distance(at(id, ...p), toWorld(frame, p)) < 0.03, id)
  }
})

test('Hedges and open gates leave the path to every front door free', () => {
  for (const id of new Set([...hedges.map(([id]) => id), ...pickets.flatMap(({ homes }) => homes)])) {
    const [{ garden, frame }] = homePlans.get(id)!
    // Porches stand up to 5 m before the front of No. 5.
    const [from, to] = garden!.path!.map(([u, v]) => toWorld(frame, [u, Math.min(v, -5)]))
    const steps = Math.ceil(distance(from, to) / 0.25)
    for (let i = 0; i <= steps; i++) {
      const p: Vec2 = [from[0] + ((to[0] - from[0]) * i) / steps, from[1] + ((to[1] - from[1]) * i) / steps]
      assert.ok(streetClear(...p, 0.3), id + ' is blocked at ' + p)
    }
  }
})

test('The small gate leads to the porch of the hall and the zebra to both pavements', () => {
  const door = toWorld(frame, [middle, -porch.out - 0.8])
  const gate = (front.small[0] + front.small[1]) / 2
  for (let v = front.v - 1.5; v < front.v + 3; v += 0.25)
    assert.ok(streetClear(...toWorld(frame, [gate, v]), 0.3), 'gate at ' + v)
  const route = walkingRoute(toWorld(frame, [gate, front.v - 2]), door)
  assert.ok(route.length > 1 && long(route) < 20, 'hall ' + long(route))
  for (let r = -6.6; r <= 6.6; r += 0.3) assert.ok(streetClear(...on(zebra.s, r), 0.3), 'zebra at ' + r)
})

test('The fences leave the path to Gisborne Road open from end to end', () => {
  const middle = (i: 0 | 1): Vec2 => [
    (alley[0][i][0] + alley[1][i][0]) / 2,
    (alley[0][i][1] + alley[1][i][1]) / 2,
  ]
  const route = walkingRoute(middle(0), middle(1))
  assert.ok(route.length > 1 && long(route) < distance(middle(0), middle(1)) + 4, 'path ' + long(route))
  assert.ok(!streetClear(alley[0][0][0], alley[0][0][1], 0.1), 'the fence stops a walker')
})
