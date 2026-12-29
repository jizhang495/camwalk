import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

// Plan of St Martin's Church, its vicarage and the court between them on Suez
// Road. U runs along the south wall of the church from the road to the garden,
// V runs south from it. The mapped outline of the church is a plain rectangle.
// Sizes inside it come from the Environment Agency 1 m survey of 11 December
// 2019, moved by 1.7 m and 4.6 m to fit the map, and from the photographs named
// in stMartinParts.ts. Edges are good to about 0.4 m.
export const corner: Vec2 = [2210.6, 1213.2]
export const turn = Math.atan2(1213.2 - 1224.8, 2263.8 - 2210.6)
export const court = frameAt(corner, turn)
/** Paving at the foot of the bell turret. All heights of the group count from here. */
export const floor = 7.06

export type Box = { u: Vec2; v: Vec2; top: number }
/** Low flat roofs, hall, day centre and the porch on its north side. */
export const low = 3.12
export const lobby: Box = { u: [-2.6, 0.3], v: [-11.1, -1.95], top: low },
  hall: Box = { u: [0.3, 15.1], v: [-13.4, -5.5], top: 4.55 },
  aisles: Box = { u: [15.4, 45.4], v: [-13.4, -0.25], top: low },
  /** The main doors, set back from the wall along the court. */
  recess: Pick<Box, 'u' | 'v'> = { u: [10.9, 15.4], v: [-1.15, -0.25] },
  centre: Box = { u: [45.4, 53.9], v: [-13.4, -0.25], top: 2.55 },
  porch: Box = { u: [46.3, 51], v: [-14.85, -13.4], top: 2.4 }
/** The steep roof: line of the ridge, its height, the fall per metre and where the slates end. */
export const nave = { u: [16.65, 45.55] as Vec2, mid: -7.12, ridge: 14.5, fall: 2.79, foot: 3.78 }
export const turret = {
  u: [-0.15, 0.85] as Vec2,
  v: [-2.7, 0.1] as Vec2,
  slot: [-1.35, -0.7] as Vec2,
  top: 6.3,
}
/** Garden terrace behind the day centre. Its stair rises beside the outer wall. */
export const terrace = {
  u: [53.9, 56.6] as Vec2,
  v: [-8.1, -0.9] as Vec2,
  inner: 55.35,
  /** Top and foot of the stair along V. The ground beyond its foot is open. */
  head: -5.6,
  tail: -2.9,
  deck: -0.42,
  wall: -0.02,
}
/**
 * The walls on the ground. The rectangle of the map reaches 1.4 m further north and
 * fills the recess of the main doors. The lobby has a solid of its own below.
 */
export const churchRing: Vec2[] = (
  [
    [hall.u[0], hall.v[0]],
    [porch.u[0], hall.v[0]],
    [porch.u[0], porch.v[0]],
    [porch.u[1], porch.v[0]],
    [porch.u[1], centre.v[0]],
    [centre.u[1], centre.v[0]],
    [centre.u[1], centre.v[1]],
    [recess.u[1], recess.v[1]],
    [recess.u[1], recess.v[0]],
    [recess.u[0], recess.v[0]],
    [recess.u[0], recess.v[1]],
    [turret.u[1], recess.v[1]],
    [turret.u[1], turret.v[1]],
    [turret.u[0], turret.v[1]],
    [turret.u[0], turret.v[0]],
    [hall.u[0], turret.v[0]],
  ] as Vec2[]
).map(([u, v]) => court(u, v))
export const ramp = { u: [51, 63.5] as Vec2, v: [-14.75, -13.55] as Vec2 }

export const house: Box = { u: [15.62, 25.4], v: [1.04, 11.3], top: 5 }
/** Flat garage and the lower store behind it. The 15 survey samples inside
 * the garage have a median height of 3.22 m. Neither building is on the map. */
export const garage: Box = { u: [-2.7, 3.2], v: [8.75, 12.5], top: 3.22 },
  store: Box = { u: [-3.1, 0.5], v: [12.7, 19], top: 2.3 }

/** Beech hedge beside the ramp. */
export const hedge: [Vec2, Vec2] = [
  [52.6, -15.85],
  [66.5, -15.85],
]
/** Broad tree in the hedge and the picnic table below the terrace. */
export const tree: Vec2 = [65.7, -16.2],
  bench: Vec2 = [58.5, -4.3]

/** Picket fence along the pavement, with a way in between its two lengths. */
export const pickets: [Vec2, Vec2][] = [
  [
    [-8.85, -6.3],
    [-8.85, 0.45],
  ],
  [
    [-8.85, 1.6],
    [-8.85, 6.5],
  ],
]
// Spacing estimated from the Suez Road view of 26 November 2021.
export const bollards: Vec2[] = [
  [0.45, 0.62],
  [0.42, 2.4],
  [0.42, 4.56],
  [0.42, 6.58],
]
/** Notice board on two posts. It faces the road. */
export const board = { u: -5.3, v: [-6, -3.3] as Vec2, high: 2.3 }
export const hoops: Vec2[] = [
  [-1.25, -1.4],
  [-2.35, -1.4],
  [5.9, 9.4],
  [6.8, 9.4],
]
/** Brick planters: middle, size and height. */
export const planters: { at: Vec2; size: Vec2; high: number }[] = [
  { at: [5, 8], size: [1.05, 1.05], high: 0.58 },
  { at: [14.05, 4.35], size: [0.6, 1.7], high: 0.5 },
]

/** Wooden armchair beside the beds, turned to the west. */
export const chair = { at: [11, 4.35] as Vec2, turn: -1.9 }
/** Low clipped hedge below the first window of the vicarage. */
export const lowHedge = {
  line: [
    [15.05, 1.6],
    [15.05, 3.45],
  ] as Vec2[],
  high: 0.8,
  deep: 0.6,
}
/** Shrubs between the terrace and the ramp: middle, width, height and leaves. */
export const shrubs: [u: number, v: number, wide: number, high: number, tint: string][] = [
  [57.4, -8.9, 1.5, 1.05, '#5d6a3c'],
  [57.5, -10.3, 1.5, 1.25, '#a8483c'],
  [57.9, -11.6, 1.6, 1.6, '#8d8a5a'],
  [58.9, -12.3, 1.3, 1.3, '#44552f'],
  [60.1, -12.7, 1.1, 0.95, '#d3b23a'],
]
/** Pampas grass near the foot of the ramp. */
export const pampas: Vec2 = [62, -12.7]

const box = (id: string, { u, v, top }: Box) =>
  solidBox('st-martin-' + id, court, (u[0] + u[1]) / 2, (v[0] + v[1]) / 2, u[1] - u[0], v[1] - v[0], top)
const line = (id: string, points: Vec2[], depth: number, height: number) =>
  solidLine(
    'st-martin-' + id,
    points.map(([u, v]) => court(u, v)),
    depth,
    height
  )
// The lobby and the garage stand outside the mapped outlines.
export const stMartinSolids: Solid[] = [
  box('lobby', { ...lobby, u: [lobby.u[0], 0.2] }),
  box('garage', garage),
  box('store', store),
  box('terrace', { u: [terrace.u[0], terrace.inner + 0.11], v: terrace.v, top: 1.3 }),
  box('terrace-stair', { u: [terrace.inner, terrace.u[1]], v: [terrace.v[0], terrace.tail], top: 1.3 }),
  ...line(
    'ramp',
    [
      [ramp.u[0], -14.15],
      [ramp.u[1], -14.15],
    ],
    1.3,
    1.6
  ),
  ...line('hedge', hedge, 1.1, 1.7),
  ...pickets.flatMap((p, i) => line('pickets-' + i, p, 0.12, 0.95)),
  ...bollards.map(([u, v], i) => solidPost('st-martin-bollard-' + i, court(u, v), 0.3, 0.95, turn)),
  ...line(
    'board',
    [
      [board.u, board.v[0]],
      [board.u, board.v[1]],
    ],
    0.16,
    board.high
  ),
  solidPost('st-martin-tree', court(...tree), 0.7, 3, turn),
  solidBox('st-martin-bench', court, ...bench, 1.68, 1.8, 0.75),
  ...hoops.map(([u, v], i) => solidBox('st-martin-hoop-' + i, court, u, v, 0.08, 0.8, 0.8)),
  ...planters.map(({ at, size, high }, i) =>
    solidBox('st-martin-planter-' + i, court, at[0], at[1], size[0], size[1], high)
  ),
  solidPost('st-martin-chair', court(...chair.at), 0.65, 0.98, turn + chair.turn),
  ...line('low-hedge', lowHedge.line, lowHedge.deep, lowHedge.high),
  ...shrubs.flatMap(([u, v, wide, high], i) => solidShrub('st-martin-shrub-' + i, court(u, v), wide, high)),
  ...solidShrub('st-martin-pampas', court(...pampas), 1.7, 1.35),
]
