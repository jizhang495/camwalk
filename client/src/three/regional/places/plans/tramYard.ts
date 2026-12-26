import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import {
  birch,
  cafe,
  depot,
  doverWall,
  doverWallHigh,
  gate,
  picnic,
  porch,
  railings,
  settle,
  verandaOut,
  verandaPosts,
  verandaWall,
  verandaWallHigh,
  yardTree,
} from '../../tramYardPlan'

// Everything on the yard of the Tram Depot that a walker goes round. Places
// come from ../../tramYardPlan.ts, which the painters read as well.
type Quad = [Vec2, Vec2, Vec2, Vec2]
const quad = (l: number, near: number, r: number, far: number) =>
  (
    [
      [l, near],
      [r, near],
      [r, far],
      [l, far],
    ] as Vec2[]
  ).map(depot.map) as Quad
const about = ([s, d]: Vec2, w: number, deep: number) => quad(s - w / 2, d + deep / 2, s + w / 2, d - deep / 2)

export default {
  bounds: [1039, -89, 1080, -13],
  trees: [
    [...yardTree, 9, 4.6],
    [...birch, 8.5, 3.6, 'Betula'],
  ],
  walls: [
    ['veranda', verandaWall, 0.22, verandaWallHigh],
    ['dover', doverWall, 0.24, doverWallHigh],
    ...railings.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.08, gate.high]),
  ],
  solids: [
    ['porch', quad(porch.l, 0.1, porch.r, -porch.out), 2.9],
    ['shrub', about([1.35, -1.75], 1.1, 1.1), 1.5],
    ['settle', quad(settle.l, -settle.out + 0.1, settle.r, -settle.out - 0.45), 1.25],
    ...verandaPosts.map((s, i): [string, Quad, number] => [
      'post-' + i,
      about([s, -verandaOut], 0.16, 0.16),
      3,
    ]),
    ...picnic.map((p, i): [string, Quad, number] => ['picnic-' + i, about(p, 1.75, 1.5), 0.76]),
    ...cafe.map((p, i): [string, Quad, number] => ['cafe-' + i, about(p, 0.7, 0.7), 0.74]),
  ],
} satisfies PlacePlan
