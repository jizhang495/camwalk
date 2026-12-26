import type { Vec2 } from '../../geo'
import { at, type Span } from './ridleyEastPlan'
import { frameAt, solidBox, solidLine, solidPost, solidQuad, solidShrub, type Solid } from './solidSpans'

// Plan of the court of Ridley Hall behind the east range: the chapel, the
// North and West Blocks, Dashwood House, and the wall along Sidgwick Avenue.
// Nothing here draws, so walkers and routes can read it. Sources and
// estimates stand in the four building files. All positions are map metres.
export const chapelId = 'w138157375'

/** Elevations of the chapel from left to right, seen from outside. */
export const chapel = {
  south: { a: [-453.9, 416.7], b: [-437, 417] },
  east: { a: [-437, 417], b: [-437, 409.6] },
  north: { a: [-437, 409.6], b: [-454.1, 409.5] },
  west: { a: [-454.1, 409.5], b: [-453.9, 416.7] },
} satisfies Record<string, Span>
/** Buttresses: middle along the wall, width and depth at the foot. */
export type Pier = [x: number, w: number, out: number]
export const chapelPiers: Record<keyof typeof chapel, Pier[]> = {
  south: [3.18, 5.92, 8.62, 11.32, 14.02].map((x) => [x, 0.76, 0.85]),
  east: [
    [0.42, 0.72, 0.85],
    [6.98, 0.72, 0.85],
  ],
  north: [2.75, 5.45, 8.15, 10.85, 13.55, 16.65].map((x) => [x, 0.76, 0.85]),
  west: [[0.42, 0.72, 0.85]],
}
const southYaw = Math.atan2(chapel.south.a[1] - chapel.south.b[1], chapel.south.b[0] - chapel.south.a[0])
/** Bell turret on the corner of the court: middle, half width across the flats and turn. One corner points south. */
export const turret = {
  at: at(chapel.south)(-0.2, -0.28),
  reach: 1.19,
  yaw: southYaw,
}

/** Outlines of the blocks, walked with the outdoors on the left hand side of the plan. */
export const north: Vec2[] = [
  [-458.7, 422.2],
  [-458.6, 413.7],
  [-463.4, 413.6],
  [-463.4, 412.8],
  [-467.1, 412.8],
  [-467.1, 413.5],
  [-475.3, 413.4],
  [-475.3, 412.6],
  [-479, 412.6],
  [-479, 413.4],
  [-483.4, 413.3],
  [-483.5, 421.9],
]
export const northCourt: Span = { a: [-483.5, 421.9], b: [-458.7, 422.2] }
/** The two stair bays towards the court stand a little forward: ends, and the middle of each door. */
export const stairBays = { out: 0.4, runs: [[4.1, 8.2], [16.05, 20.2]] as Vec2[], doors: [5.45, 18.1] } // prettier-ignore
export const west: Vec2[] = [
  [-503.8, 454.5],
  [-503.9, 459.2],
  [-496.2, 459.4],
  [-496.1, 454.3],
  [-495.4, 454.3],
  [-495.3, 450.8],
  [-496, 450.8],
  [-495.9, 448.4],
  [-495, 448.4],
  [-495, 444.5],
  [-495.8, 444.5],
  [-495.8, 441.9],
  [-495, 441.9],
  [-494.9, 438.7],
  [-495.7, 438.7],
  [-495.6, 434.1],
  [-503.6, 433.9],
  [-503.6, 438.5],
  [-504.7, 438.4],
  [-504.7, 442.2],
  [-503.7, 442.2],
  [-503.8, 450.8],
  [-504.8, 450.8],
  [-504.9, 454.4],
]
/** Dashwood House without its porch, from the south-west corner, and the porch from its south wall. */
export const dashwood: Vec2[] = [
  [-504.3, 423],
  [-495.2, 423.7],
  [-494.2, 412.5],
  [-503.4, 411.8],
]
export const dashwoodPorch: Vec2[] = [
  [-495.1, 422.7],
  [-493.6, 422.7],
  [-493.5, 420.3],
  [-494.9, 420.2],
]

/** Middle of Sidgwick Avenue. The walls keep the distance of the low wall by the east range. */
const avenue = (x: number) =>
  x > -463.2 ? 398.5 - ((x + 463.2) / 70.2) * 2.7 : 398.5 - ((x + 463.2) / 89.1) * 2
const byAvenue = (x: number): Vec2 => [x, avenue(x) + 6.6]
/** Tall garden wall along the avenue, in two parts beside the gate to Dashwood House. */
export const gardenWall = { height: 2.45, depth: 0.36 }
export const wallGate = { x: -497.75, half: 0.95 }
export const gardenWalls: Vec2[][] = [
  [byAvenue(-428.4), byAvenue(-463.2), byAvenue(wallGate.x + wallGate.half)],
  [byAvenue(wallGate.x - wallGate.half), byAvenue(-509)],
]
/** Wall across the yard by the avenue, with the pair of oak doors that faces east. */
export const yardWall = { x: -428.4, north: byAvenue(-428.4)[1], south: 410.3, height: 2.85, doors: [405.75, 408.55] as Vec2 } // prettier-ignore
export const yardPier = { at: byAvenue(-428.4), width: 0.72, top: 3.2 }
/** Laurel hedge and close boarded fence on the west side of the grounds. */
export const hedge = { a: [-507.6, 407.2] as Vec2, b: [-508.1, 432.6] as Vec2, height: 2.3, depth: 1.5 }
export const fence = { a: [-508.1, 433.4] as Vec2, b: [-508.6, 470] as Vec2, height: 1.8 }

/** Tarmac between the footway and the wall: the ends of each part. */
export const verge: Vec2[][] = [
  [-428, -463.2],
  [-463.2, -509],
].map(([a, b]) => [byAvenue(a), byAvenue(b), [b, byAvenue(b)[1] - 2], [a, byAvenue(a)[1] - 2]])
/** Dark timber shed behind the wall, with its gables to the avenue and the North Block. */
export const shed = { west: -484.3, east: -479.2, north: 406.75, south: 410.9, eaves: 2.15, ridge: 3.75 }

/** The great lawn in three convex parts. */
export const lawns: Vec2[][] = [
  [
    [-492.4, 424.9],
    [-455.8, 425.1],
    [-455.8, 465.5],
    [-492.4, 465.5],
  ],
  [
    [-455.8, 420.9],
    [-434.5, 421.1],
    [-434.5, 465.5],
    [-455.8, 465.5],
  ],
  [
    [-434.5, 426.6],
    [-421.3, 426.6],
    [-421.3, 465.5],
    [-434.5, 465.5],
  ],
]
const box = (west: number, east: number, north: number, south: number): Vec2[] => [
  [west, north],
  [east, north],
  [east, south],
  [west, south],
]
export const paths: Vec2[][] = [
  box(-492.4, -458.7, 422.25, 424.9),
  box(-494.9, -492.4, 424, 465.5),
  box(-450.6, -434.5, 419.2, 420.95),
  box(-436.95, -433.3, 409.6, 419.2),
  box(-434.5, -433.3, 419.2, 424.4),
  box(-434.5, -421.3, 424.4, 426.6),
  box(-421.3, -418.95, 424.4, 465.5),
]
/** Flags at the foot of the turret, beside the North Block, and on from the gate path to the door of Dashwood House. */
export const flagged: Vec2[][] = [
  box(-458.6, -450.6, 416.95, 420.95),
  box(-458.7, -455.8, 420.95, 424.9),
  [
    [-499.2, 408.35],
    [-496.7, 408.35],
    [-496.7, 412.2],
    [-499.2, 412],
  ],
]

/** Old trees in the south of the court, as the surface model shows them. */
export const trees: { at: Vec2; h: number; r: number; dark: boolean }[] = [
  { at: [-459.2, 459.6], h: 18.6, r: 4.6, dark: true },
  { at: [-451.2, 453.6], h: 17, r: 3.4, dark: true },
  { at: [-436.8, 454], h: 15.4, r: 3.2, dark: false },
]
/** Shrubs along the chapel: place along the wall and out from it, width, height, and yellow leaves or green. */
export const shrubs: [u: number, v: number, w: number, h: number, gold: boolean][] = [
  [4.3, 0.75, 1.5, 1.15, true],
  [7.35, 0.7, 1.7, 2.45, false],
  [9.95, 0.8, 1.9, 1.35, false],
  [12.7, 0.7, 1.6, 2.6, false],
  [15.6, 0.95, 2, 1.85, false],
]
export const bench = { u: -1.75, v: 1.35, w: 1.95 }

const plate = (id: string, span: Span, u0: number, u1: number, v0: number, v1: number, height: number) => {
  const to = at(span)
  return solidQuad(id, [to(u0, v0), to(u0, v1), to(u1, v1), to(u1, v0)], height)
}
const inCourt = at(chapel.south)
export const ridleyCourtSolids: Solid[] = [
  ...(Object.keys(chapel) as (keyof typeof chapel)[]).flatMap((side) =>
    chapelPiers[side].map(([x, w, out], i) =>
      plate(`ridley-chapel-${side}-${i}`, chapel[side], x - w / 2, x + w / 2, -0.1, out, 3)
    )
  ),
  // Four crossed slabs make an octagon.
  ...[1, 3, 5, 7].map((i) =>
    solidBox(
      'ridley-turret-' + i,
      frameAt(turret.at, turret.yaw + (i * Math.PI) / 8),
      0,
      0,
      turret.reach * 2,
      turret.reach * 0.828,
      7
    )
  ),
  ...stairBays.runs.map(([l, r], i) => plate('ridley-stair-' + i, northCourt, l, r, -0.1, stairBays.out, 9)),
  ...gardenWalls.flatMap((points, i) =>
    solidLine('ridley-garden-' + i, points, gardenWall.depth, gardenWall.height)
  ),
  ...solidLine('ridley-yard-wall', [[yardWall.x, yardWall.north], [yardWall.x, yardWall.south]], 0.36, yardWall.height), // prettier-ignore
  solidPost('ridley-yard-pier', yardPier.at, yardPier.width, yardPier.top),
  ...solidLine('ridley-laurel', [hedge.a, hedge.b], hedge.depth, hedge.height),
  ...solidLine('ridley-fence', [fence.a, fence.b], 0.12, fence.height),
  ...trees.map(({ at, h }, i) => solidPost('ridley-court-tree-' + i, at, h / 24, 3)),
  ...shrubs.flatMap(([u, v, w, h], i) => solidShrub('ridley-chapel-shrub-' + i, inCourt(u, v), w, h)),
  plate('ridley-shed', { a: [shed.west, shed.south], b: [shed.east, shed.south] }, 0, shed.east - shed.west, shed.north - shed.south, 0, 3), // prettier-ignore
  solidBox('ridley-bench', frameAt(inCourt(bench.u, bench.v), turret.yaw), 0, 0, bench.w, 0.5, 0.9),
]
