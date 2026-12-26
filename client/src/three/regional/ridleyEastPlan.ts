import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { OpenFloor } from './homePlan'
import { plot, type Floor } from './placeFloors'
import { frameAt, solidLine, solidPost, solidQuad, solidShrub, type Frame, type Solid } from './solidSpans'

// Plan of the east range of Ridley Hall, w26987102, and of its walls and
// gates towards Ridley Hall Road, Sidgwick Avenue and Newnham Walk. Nothing
// here draws, so walkers and routes can read it. The sources and estimates
// stand in blocks/w26987102.ts. All positions are map metres.
export const ridleyId = 'w26987102'

/** Main wall lines, from the mapped outline. */
export const line = {
  east: -410.75,
  west: -418.85,
  tower: { east: -408.6, north: 445.6, south: 451.9 },
  hall: { east: -408.1, north: 413.75, south: 422.05, step: 422.6 },
  lodge: { north: 470.45, south: 481.9, west: -426.85, bay: 483.4 },
}
/** An elevation from its left to its right end, seen from outside. U runs along it, V out of it. */
export type Span = { a: Vec2; b: Vec2 }
export const at = ({ a, b }: Span): Frame => frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
const { east, west, tower, hall, lodge } = line
export const fronts = {
  lodgeEast: { a: [east, lodge.south], b: [east, 470.1] },
  rangeSouth: { a: [east, 470.1], b: [east, tower.south] },
  towerEast: { a: [tower.east, tower.south], b: [tower.east, tower.north] },
  rangeNorth: { a: [east, tower.north], b: [east, hall.step] },
  hallEast: { a: [hall.east, hall.step], b: [hall.east, hall.north] },
  hallNorth: { a: [hall.east, hall.north], b: [-425.35, hall.north] },
  bay: { a: [lodge.west, lodge.bay], b: [-421.2, lodge.bay] },
  lodgeSouth: { a: [-421.2, lodge.south], b: [east, lodge.south] },
} satisfies Record<string, Span>

/** Canted bays: middle along the wall, half width at the wall and in front, and depth. */
export type Bay = { x: number; half: number; front: number; out: number }
export const lodgeBays: Bay[] = [2.95, 8.85].map((x) => ({ x, half: 2.15, front: 1.3, out: 0.8 }))
export const hallOriel: Bay = { x: 4.2, half: 2.35, front: 1.5, out: 1 }
/** Buttresses: middle along the wall, width and depth at the foot. */
export type Pier = [x: number, w: number, out: number]
export const piers: { on: Span; list: Pier[] }[] = [
  {
    on: fronts.rangeSouth,
    list: [
      [3.45, 0.72, 0.95],
      [7.1, 0.72, 0.95],
      [10.75, 0.72, 0.95],
    ],
  },
  { on: fronts.towerEast, list: [[0.45, 0.8, 0.7]] },
  { on: fronts.hallEast, list: [[0.42, 0.7, 0.75]] },
  {
    on: fronts.hallNorth,
    list: [
      [0.42, 0.72, 0.95],
      [3.95, 0.72, 0.9],
      [7.15, 0.72, 0.9],
      [10.35, 0.72, 0.9],
    ],
  },
]
/** Two bays north of the gate stand a little forward. */
export const steps = {
  out: 0.4,
  runs: [
    [4.3, 7.8],
    [15.4, 18.9],
  ] as Vec2[],
}
/** Porch of the lodge in the angle beside its south bay. */
export const porch = { from: 0, to: 3.9, out: 1.65, top: 4.75 }
export const greatStack = { x: 7.15, w: 2.1, out: 0.38 }
/** Yard buildings along the avenue: from west to east, and their height. */
export const yard = [
  { west: -433, east: -427.4, north: 410.3, south: 413.75, top: 3 },
  { west: -427.4, east: -420.4, north: 410.45, south: 413.75, top: 2.5 },
]
/** The covered way under the tower. */
export const arch = { middle: 448.95, half: 1.37, spring: 1.95, rise: 1.3 }

// Paving of the covered way: level with the court, two low steps above the drive.
const court = terrainHeight(-419, arch.middle) + 0.03
export const landing = { level: court, front: -407.55, foot: -407.1, north: 445.8, south: 451.8 }
const rows = ([u, v]: Vec2): Vec2 => [-v, -u]
export const ridleyFloors: Floor[] = [
  plot(rows, 'ridley-gate', [-arch.middle - arch.half, arch.half - arch.middle], [408.6, 419], court, ''),
  plot(rows, 'ridley-gate', [-landing.south, -landing.north], [-landing.front, 408.6], court, ''),
  plot(
    rows,
    'ridley-gate',
    [-landing.south, -landing.north],
    [-landing.foot, -landing.front],
    (u, v) => (v > 407.3 ? court : terrainHeight(-v, -u) + 0.02),
    ''
  ),
]

const outline: Vec2[] = [
  [-426.7, 481],
  [-426.9, 483.3],
  [-421.2, 483.4],
  [-421.2, 481.7],
  [-410.8, 482],
  [-410.7, 451.9],
  [-408.6, 451.9],
  [-408.6, 445.6],
  [-410.7, 445.6],
  [-410.8, 422.6],
  [-408.2, 422.6],
  [-408, 413.8],
  [-425.3, 413.7],
  [-425.4, 412.4],
  [-427.8, 412.4],
  [-427.8, 413.6],
  [-433.1, 413.6],
  [-433.2, 422],
  [-425.9, 421.8],
  [-425.9, 424.3],
  [-421.6, 424.3],
  [-421.5, 422],
  [-418.7, 422],
  [-418.9, 470.7],
  [-440.8, 470.3],
  [-441.1, 480.9],
]
const [s, n] = [arch.middle + arch.half, arch.middle - arch.half]
/** The ground floor on both sides of the gate, and the way through it. */
export const ridleyGround: OpenFloor = {
  solid: [
    [...outline.slice(0, 7), [-408.6, s], [-418.85, s], ...outline.slice(23)],
    [[-408.6, n], ...outline.slice(7, 23), [-418.8, n]],
  ],
  ceilings: [
    [
      [-408.7, n],
      [-408.7, s],
      [-418.7, s],
      [-418.7, n],
    ],
  ],
  walks: [
    [
      [-406, arch.middle],
      [-420.6, arch.middle],
    ],
  ],
}

// Axes of the three streets, from which the walls keep their distance.
const roadEast = (z: number) => -393 - 0.0356 * (z - 395.8)
const avenue = (x: number) => 395.8 - 0.0385 * (x + 393)
const walk = (x: number) => 495.5 + 0.0562 * (x + 404.5)
const byRoad = (z: number): Vec2 => [roadEast(z) - 5.1, z]
const byAvenue = (x: number): Vec2 => [x, avenue(x) + 6.6]
const byWalk = (x: number): Vec2 => [x, walk(x) - 5.1]

/** Low brick walls with a stone coping. */
export const lowWall = { height: 0.92, depth: 0.34 }
/** Gate piers of brick and stone: position, half width of the shaft and full height. */
export const gate = { z: 448.9, half: 1.72, pier: 0.74 }
const post = gate.half + gate.pier / 2
export const gatePiers: Vec2[] = [byRoad(gate.z - post), byRoad(gate.z + post), [roadEast(490) - 5.12, 490.15]]
export const pierTop = 3.4
const corner = byRoad(403.1)
export const lowWalls: Vec2[][] = [
  [byAvenue(-409.1), byAvenue(-398.9), corner, byRoad(gate.z - post - gate.pier / 2)],
  [byRoad(gate.z + post + gate.pier / 2), byRoad(489.8)],
  [
    [-402.25, 490.25],
    [-401.8, 490.2],
  ],
  [byWalk(-437.2), byWalk(-406.7)],
  [byAvenue(-428), byAvenue(-413.6)],
]
/** Clipped yew behind the walls: ends, height and depth. */
const behind = (p: Vec2, x: number, z: number): Vec2 => [p[0] + x, p[1] + z]
export const hedges: { a: Vec2; b: Vec2; height: number; depth: number }[] = [
  { a: behind(byRoad(405.4), -0.75, 0), b: behind(byRoad(446), -0.75, 0), height: 2.15, depth: 0.8 },
  { a: behind(byRoad(451.9), -0.75, 0), b: behind(byRoad(489), -0.75, 0), height: 2.1, depth: 0.8 },
  { a: behind(byAvenue(-408.6), 0, 0.75), b: behind(byAvenue(-399.7), 0, 0.75), height: 2.1, depth: 0.8 },
  { a: behind(byWalk(-436.8), 0, -0.75), b: behind(byWalk(-407.4), 0, -0.75), height: 1.75, depth: 0.8 },
]
/** Open leaves of the three gates, from the hinge to the tip, and their height. */
export const leaves: { a: Vec2; b: Vec2; height: number }[] = [
  ...[-1, 1].map((t) => {
    const [x, z] = byRoad(gate.z + t * gate.half)
    return { a: [x - 0.1, z] as Vec2, b: [x - 1.72, z + t * 0.22] as Vec2, height: 2.3 }
  }),
  ...[-413.6, -409.1].map((x) => {
    const [, z] = byAvenue(x)
    return { a: [x, z + 0.1] as Vec2, b: [x + (x < -411 ? -0.15 : 0.15), z + 2.3] as Vec2, height: 1.9 }
  }),
  { a: [-406.55, 490.1], b: [-406.8, 488.1], height: 1.95 },
  { a: [-402.4, 490.1], b: [-402.25, 488.3], height: 1.95 },
]
/** Shrubs at the foot of the building: place, width and height. */
export const shrubs: [x: number, z: number, w: number, h: number][] = [
  [-409.75, 468.6, 1.5, 1.6],
  [-409.6, 465.2, 1.3, 1.2],
  [-409.8, 461.6, 1.6, 1.7],
  [-409.7, 458.1, 1.3, 1.1],
  [-409.8, 454.3, 1.7, 1.9],
  [-409.75, 443.2, 1.5, 1.5],
  [-409.6, 435.4, 1.7, 1.3],
  [-409.7, 432.4, 1.5, 1.1],
  [-409.6, 425.2, 1.8, 1.6],
  [-406.6, 422.9, 1.6, 1.4],
  [-411.6, 411.6, 1.7, 2.6],
  [-413.4, 411.9, 1.5, 2.2],
  [-414.2, 484.0, 1.7, 1.6],
  [-411.9, 483.6, 1.5, 1.9],
]
export const board: Vec2 = [-414.6, 404]

const bayQuad = (id: string, span: Span, { x, half, front, out }: Bay, height: number) => {
  const to = at(span)
  return solidQuad(id, [to(x - half, 0), to(x - front, out), to(x + front, out), to(x + half, 0)], height)
}
const plate = (id: string, to: Frame, u0: number, u1: number, v0: number, v1: number, height: number) =>
  solidQuad(id, [to(u0, v0), to(u0, v1), to(u1, v1), to(u1, v0)], height)
const plain: Frame = (u, v) => [u, v]
export const ridleySolids: Solid[] = [
  ...lodgeBays.map((bay, i) => bayQuad('ridley-bay-' + i, fronts.lodgeEast, bay, 8)),
  bayQuad('ridley-oriel', fronts.hallEast, hallOriel, 9),
  ...piers.flatMap(({ on, list }, i) =>
    list.map(([x, w, out], j) => plate(`ridley-pier-${i}-${j}`, at(on), x - w / 2, x + w / 2, -0.1, out, 3))
  ),
  ...steps.runs.map(([l, r], i) => plate('ridley-step-' + i, at(fronts.rangeNorth), l, r, -0.1, steps.out, 9)),
  plate('ridley-porch', at(fronts.lodgeSouth), porch.from, porch.to, -0.1, porch.out, porch.top),
  plate(
    'ridley-stack',
    at(fronts.lodgeSouth),
    greatStack.x - greatStack.w / 2,
    greatStack.x + greatStack.w / 2,
    -0.1,
    greatStack.out,
    9
  ),
  ...yard.map((r, i) => plate('ridley-yard-' + i, plain, r.west, r.east, r.north, r.south, r.top)),
  ...lowWalls.flatMap((points, i) => solidLine('ridley-wall-' + i, points, lowWall.depth, lowWall.height)),
  ...gatePiers.map((p, i) => solidPost('ridley-gate-pier-' + i, p, gate.pier + 0.12, pierTop)),
  ...hedges.flatMap(({ a, b, height, depth }, i) => solidLine('ridley-hedge-' + i, [a, b], depth, height)),
  ...leaves.flatMap(({ a, b, height }, i) => solidLine('ridley-leaf-' + i, [a, b], 0.08, height)),
  ...shrubs.flatMap(([x, z, w, h], i) => solidShrub('ridley-shrub-' + i, [x, z], w, h)),
  solidPost('ridley-board', board, 0.3, 1.6),
]
