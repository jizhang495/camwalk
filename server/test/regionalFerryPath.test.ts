import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { gardens } from '../../client/src/three/regional/places/plans/ferryPath'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { studies } from '../../client/src/three/regional/streetStudies'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const ways = new Map(region.roads.map((f) => [f.id, f]))
const free = (x: number, z: number, r: number) => streetClear(x, z, r, false, walkHeight(x, z))
const names = (way: string) =>
  studies
    .get(way)!
    .homes!.flatMap((row) => row.homes.map((home) => (typeof home === 'string' ? home : home[0])))

test('Ferry Path and the Trafalgar streets have all of their homes', () => {
  const count = (way: string) => names(way).reduce((sum, id) => sum + homePlans.get(id)!.length, 0)
  // 26 houses on the path, and the units of the 14 sheds along the lane.
  const lane = names('w3994640').filter((id) => id.startsWith('w166374'))
  assert.equal(names('w3994640').length - lane.length, 26)
  assert.equal(lane.length, 14)
  assert.equal(count('w3994635'), 22)
  assert.equal(count('w3994636'), 16)
})

test('The path, the lane and the passages stay open from end to end', () => {
  for (const id of ['w3994640', 'w587485537', 'w54511889', 'w45827329', 'w3994635', 'w45076451', 'w3994636']) {
    const { points } = ways.get(id)!
    let along = 0
    for (let i = 0; i < points.length - 1; i++) {
      const { d, point } = roadSection(ways.get(id)!, i)
      along += d
      for (let s = 0.5; s < d; s++) {
        const spots = Array.from({ length: 21 }, (_, n) => point(s / d, n * 0.12 - 1.2, 0))
        assert.ok(
          spots.some(([x, , z]) => free(x, z, 0.46)),
          `${id} at ${spots[10].map((v) => v.toFixed(1)).join()}`
        )
      }
    }
    const route = walkingRoute(points[0], points.at(-1)!)
    const long = route.slice(1).reduce((sum, b, i) => sum + distance(route[i], b), 0)
    assert.ok(route.length && long < along * 1.2 + 4, id + ' has a detour of ' + (long - along).toFixed())
  }
  // Through the house at 14 to the gardens.
  assert.ok(walkingRoute([714.9, -1088.2], [703.5, -1088.2]).length)
})

test('Routes leave a front garden by its gate and not through the fence', () => {
  const garden: Vec2 = [712.3, -1052.3]
  for (const end of [-1032, -1072]) {
    const path: Vec2 = [716.5, end]
    for (const [a, b] of [
      [garden, path],
      [path, garden],
    ]) {
      const route = walkingRoute(a, b)
      assert.ok(route.length > 1, 'No route between ' + a + ' and ' + b)
      route.slice(1).forEach((p, i) => assert.ok(!crossesWall(route[i], p), 'Through the fence at ' + p))
    }
  }
})

test('A gate and a clear path lead to the foot of every flight of steps', () => {
  for (const [id, { foot }] of Object.entries(gardens)) {
    assert.equal(homePlans.get(id)![0].options.garden, 'none', id + ' has its garden twice')
    for (let x = foot[0]; x < 715.4; x += 0.2) assert.ok(free(x, foot[1], 0.35), id + ' at ' + x.toFixed(1))
    assert.ok(!free(foot[0] - 0.5, foot[1], 0.35), id + ' has no steps there')
  }
})

test('People can walk along both pavements before the terraces', () => {
  const lines: [Vec2, Vec2][] = [
    [
      [648.1, -1171],
      [648.1, -1056],
    ],
    [
      [643.05, -1135],
      [643.05, -1110],
    ],
    [
      [640, -1101.6],
      [572, -1094.3],
    ],
    [
      [617, -1104.4],
      [597, -1102.1],
    ],
  ]
  for (const [a, b] of lines) {
    const n = Math.round(distance(a, b) * 2)
    for (let i = 0; i <= n; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / n,
        z = a[1] + ((b[1] - a[1]) * i) / n
      assert.ok(free(x, z, 0.3), [x.toFixed(1), z.toFixed(1)].join())
    }
  }
})
