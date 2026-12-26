import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import {
  ashbury,
  coleridgeVillaSolids,
  corner,
  frameOf,
  lavatories,
  lichfield,
  modern,
  sweptHouse,
  terrace,
  twins,
} from '../../client/src/three/regional/coleridgeVillasPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const shut = (name: string, ...points: Vec2[]) =>
  points.forEach((p, i) => assert.ok(!streetClear(...p, 0.33), `${name} ${i} lets a walker through`))
const free = (name: string, ...points: Vec2[]) =>
  points.forEach((p, i) => assert.ok(streetClear(...p, 0.33), `${name} ${i} is closed`))

test('Walls that stand outside the mapped outlines stop a walker', () => {
  assert.ok(coleridgeVillaSolids.length > 30)
  const long = frameOf(terrace)!,
    { gables, half, forward, line, store, back } = terrace
  shut(
    'terrace',
    ...gables.map((u) => long(u, -forward + 0.1)),
    ...terrace.bays.map((x) => long(terrace.wide / 2 + x, -0.3)),
    long(gables[1] + half + 1, 2),
    long(store.to - 0.3, 2),
    long((back.u[0] + back.u[1]) / 2, back.to - 0.3),
    ...terrace.walls.map(([a, b]) => long((a + b) / 2, line)),
    ...terrace.hedges.map(([a, b]) => long((a + b) / 2, line + 0.6))
  )
  for (const house of Object.values(twins)) {
    const at = frameOf(house)!
    shut(house.id, at(house.bay.x, -0.3), at(house.from + 0.2, 12.6), at(house.to - 0.2, 12.6))
    if (house.side) shut(house.id, at(house.to + house.side.out - 0.1, 7))
  }
  const at = frameOf(corner)!
  shut('113', at(1, -0.7), at(corner.wide + 0.3, corner.stack.v), at(10.8, 5), corner.beech.at)
  for (const run of [corner.low, corner.tall])
    for (let i = 1; i < run.length; i++)
      shut('boards of 113', [(run[i - 1][0] + run[i][0]) / 2, (run[i - 1][1] + run[i][1]) / 2])
  const swept = frameOf(sweptHouse)!,
    lich = frameOf(lichfield)!
  shut('169', swept(1.7, 0.2), swept(5, 1.6), swept(8.3, sweptHouse.wall.line))
  shut('187', lich(1.2, -0.6), lich(6.8, -3), lich(-4, lichfield.fence.line), lich(11, lichfield.fence.line))
  const north = frameOf({ id: modern.north, edge: modern.edge })!,
    south = frameOf({ id: modern.south, edge: modern.edge })!,
    { fence, carport } = modern
  shut(
    '203',
    north(-0.4, 4),
    north(4, fence.line),
    north(6, fence.line),
    north(2.8, -1.6),
    north(6, 2.7),
    north(carport.store + 0.4, 0),
    north(modern.bins.u[1], modern.bins.v)
  )
  shut(
    '205',
    south(4, fence.line),
    south(modern.wideSouth, -1.5),
    south(4, 2.7),
    south(modern.gate[1], fence.line + 0.6)
  )
  const last = frameOf({ id: modern.last, edge: modern.edge })!
  shut('third house', last(4, fence.line), last(modern.wideSouth, -1.5), last(4, 2.7))
  const mews = frameOf(ashbury)!
  shut('Ashbury Terrace', mews(18, -3.8), mews(2.3, 0.2), mews(-10, 4.4), mews(6, 1.5))
})

test('Ways to the doors stay open', () => {
  const long = frameOf(terrace)!,
    mid = terrace.wide / 2
  free(
    'terrace',
    long(3.68, terrace.line),
    long(13.87, terrace.line),
    long(mid - 4.9, -0.6),
    long(mid + 4.9, -0.6),
    long(terrace.gables[1] + 1.72, -1.7),
    long(terrace.gables[0] - 1.72, -1.7)
  )
  free('113', frameOf(corner)!(4.2, -1.5))
  free('169', frameOf(sweptHouse)!(5.05, 0.8), frameOf(sweptHouse)!(5.05, -11.5))
  free('lavatories', frameOf(lavatories)!(-0.5, 3.8), frameOf(lavatories)!(8.3, -0.5))
  const north = frameOf({ id: modern.north, edge: modern.edge })!,
    south = frameOf({ id: modern.south, edge: modern.edge })!,
    [a, b] = modern.gate,
    { carport } = modern
  // The gate stands on the boundary, so its middle lies between both frames.
  const [[x, z], [X, Z]] = [north(a, modern.fence.line), south(b, modern.fence.line)]
  free('shared gate', [(x + X) / 2, (z + Z) / 2], north(6, 1.5), south(1, 1.5), north(0.45, -0.5))
  const last = frameOf({ id: modern.last, edge: modern.edge })!
  free('third house', last(modern.lastGate / 2, modern.fence.line), last(1, 1.5))
  free('open garage', north(carport.u[1] - 1, 0.1), north(carport.u[1] + 0.6, 0.1))
})
