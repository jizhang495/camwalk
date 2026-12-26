import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import {
  bagnallRings,
  bagnallSolids,
  blocks,
  doors,
  front,
  nook,
  patios,
  piers,
  place,
  redWall,
  runs,
  wing,
} from '../../client/src/three/regional/bagnallPlan'
import { frameOf } from '../../client/src/three/regional/coleridgeVillasPlan'
import { denham, redmond } from '../../client/src/three/regional/denhamPlan'
import { east, millPairSolids, west } from '../../client/src/three/regional/millPairsPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const shut = (name: string, ...points: Vec2[]) =>
  points.forEach((p, i) => assert.ok(!streetClear(...p, 0.33), `${name} ${i} lets a walker through`))
const free = (name: string, ...points: Vec2[]) =>
  points.forEach((p, i) => assert.ok(streetClear(...p, 0.33), `${name} ${i} is closed`))

test('Ruth Bagnall Court is closed along its front but open at each shared door', () => {
  assert.equal(bagnallRings.length, 4)
  assert.ok(bagnallSolids.length > 20)
  shut(
    'front',
    ...runs.map(([a, b]) => place([(a + b) / 2, front.rail])),
    ...piers.map((u) => place([u, front.rail])),
    ...patios.map((run) => place([(run[1][0] + run[2][0]) / 2, run[1][1]])),
    place([(redWall.u[0] + redWall.u[1]) / 2, redWall.v]),
    ...Object.values(blocks).map(({ u, v }) => place([(u[0] + u[1]) / 2, v[0] + 0.6])),
    place([blocks.north.u[0] + 0.6, nook.v / 2]),
    place([0.4, wing.v[1] - 0.6])
  )
  doors.forEach((u, i) => {
    const wall = Object.values(blocks)[i].v[0]
    free('door ' + i, ...[front.rail - 0.8, front.rail, front.rail + 0.7, wall - 0.5].map((v) => place([u, v])))
  })
})

test('The low rooms, the bay and the walls on Mill Road stop a walker, and the doors stay open', () => {
  assert.ok(millPairSolids.length > 8)
  const one = frameOf(west)!,
    two = frameOf(east)!
  shut(
    '278',
    one(2.2, -west.shop.out + 0.1),
    one(west.bay.x, -west.bay.out + 0.1),
    one(8.6, west.wall.v),
    one(west.stub, -0.6)
  )
  shut('the next pair', two(2, -0.9), two(9, -0.9), two(12.7, east.passage.v), two(6.2, east.rail.v))
  free('278 doors', one(5.05, -0.7), one(6.35, -0.7), one(6.35, -1.7))
  free('the next doors', two(4.95, -0.6), two(7.7, -1.6))
})

test('The hedge of Denham Place is closed and the shared doors of both blocks are open', () => {
  const one = frameOf(denham)!,
    two = frameOf(redmond)!
  shut('hedge', ...[2, 14, 26].map((u) => one(u, denham.hedge.v)))
  free('Denham Place', one(denham.long + 0.7, denham.north), one(denham.long - denham.west, denham.deep + 0.7))
  free('Redmond Court', ...redmond.doors.map((u) => two(u, -0.7)))
})
