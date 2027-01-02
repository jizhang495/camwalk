import type { Vec2 } from '../../../../geo'
import { plot as floor } from '../../placeFloors'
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
// inside both pavements. The pedestrian gate stays closed.
export const roadYaw = Math.atan2(27.2, -42)
export const road = frameAt([-451.4, -1067.8], roadYaw)
export const edge = (s: number, out = 0) => road(s, 7.8 + 0.177 * s + out)
export const railYaw = roadYaw - Math.atan(0.177)
// AccessAble, Getting To and Around St Edmund's College, pictures 3–6.
// The side rails turn in to meet a single gate, square to the stair,
// with room for the bikes behind the fixed panel on the right.
export const eastGate = [edge(9.48), edge(11.4)]
export const gate = [road(30.53, 10.72), road(31.99, 10.72)]
export const intercom = road(30.3, 10.79)
export const release = road(30.06, 8.69)
export const totem: Vec2 = [29.74, 4.82]
export const lights: Vec2[] = [
  [30.01, 10.23],
  [29.72, 3.95],
  [35.48, 3.73],
]
export const marker = road(30.55, 3.66)
// The public pavement and the inner court are about 1.5 m apart in
// the terrain survey. Carry the forecourt over the slope to the top
// flight. The walking surface slopes through the middle of each tread.
export const landing = 15.18
export const lower = 13.685
export const flight = 3.24
export const stairBase = -14.05
export const resting = stairBase + flight
export const second = resting + 0.85
export const stairTop = second + flight
export const halfway = (landing + lower) / 2
export const arrivalLevel = (s: number, v: number) =>
  landing - Math.max(0, (v - 3.42) / 6.82) * (0.316 + 0.012 * (s - 29.6))
export const terraceStart = 32.31
export const terraceWidth = 2.922
const terraceCentre = terraceStart + terraceWidth / 2
const terraces = [road(terraceCentre, stairTop), road(terraceCentre, stairBase)]
const level = (across: Vec2, from: number, to: number, y: number, end = y) =>
  floor(
    ([v, s]) => road(s, v),
    'mount-pleasant-stair',
    [from, to],
    across,
    (v) => y + ((v - from) / (to - from)) * (end - y),
    ''
  )
const stair: Vec2 = [30.3, terraceStart]
export const landings = [
  floor(
    ([v, s]) => road(s, v),
    'mount-pleasant-gate',
    [3.42, 10.24],
    [29.6, 35.68],
    (v, s) => arrivalLevel(s, v),
    ''
  ),
  level([27.14, 35.68], 0, 3.42, landing),
  level([27.35, 29.81], -2.53, 0, landing),
  level([30.3, 35.26], stairTop, 0, landing),
  level(stair, resting, second, halfway),
]
export const hallFloors = [
  ...landings,
  level(stair, stairBase, resting, lower, halfway),
  level(stair, second, stairTop, halfway, landing),
]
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
    eastGate[0],
  ],
  [eastGate[1], edge(29.64), road(29.64, 10.72), gate[0]],
  [gate[1], road(36.24, 10.72), edge(36.24), edge(59.63), road(59.22, 2.19), road(58.57, -13.37)],
]
export const railHeight = 1.76
export const courts = [
  [road(2.92, 0), road(2.92, 3.42), road(7.79, 3.42)],
  [road(13.09, 3.42), road(27.14, 3.42), road(27.14, 0)],
  [road(41.19, 3.42), road(47.76, 3.42), road(47.76, 0)],
  [road(27.14, 3.42), road(29.48, 3.42)],
  [road(35.78, 0), road(35.78, 3.42), road(37.93, 3.42)],
]
export const borderHeight = [0.92, 0.985, 0.88]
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
  [edge(12.54, -1.42), edge(28.87, -1.42), road(28.87, 8.22)],
  [edge(37.44, -1.29), edge(57.89, -1.29), road(57.59, 2.25), road(56.95, -12.62)],
]
export const youngTrees = [
  road(-0.24, 4.65),
  road(7.94, 5.61),
  edge(14.13, -2.73),
  edge(19.47, -2.73),
  edge(23.52, -2.73),
  edge(26.55, -2.73),
  edge(37.39, -2.73),
  edge(44.24, -2.73),
  edge(49.48, -2.73),
]

// Three two-sided hoops at n9514302590. The second run faces the
// approach from the gate. Leave the link to both doorways clear.
const cycleCourt: Vec2 = [33.94, 6.88]
export const racks = [
  { at: road(5.66, 6.72), yaw: railYaw, bikes: [1, 0, 2] },
  { at: road(...cycleCourt), yaw: roadYaw + Math.PI / 2, bikes: [2, 1, 2, 0, 2, 1, 1], forecourt: cycleCourt },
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
export const notice = edge(26.81, -0.14)
export const greenBox = road(35.34, 12.46)
export const roadLights = [edge(17.52, 1.09), edge(39.48, 1.03)]
export const lips = [29.6, 35.68]

const walls: NonNullable<PlacePlan['walls']> = [
  ['hall-board', board, 0.086, 2.12],
  ['railings', ramp, 0.242, 1.16],
  ['street-railings', streetEdge, 0.234, 1.502],
  ['parking-wall', parkingWall, 0.237, 0.737],
  ['east-gate', eastGate, 0.11, railHeight],
  ['gate', gate, 0.11, railHeight],
  ['terraces', terraces, terraceWidth, 2.06],
]
fences.forEach((line, i) => walls.push(['fence-' + i, line, 0.09, railHeight]))
lips.forEach((s, i) => walls.push(['bed-edge-' + i, [road(s, 3.42), road(s, 9.68)], 0.105, 0.82]))
courts.forEach((line, i) => walls.push(['court-wall-' + i, line, 0.235, i > 2 ? 1.96 : 1.39]))
borders.forEach((line, i) => walls.push(['border-' + i, line, 1.06, borderHeight[i]]))
handrails.forEach((line, i) => walls.push(['handrail-' + i, line, 0.062, 0.915]))
seats.forEach((line, i) => walls.push(['seat-' + i, line, 0.467, 0.472]))
clipped.forEach((line, i) => walls.push(['privet-' + i, line, hedgeDepth(i), hedgeHeight(i)]))
const solids: NonNullable<PlacePlan['solids']> = []
lights.forEach(([s, v], i) => solids.push(['path-light-' + i, plot(road(s, v), roadYaw, 0.192, 0.192), 0.956]))
solids.push(
  ['grasses', plot(road(28.66, 6.32), roadYaw, 1.78, 5.68), 0.72],
  ['waymarker', plot(marker, roadYaw, 0.25, 0.18), 1.07],
  ['intercom', plot(intercom, roadYaw, 0.171, 0.13), 1.44],
  ['release', plot(release, roadYaw, 0.149, 0.122), 1.42],
  ['totem', plot(road(...totem), roadYaw, 0.334, 0.138), 2.39]
)
lamps.forEach((p, i) => solids.push(['court-lamp-' + i, plot(p, yaw, 0.135, 0.135), 4.863]))
tables.forEach((p, i) => solids.push(['table-' + i, plot(p, yaw, 0.883, 0.883), 0.612]))

racks.forEach(({ at, yaw, bikes, forecourt }, i) =>
  solids.push(['rack-' + i, plot(at, yaw, bikes.length * 1.02, 1.84), forecourt ? 1.78 : 1.01])
)
cabinets.forEach(([at, turn, width, height], i) =>
  solids.push(['cabinet-' + i, plot(at, turn, width, 0.49), height])
)
solids.push(
  ['green-box', plot(greenBox, railYaw, 1.49, 1.14), 1.23],
  ['column', plot(column, railYaw, 0.16, 0.16), 10.45],
  ['sign', plot(sign, railYaw, 0.09, 0.09), 3.9],
  ['notice', plot(notice, railYaw, 1.39, 0.085), 2.41]
)
roadLights.forEach((p, i) => solids.push(['road-light-' + i, plot(p, railYaw, 0.16, 0.16), 10.35]))
const trees: NonNullable<PlacePlan['trees']> = [[...sapling, 5.66, 3.48]]
// Rounded crowns just over the second row of windows in the junction
// view. Taller, spreading trees screen the boundary with the practice.
youngTrees.forEach((p, i) => trees.push([...p, 6.93 + (i % 3) * 0.41, 3.95 + (i % 4) * 0.28, 'Carpinus']))
trees.push(
  [...road(54.48, 10.14), 11.93, 8.75],
  [...road(55.82, 3.82), 11.46, 8.92],
  [...road(57.04, 13.9), 10.92, 7.66]
)

export default {
  bounds: [-526, -1121, -439, -1019],
  walls,
  solids,
  trees,
} satisfies PlacePlan
