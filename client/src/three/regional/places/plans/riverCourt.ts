import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import {
  beeches,
  espaliers,
  flight,
  garden,
  oakBenches,
  pool,
  redBenches,
  rill,
  tables,
  type Plot,
} from '../../riverCourtPlan'

type Solids = NonNullable<PlacePlan['solids']>
type Walls = NonNullable<PlacePlan['walls']>

const box = ([u0, u1, v0, v1]: Plot) =>
  [
    [u0, v0],
    [u1, v0],
    [u1, v1],
    [u0, v1],
  ].map((p) => garden(p as Vec2)) as [Vec2, Vec2, Vec2, Vec2]
const round = (u: number, v: number, w: number, d = w) => box([u - w / 2, u + w / 2, v - d / 2, v + d / 2])

export default {
  bounds: [-216, -602, -124, -543],
  ways: ['w158932471', 'w158932474', 'w1564060134'],
  walls: [
    ...rill.map(([u0, u1, v0, v1], i): Walls[0] => [
      'rill-' + i,
      [garden([u0, (v0 + v1) / 2]), garden([u1, (v0 + v1) / 2])],
      v1 - v0 - 0.1,
      0.42,
    ]),
    ...espaliers.map(([a, b], i): Walls[0] => ['espalier-' + i, [garden(a), garden(b)], 0.3, 1.7]),
    ...flight.v.map((v, i): Walls[0] => [
      'rail-' + i,
      [garden([flight.u[0] + 0.4, v]), garden([flight.u[1], v])],
      0.08,
      1.2,
    ]),
  ],
  solids: [
    ...beeches.map(([u, v, w, h], i): Solids[0] => ['beech-' + i, round(u, v, w), h]),
    ...tables.map(([u, v, along], i): Solids[0] => [
      'table-' + i,
      round(u, v, ...((along === 'u' ? [2, 1] : [1, 2]) as Vec2)),
      0.8,
    ]),
    ...redBenches.map(([u, v], i): Solids[0] => ['red-bench-' + i, round(u, v, 0.45, 1.45), 0.48]),
    ...oakBenches.map(([u, v, w], i): Solids[0] => ['oak-bench-' + i, round(u, v, w, 0.5), 0.48]),
    ['pool', box(pool.plot), 0.6],
  ],
  trees: [
    // Dawn redwoods between the walk and New Court. The survey of 2019 has the tips of three stems.
    ...[5.4, 15.9, 28.5, 39].map((u, i): [number, number, number, number, string] => [
      ...garden([u, 41]),
      [18.5, 19.5, 20, 19][i],
      [7.5, 8, 7.6, 8.4][i],
      'Metasequoia',
    ]),
    // Maple beside the north end of New Court.
    [-128.8, -547.9, 5.5, 5.8],
    // Blue cedar on the lawn behind the Cripps Building, and the broad tree at the bank beside it.
    [-131.3, -588, 20, 12, 'Cedrus'],
    [-116.8, -586.3, 19.5, 14.5],
  ],
} satisfies PlacePlan
