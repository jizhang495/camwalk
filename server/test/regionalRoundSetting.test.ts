import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { bollards, hoops, lamps, longWall, northWall } from '../../client/src/three/regional/bridgeJunctionPlan'
import { cars as forecourt } from '../../client/src/three/regional/places/plans/johnsForecourt'
import { cars, fountain, walk, wallLine } from '../../client/src/three/regional/places/plans/unionGarden'
import { length, streetClear } from '../../client/src/three/streetPlan'

// The ground round the Round Church: Bridge Street, the gate of St John's and the Union garden.
const road = (id: string) => region.roads.find((r) => r.id === id)!.points

test('Bridge Street and the garden path of the Union stay open along the mapped lines', () => {
  for (const id of ['w148815860', 'w169507718', 'w3993020', 'w1087907234', 'w1087907229'])
    road(id)
      .slice(1)
      .forEach((b, i) => {
        const a = road(id)[i],
          n = Math.ceil(length(a, b) / 0.5)
        for (let j = 1; j < n; j++) {
          const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
          assert.ok(streetClear(...p, 0.36), id + ' ' + p.map((v) => v.toFixed(2)))
        }
      })
})

test('Walls, posts, hoops and cars stand where they are drawn', () => {
  const middle = (line: Vec2[]) =>
    line.slice(1).map((b, i): Vec2 => [(b[0] + line[i][0]) / 2, (b[1] + line[i][1]) / 2])
  for (const p of [
    ...[northWall, longWall, wallLine].flatMap(middle),
    ...bollards,
    ...lamps.map(({ at }) => at),
    ...hoops.map(({ at }) => at),
    ...[...cars, ...forecourt].map(({ at }) => at),
    fountain,
  ])
    assert.equal(streetClear(...p), false, p.map((v) => v.toFixed(2)).join())
})

test('Walks reach the college gate, the shops and the end of the Union path from both streets', () => {
  const door = walk(15, 0)
  for (const [from, to] of [
    [
      [36, -545],
      [53, -481.5],
    ],
    [[69.8, -490.9], door],
    [door, [69.8, -490.9]],
    [
      [84, -510],
      [41, -521],
    ],
  ] as [Vec2, Vec2][]) {
    const last = walkingRoute(from, to).at(-1)
    assert.ok(last && length(last, to) < 1.5, from + ' to ' + to)
  }
})
