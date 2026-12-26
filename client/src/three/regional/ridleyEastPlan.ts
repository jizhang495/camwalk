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
export const arch = { middle: 448.95, half: 1.37, spring: 1.97, rise: 1.08 }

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
  ceilings: [],
  walks: [
    [
      [-406, arch.middle],
      [-420.6, arch.middle],
    ],
  ],
}

/** Rooms over the covered way: the camera stops a little below the crown of the vault. */
export const ridleyCeilings = [
  {
    roof: [
      [-408.7, s],
      [-418.7, s],
      [-418.7, n],
      [-408.7, n],
    ] as Vec2[],
    low: court + 2.85,
    high: court + 13,
  },
]

// Axes of the three streets, from which the walls keep their distance.
const roadEast = (z: number) => -393 - 0.0356 * (z - 395.8)
const avenue = (x: number) => 395.8 - 0.0385 * (x + 393)
const walk = (x: number) => 495.5 + 0.0562 * (x + 404.5)
const byRoad = (z: number): Vec2 => [roadEast(z) - 5.1, z]
const byAvenue = (x: number): Vec2 => [x, avenue(x) + 6.6]
const byWalk = (x: number): Vec2 => [x, walk(x) - 5.1]

/** Low brick walls with a stone coping. */
export const lowWall = { height: 0.8, depth: 0.34 }
/** Gate piers of brick and stone: position, half width of the shaft and full height. */
export const gate = { z: 448.9, half: 1.72, pier: 0.8 }
const post = gate.half + gate.pier / 2
export const gatePiers: Vec2[] = [byRoad(gate.z - post), byRoad(gate.z + post), [roadEast(490) - 5.12, 490.15]]
export const pierTop = 3.8
const corner = byRoad(403.1)
/** Smaller pier with a dome and a cross, where the two walls meet. */
export const cornerPier = { at: [corner[0] - 0.55, 403.2] as Vec2, width: 0.64, top: 2.85 }
export const lowWalls: Vec2[][] = [
  [byAvenue(-409.1), byAvenue(-398.9), corner, byRoad(gate.z - post - gate.pier / 2)],
  [byRoad(gate.z + post + gate.pier / 2), byRoad(489.8)],
  [
    [-402.25, 490.25],
    [-401.8, 490.2],
  ],
  [byWalk(-436.75), byWalk(-406.7)],
  [byAvenue(-428), byAvenue(-413.6)],
]
/** Clipped yew behind the walls: ends, height and depth. */
const behind = (p: Vec2, x: number, z: number): Vec2 => [p[0] + x, p[1] + z]
export const hedges: { a: Vec2; b: Vec2; height: number; depth: number }[] = [
  { a: behind(byRoad(405.4), -0.75, 0), b: behind(byRoad(446), -0.75, 0), height: 2.15, depth: 0.8 },
  { a: behind(byRoad(451.9), -0.75, 0), b: behind(byRoad(488.2), -0.68, 0), height: 2.1, depth: 0.8 },
]
/** Loose growth of mixed shrubs behind the wall on Newnham Walk. */
export const thicket = {
  a: behind(byWalk(-436), 0, -1.15),
  b: behind(byWalk(-408), 0, -1.15),
  depth: 1.6,
  height: 2,
}
/** Dark yews in the corner of the avenue: place, width and height. */
export const yews: [x: number, z: number, w: number, h: number][] = [
  [-400.9, 405.1, 1.9, 3.5],
  [-402.6, 404.8, 2.1, 4.3],
  [-404.4, 405.2, 2, 4],
  [-406.1, 404.9, 1.9, 4.6],
  [-407.5, 405.5, 1.5, 3.4],
]
/** Trees between the drive and the hedge: a thorn south of the gate and slender ones north of it. */
export const trees: { at: Vec2; h: number; r: number }[] = [
  { at: [-401.8, 460.5], h: 5.4, r: 2.1 },
  { at: [-401.25, 437.5], h: 12.5, r: 2.6 },
  { at: [-400.95, 425], h: 10.8, r: 2.3 },
  { at: [-400.6, 413.8], h: 12, r: 2.5 },
]
/** Tarmac between the footways and the walls: the near and far edge. */
const seam = (from: number, to: number, line: (t: number) => Vec2, depth: Vec2): Vec2[] => [
  behind(line(from), depth[0], depth[1]),
  behind(line(to), depth[0], depth[1]),
  line(to),
  line(from),
]
export const paved: Vec2[][] = [
  seam(-428, -399.3, byAvenue, [0, -2]),
  seam(404.2, 489.7, byRoad, [0.5, 0]),
  seam(-436.7, -402.6, byWalk, [0, 0.5]),
  // The two street corners, the yard by the avenue and the ground between the gate and the arch.
  [
    [-399.3, 402.7],
    [-399.3, 400.65],
    [-397.95, 400.6],
    [-397.9, 404.2],
  ],
  [
    [-402.6, 491.1],
    [-402.6, 490.3],
    [-401, 489.6],
    [-400.95, 491.1],
  ],
  [
    [-427.4, 404],
    [-413.1, 403.45],
    [-413.1, 413.75],
    [-427.4, 413.75],
  ],
  [
    [-407.2, 445.4],
    [-400, 445.4],
    [-400.2, 453],
    [-407.2, 453],
  ],
]
/** Gravel on both sides of the drive, and the beds along the wall. */
const edge = (z: number, side: -1 | 1) => -403.4 - (1.1 * (z - 410.2)) / 85.3 + side * 1.78
export const gravelled: Vec2[][] = [
  [
    [-410.7, 451.95],
    [-407.22, 451.95],
    [-407.22, 453],
    [-410.7, 453],
  ],
  [
    [-410.7, 453],
    [edge(453, -1), 453],
    [edge(484, -1), 484],
    [-410.7, 484],
  ],
  [
    [-410.7, 424.5],
    [edge(424.5, -1), 424.5],
    [edge(445.4, -1), 445.4],
    [-410.7, 445.4],
  ],
  [
    [edge(412, 1), 412],
    [roadEast(412) - 6.1, 412],
    [roadEast(445.4) - 6.1, 445.4],
    [edge(445.4, 1), 445.4],
  ],
  [
    [edge(453, 1), 453],
    [roadEast(453) - 6.1, 453],
    [roadEast(487) - 6.05, 487],
    [edge(487, 1), 487],
  ],
]
/** Street name plate on two posts in front of the wall. */
export const plateAt: Vec2 = [byRoad(406.6)[0] + 0.3, 406.6]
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
  [-415.4, 412.5, 1.2, 1.9],
]
export const board: Vec2 = [-413.38, 403.95]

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
  // The mapped corner lies a hand behind the wall that is drawn there.
  plate('ridley-lodge-north', plain, -427, line.west, lodge.north - 0.1, lodge.north + 0.3, 3),
  ...lowWalls.flatMap((points, i) => solidLine('ridley-wall-' + i, points, lowWall.depth, lowWall.height)),
  ...gatePiers.map((p, i) => solidPost('ridley-gate-pier-' + i, p, gate.pier + 0.12, pierTop)),
  ...hedges.flatMap(({ a, b, height, depth }, i) => solidLine('ridley-hedge-' + i, [a, b], depth, height)),
  ...leaves.flatMap(({ a, b, height }, i) => solidLine('ridley-leaf-' + i, [a, b], 0.08, height)),
  ...shrubs.flatMap(([x, z, w, h], i) => solidShrub('ridley-shrub-' + i, [x, z], w, h)),
  plate('ridley-board', plain, board[0] - 0.06, board[0] + 0.06, board[1] - 0.36, board[1] + 0.36, 2),
  solidPost('ridley-corner-pier', cornerPier.at, cornerPier.width, cornerPier.top),
  ...solidLine('ridley-thicket', [thicket.a, thicket.b], thicket.depth, thicket.height),
  ...yews.flatMap(([x, z, w, h], i) => solidShrub('ridley-yew-' + i, [x, z], w, h)),
  ...trees.map(({ at, h }, i) => solidPost('ridley-tree-' + i, at, h / 40, 3)),
]
