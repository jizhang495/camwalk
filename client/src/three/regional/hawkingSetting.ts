import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'
import { frameAt, solidBox, solidPost, solidShrub, type Solid } from './solidSpans'

// Walls, trees and garden furniture round the Stephen Hawking Building. The
// models draw them and navigation takes the solid pieces from here, so keep
// drawing code out of this file.
//
// Low walls follow the view from the University Library of 21 November 2006 and
// the terrace view of 15 July 2019. Heights and places of the trees come from
// the Environment Agency 1 m survey, moved like the building. No source names a
// species except what the photographs show.
/** White walls on both sides of the ramp to the car park. */
export const rampWalls: Vec2[][] = [
  [
    [-533.45, 159.5],
    [-535.3, 158.75],
    [-536.4, 157.1],
    [-536.7, 154.8],
    [-536.2, 151.6],
  ],
  [
    [-532.05, 165.3],
    [-535.1, 164.75],
    [-538.7, 163.5],
    [-541.2, 161.2],
    [-542.2, 157.6],
    [-542, 154.2],
  ],
]
/** Edge of the raised bed west of the garden terrace. */
export const bedWall: Vec2[] = [
  [-523.25, 185.6],
  [-524, 188.6],
  [-524.95, 192.8],
  [-525.95, 197.3],
  [-526.95, 200.4],
  [-528.1, 203.6],
]
export const wallDepth = 0.32

export type Kind = 'redwood' | 'fir' | 'broad' | 'small' | 'birch'
export type Planted = {
  at: Vec2
  kind: Kind
  h: number
  r: number
  girth: number
  /** Metres to walk under the boughs from here on, where a path runs north of the trunk. */
  north?: number
}
export const planted: Planted[] = [
  // The giant redwood kept beside the bend of the building.
  { at: [-537, 183.4], kind: 'redwood', h: 24.5, r: 5.2, girth: 0.72 },
  { at: [-541, 190.4], kind: 'fir', h: 15, r: 3.3, girth: 0.34 },
  { at: [-545.4, 168], kind: 'broad', h: 10, r: 3.3, girth: 0.26 },
  // East of the building, between its path and Harvey Court.
  { at: [-500.6, 161.2], kind: 'redwood', h: 21.5, r: 4.4, girth: 0.52, north: 2.4 },
  { at: [-500.7, 168.6], kind: 'fir', h: 15, r: 3, girth: 0.32 },
  { at: [-499.6, 176], kind: 'small', h: 5.8, r: 2.1, girth: 0.12 },
  { at: [-502.4, 150.7], kind: 'small', h: 6.4, r: 2.3, girth: 0.13 },
  // White stems at the north-east corner, 4 January 2007.
  { at: [-516.9, 141], kind: 'birch', h: 8.6, r: 1.9, girth: 0.09 },
]

/**
 * What a walker has to go round: the trunk of a broad tree, or the lowest boughs of a
 * conifer, which hang down to the ground. Two boxes across each other come close to their
 * round. Only the loose tips give way, and the boughs over a path to the north of the trunk.
 */
export function treeSolids(id: string, { at, kind, r, girth, north = Infinity }: Planted): Solid[] {
  if (kind !== 'redwood' && kind !== 'fir') return [solidPost(id, at, 2 * girth, 3)]
  const boughs = kind === 'redwood' ? 0.8 * r : r,
    [far, near] = [0.92 * boughs, 0.6 * boughs]
  return [
    [far, near],
    [near, far],
  ].map(([across, along], i) => {
    const top = Math.min(along, north)
    return solidBox(`${id}-${i}`, frameAt(at, 0), 0, (along - top) / 2, 2 * across, along + top, 3)
  })
}

/** Low evergreens by the north-east corner and along the north end: place and height. */
export const evergreens: [x: number, z: number, h: number][] = [
  [-515.6, 144.8, 0.7],
  [-516.3, 146.6, 0.6],
  [-515.9, 143.1, 0.75],
  [-519.6, 141.7, 0.7],
  [-521.4, 141.3, 0.6],
  [-524.8, 140.9, 1.4],
  [-527.4, 140.5, 1.7],
  [-529.6, 140.7, 1.3],
  [-512.7, 155.8, 0.6],
  [-513.4, 164.3, 0.7],
  [-512.3, 166, 0.6],
  [-504.1, 178.5, 0.9],
  [-503.9, 184.6, 0.8],
]

/** Teak tables on the terrace. */
export const tables: [x: number, z: number, yaw: number][] = [
  [-524, 196.2, 0.2],
  [-525, 200.4, 0.35],
]
/** Lamps behind the raised bed, placed for a height of 4 m. */
export const lamps: Vec2[] = [
  [-526.5, 192.3],
  [-529, 200.8],
]
/** Hoops north of the lodge, where the college map marks visitors’ cycles. */
export const stands: [Vec2, Vec2, number] = [[-504.6, 137.9], [-501.2, 137.6], 5]
/** Board on two posts between the path and the main door, 4 January 2007. */
export const board = { at: [-510.98, 170.16] as Vec2, yaw: 3.0865, w: 1.17 }

const span = (id: string, a: Vec2, b: Vec2, depth: number | 'square', height: number) => ({
  ...boundarySpan(a, b, depth),
  id: 'hawking-' + id,
  height,
})
const line = (id: string, points: Vec2[], depth: number, height: number) =>
  points.slice(1).map((b, i) => span(id + '-' + i, points[i], b, depth, height))

const onBoard = (u: number): Vec2 => [
  board.at[0] + u * Math.cos(board.yaw),
  board.at[1] - u * Math.sin(board.yaw),
]

export const hawkingEdges = [
  ...rampWalls.flatMap((w, i) => line('ramp-' + i, w, wallDepth, 0.95)),
  ...line('bed', bedWall, wallDepth, 0.6),
  // Shrubs and flowers fill the bed behind its wall.
  ...line(
    'plants',
    bedWall.map(([x, z]) => [x - 0.85, z]),
    1.3,
    0.9
  ),
  ...evergreens.flatMap(([x, z, h], i) => solidShrub('hawking-evergreen-' + i, [x, z], 1.25 * h, h)),
  ...planted.flatMap((p, i) => treeSolids('hawking-tree-' + i, p)),
  ...tables.map(([x, z, yaw], i) => {
    const c = Math.cos(yaw) * 0.75,
      s = Math.sin(yaw) * 0.75
    return span('table-' + i, [x - c, z + s], [x + c, z - s], 1.6, 0.8)
  }),
  ...lamps.map(([x, z], i) => span('lamp-' + i, [x - 0.09, z], [x + 0.09, z], 'square', 3)),
  span('board', onBoard(-board.w / 2), onBoard(board.w / 2), 0.1, 1.2),
  span('stands', stands[0], stands[1], 1.7, 0.9),
]
