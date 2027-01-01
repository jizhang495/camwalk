import type { Vec2 } from '../../../../geo'
import { terrainHeight } from '@camwalk/shared'
import { plot, type Floor } from '../../placeFloors'
import { frameAt } from '../../solidSpans'
import type { PlacePlan } from '../../places'

type Quad = [Vec2, Vec2, Vec2, Vec2]
type Spot = [u: number, v: number, turn: number]

// The avenue grid of the jjThomson place. U runs north and V runs west.
const at = (u: number, v: number): Vec2 => [
  -1821.5 + 0.25375 * u - 0.96727 * v,
  -800.1 - 0.96727 * u - 0.25375 * v,
]
/** A block of the given length along its turned axis. */
function block([u, v, turn]: Spot, length: number, depth: number): Quad {
  const [c, s] = [Math.cos(turn) / 2, Math.sin(turn) / 2]
  const corner = (i: number, j: number) =>
    at(u + i * length * c - j * depth * s, v + i * length * s + j * depth * c)
  return [corner(-1, -1), corner(-1, 1), corner(1, 1), corner(1, -1)]
}

// At the Maxwell Centre +X runs south along the west curtain wall.
// The 2019 EA surface puts the north toe near 13.4 m and the head of
// the wooden walk at about 14.8 m. Tie both toes to the walking mesh.
export const origin: Vec2 = [-1808.85, -706.65]
export const yaw = Math.atan2(-32.7, -8.3)
const world = frameAt(origin, yaw)
// The August 2024 survey looks along a mature clipped hedge on the
// narrow bed between the deck and w4195853. Stop short of both toes.
export const avenueHedge = [world(-16, 4.964), world(-10.22, 4.754), world(10.96, 4.841)]
export const hedgeHeight = 2.69,
  hedgeDepth = 0.578
export const maxwellLevel = 14.82
export const toe = -22.84,
  turn = -4.62,
  head = 8.18,
  ledge = 11.82,
  end = 15.02
export const edge = 2.04,
  balcony = 4.22,
  foot = 4.68,
  rises = 11
const path = 'w390253294',
  stairs = 'w390253292'
const start = terrainHeight(...world(toe, 5.22)) + 0.032
export const slope = (x: number) => start + ((x - toe) * (maxwellLevel - start)) / (head - toe)
export const inside = (x: number) => 0.834 + (turn - x) * 0.1174
export const outside = (x: number) =>
  x < turn ? inside(x) + 2.244 : edge + ((head - x) * (0.834 + 2.244 - edge)) / (head - turn)

export const flank = (z: number) => end + ((z - edge) * 1.282) / (foot - edge)
export const riser = (i: number) => edge + ((foot - edge) * (i + 0.5)) / rises
export const tread = (i: number) => maxwellLevel - (i * (maxwellLevel - bottom)) / rises
const bottom =
  Math.max(terrainHeight(...world(ledge, foot)), terrainHeight(...world(flank(foot), foot))) + 0.055

const xy = ([u, v]: Vec2) => world(-u, v)
export const maxwellFloors: Floor[] = [
  plot(
    ([u, v]) => world(-u, inside(-u) + v),
    path,
    [-turn, -toe],
    [0, 2.244],
    (u) => slope(-u),
    'ew'
  ),
  plot(xy, path, [-head, -turn], [0, inside(turn)], (u) => slope(-u), 'n'),
  plot(
    ([u, v]) => world(-u, v ? outside(-u) : inside(turn)),
    path,
    [-head, -turn],
    [0, 1],
    (u) => slope(-u),
    'w'
  ),
  plot(xy, path, [-end, -head], [0, edge], maxwellLevel, 's'),
  plot(xy, path, [-ledge, -head], [edge, balcony], maxwellLevel, 'nws'),
  // Half-treads at each end merge into the landings. This
  // plane crosses each tread at its centre, as for the other bridges.
  plot(
    ([u, v]) => world(ledge - u * (flank(v) - ledge), v),
    stairs,
    [-1, 0],
    [edge, foot],
    (_, z) => (z === edge ? maxwellLevel : bottom),
    'ns'
  ),
]

/** West Hub forecourt, placed by eye from the avenue views of 2022 and 2023. */
export const bowls: Spot[] = [
  [-121.2, -0.9, 0.4],
  [-107.6, -1.4, 0.06],
  [-99.2, -1.2, -0.1],
]
export const longTables: Spot[] = [
  [-105.6, 3.4, 0.05],
  [-101.6, 3.1, 0.1],
]
export const smallTables: Spot[] = [
  [-112.6, 4, 0.2],
  [-109.6, 3.2, 0],
]
export const bin: Spot = [-90.2, 8.4, 0.13]
export const stands: Spot[] = Array.from({ length: 6 }, (_, i) => [-121.4, 2.6 + i * 0.9, Math.PI / 2])

export default {
  bounds: [-1891, -824, -1751, -676],
  ways: [
    'w1104719927',
    'w359378366',
    'w390253292',
    'w390253294',
    'w395568650',
    'w395568652',
    'w395568655',
    'w395568657',
    'w1064052665',
    'w1064052675',
    'w1242840862',
    'w1302275687',
  ],
  walls: [['avenue-hedge', avenueHedge, hedgeDepth, hedgeHeight]],
  solids: [
    ...bowls.map((p, i): [string, Quad, number] => ['bowl-' + i, block(p, 2.3, 0.7), 0.42]),
    ...longTables.map((p, i): [string, Quad, number] => ['table-' + i, block(p, 2.4, 1.7), 0.74]),
    ...smallTables.map((p, i): [string, Quad, number] => ['small-' + i, block(p, 0.8, 0.8), 0.74]),
    ['bin', block(bin, 1.3, 0.6), 1.1],
    ['stands', block([-121.4, 4.85, 0], 0.8, 4.8), 0.8],
  ],
} satisfies PlacePlan
