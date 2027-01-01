import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// U follows the Mount Pleasant façade of w695857783, V runs back
// towards the court. See w860503966.ts for the buildings. Keep the
// service road and footways clear of every planter, post and rail.
export const yaw = Math.atan2(35.2, 23)
const frame = frameAt([-474.4, -1032.6], yaw)
export const halls = (u: number, v: number) => frame(u, -v)
const f = halls

// The arrival corner in the September 2019 photograph. Keep the
// actual rise of the ground under the handrails and leave the paths
// between them continuous, even where the picture shows a few steps.
export const board = [f(-3.34, 0.996), f(-1.93, -0.967)]
export const ramp = [f(-1.9, -0.14), f(-1.9, 10.96), f(-2.91, 13.16)]
export const streetEdge = [f(7.95, -1.54), f(8.12, -2.48), f(18.42, -2.52), f(18.42, 0)]
export const handrails = [
  [f(-3.77, 0.97), f(-3.77, 11.77)],
  [f(-5.57, 10.13), f(-5.57, 12.51)],
  [f(0.16, -1.66), f(4.68, -1.66)],
  [f(-1.78, 43.61), f(-1.78, 35.45), f(-1.04, 35.45)],
  [f(-2.67, 35.04), f(-2.67, 32.54)],
  [f(-1.98, 30.75), f(-0.34, 30.75)],
]
// Three projecting benches surround two seats parallel to G.
export const seats = [
  ...[17.52, 22.36, 27.2].map((v) => [f(-4.64, v), f(-1.34, v)]),
  [f(-1.47, 18.29), f(-1.47, 21.59)],
  [f(-1.47, 23.13), f(-1.47, 26.43)],
]
export const parkingWall = [f(-7.91, 33.53), f(-23.05, 33.53)]
// Opposite the six courtyard bays of G. Clear openings at the glazed
// doors line up with the breaks in the second hedge, by the seating.
const hedgePairs = [
  [f(9.33, 17.92), f(9.33, 21.01)],
  [f(9.33, 23.56), f(9.33, 26.61)],
  [f(9.33, 29.17), f(9.33, 31.85)],
  [f(11.02, 17.92), f(11.02, 21.01)],
  [f(11.02, 23.56), f(11.02, 26.61)],
  [f(11.02, 29.17), f(11.02, 31.85)],
]
const crossBeds = [
  [f(11.12, 13.74), f(14.34, 13.74)],
  [f(17.25, 13.74), f(20.34, 13.74)],
  [f(23.37, 13.74), f(26.51, 13.74)],
  [f(11.12, 15.41), f(14.34, 15.41)],
  [f(17.25, 15.41), f(20.34, 15.41)],
  [f(23.37, 15.41), f(26.51, 15.41)],
]
export const lamps = [f(12.14, 31.78), f(13.28, 16.42)]
export const sapling = f(15.44, 22.06)
export const tables = [f(10.27, 23.19), f(20.9, 14.51)]
export const clipped = [...hedgePairs, ...crossBeds]
export const hedgeHeight = (i: number) => (i % 6 < 3 ? 1.23 : 0.628)
export const hedgeDepth = (i: number) => (i % 6 < 3 ? 0.628 : 0.847)

// Origin at the street corner. Along Huntingdon Road towards Girton,
// then out towards the kerb. Follow the college boundary w139485549
// inside both pavements. The pedestrian gates stay closed.
export const roadYaw = Math.atan2(27.2, -42)
export const road = frameAt([-451.4, -1067.8], roadYaw)
export const edge = (s: number, out = 0) => road(s, 7.8 + 0.177 * s + out)
export const railYaw = roadYaw - Math.atan(0.177)
export const entries = [10.44, 39.82]
export const gates = entries.map((s) => [edge(s - 0.96), edge(s + 0.96)])
export const fences = [
  [
    f(7.95, -1.54),
    f(6.52, -6.96),
    road(-6.03, -7.12),
    road(-5.33, 0.97),
    road(-4.38, 3.47),
    road(-2.7, 5.97),
    road(-1.11, 7.14),
    edge(0.89),
    gates[0][0],
  ],
  [gates[0][1], gates[1][0]],
  [gates[1][1], edge(59.63), road(59.22, 2.19), road(58.57, -13.37)],
]
export const railHeight = 1.76
export const courts = [
  [road(2.92, 0), road(2.92, 3.42), road(7.79, 3.42)],
  [road(13.09, 3.42), road(37.24, 3.42)],
  [road(42.45, 3.42), road(47.76, 3.42), road(47.76, 0)],
]
export const borderHeight = [0.92, 0.309, 0.521]
export const borders = [
  [
    f(8, -5.98),
    road(-5.07, -7.83),
    road(-4.36, 0.86),
    road(-3.46, 2.97),
    road(-1.81, 4.92),
    road(0.94, 6.75),
    edge(2.84, -1.17),
  ],
  [edge(12.54, -1.42), edge(37.36, -1.42)],
  [edge(42.14, -1.29), edge(57.89, -1.29), road(57.59, 2.25), road(56.95, -12.62)],
]
export const youngTrees = [
  road(-0.24, 4.65),
  road(7.94, 5.61),
  edge(14.13, -2.73),
  edge(22.11, -2.73),
  edge(30.12, -2.73),
  edge(37.39, -2.73),
  edge(45.86, -2.73),
  edge(54.22, -2.73),
]

// Three two-sided hoops at n9514302590. The college map also marks
// cycle parking on the path between entrances and by the arrival court.
export const racks = [
  { at: road(5.66, 6.72), yaw: railYaw, bikes: [1, 0, 2] },
  { at: road(19.82, 6.67), yaw: roadYaw, bikes: [1, 2, 0, 1, 1, 0] },
  { at: f(10.64, -3.87), yaw, bikes: [1, 0, 2] },
]
export const cabinets: [at: Vec2, turn: number, width: number, height: number, tint: string][] = [
  [road(-4.35, 5.1), roadYaw - 0.97, 0.68, 0.91, '#4d5846'],
  [edge(0.86, 0.49), railYaw, 0.45, 0.706, '#777e79'],
  [edge(2.46, 0.49), railYaw, 1.249, 1.257, '#a6aba1'],
  [edge(4.42, 0.49), railYaw, 1.289, 1.11, '#74805d'],
  [edge(6.56, 0.49), railYaw, 1.197, 1.133, '#70785a'],
]
export const column = edge(8.71, 1.52)
export const sign = edge(8.09, 2.11)
export const notice = edge(17.65, -0.14)

const walls: NonNullable<PlacePlan['walls']> = [
  ['hall-board', board, 0.086, 2.12],
  ['railings', ramp, 0.242, 1.16],
  ['street-railings', streetEdge, 0.234, 1.502],
  ['parking-wall', parkingWall, 0.237, 0.737],
]
fences.forEach((line, i) => walls.push(['fence-' + i, line, 0.09, railHeight]))
gates.forEach((line, i) => walls.push(['gate-' + i, line, 0.11, railHeight]))
courts.forEach((line, i) => walls.push(['court-wall-' + i, line, 0.235, 1.39]))
borders.forEach((line, i) => walls.push(['border-' + i, line, 1.06, borderHeight[i]]))
handrails.forEach((line, i) => walls.push(['handrail-' + i, line, 0.062, 0.915]))
seats.forEach((line, i) => walls.push(['seat-' + i, line, 0.467, 0.472]))
clipped.forEach((line, i) => walls.push(['privet-' + i, line, hedgeDepth(i), hedgeHeight(i)]))
const solids: NonNullable<PlacePlan['solids']> = []
lamps.forEach((p, i) => solids.push(['court-lamp-' + i, plot(p, yaw, 0.135, 0.135), 4.863]))
tables.forEach((p, i) => solids.push(['table-' + i, plot(p, yaw, 0.883, 0.883), 0.612]))

racks.forEach(({ at, yaw, bikes }, i) =>
  solids.push(['rack-' + i, plot(at, yaw, bikes.length * 1.02, 1.84), 1.01])
)
cabinets.forEach(([at, turn, width, height], i) =>
  solids.push(['cabinet-' + i, plot(at, turn, width, 0.49), height])
)
solids.push(
  ['column', plot(column, railYaw, 0.16, 0.16), 10.45],
  ['sign', plot(sign, railYaw, 0.09, 0.09), 3.9],
  ['notice', plot(notice, railYaw, 1.39, 0.085), 2.41]
)
const trees: NonNullable<PlacePlan['trees']> = [[...sapling, 5.66, 3.48]]
youngTrees.forEach((p, i) => trees.push([...p, 5.22 + (i % 3) * 0.59, 2.42 + (i % 4) * 0.37]))

export default {
  bounds: [-526, -1118, -439, -1019],
  walls,
  solids,
  trees,
} satisfies PlacePlan
