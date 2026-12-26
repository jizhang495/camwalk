import type { Vec2 } from '../../geo'
import { frameAt, solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// The boathouses and houses below Banhams Close stand here in their true
// places. Several outlines on the map are skewed or too wide, so each front
// has its own corner and direction, taken from photographs and from the height
// survey of the Environment Agency. Plans run along a front (u, from its left
// end seen from the river) and into the building (v). `slip` is the level of
// the ground in front, measured from the foundation. Heights count from it.
export const stands = {
  city: { at: [843.3, -841.7], yaw: -0.6845, slip: -0.45 },
  ninetyNine: { at: [832.3, -849.9], yaw: -0.3812, slip: -0.65 },
  association: { at: [824.9, -859.5], yaw: -0.3424, slip: -0.7 },
  fitzwilliam: { at: [810.3, -879.75], yaw: -0.7188, slip: -0.53 },
  banhams: { at: [804.6, -894.5], yaw: -0.7, slip: -0.25 },
  banhamsMiddle: { at: [791.61, -908.48], yaw: -0.7, slip: -0.34 },
  banhamsEnd: { at: [776.94, -924.37], yaw: -0.7, slip: -0.14 },
} satisfies Record<string, { at: Vec2; yaw: number; slip: number }>
export type Stand = keyof typeof stands

/** Map positions from the plan of a front. */
export const standFrame = (id: Stand): Frame => {
  const at = frameAt(stands[id].at as Vec2, stands[id].yaw)
  return (u, v) => at(u, -v)
}

/**
 * Outer walls on the ground, from the same measures as the models. The outlines of
 * the map are skewed, too wide or turned here, and would stop a walker in the open.
 */
const walls: [id: string, stand: Stand, ring: Vec2[]][] = [
  // With the stair on the left.
  [
    'w13988679',
    'city',
    [
      [1, 1.95],
      [3.45, 1.95],
      [3.45, 0],
      [11.35, 0],
      [11.35, 24.2],
      [1, 24.2],
    ],
  ],
  [
    'w14019614',
    'ninetyNine',
    [
      [0, 0],
      [11.33, 0],
      [11.33, 8.2],
      [13.6, 8.2],
      [13.6, 13.75],
      [14.82, 13.75],
      [14.82, 19.46],
      // An open gap, then the low store at the back corner.
      [11.33, 19.46],
      [11.33, 20.6],
      [14.35, 20.6],
      [14.35, 22.55],
      [10.73, 22.55],
      [10.73, 21.75],
      [0, 21.75],
    ],
  ],
  [
    'w289755907',
    'fitzwilliam',
    [
      [0.7, 0],
      [12.8, 0],
      [12.8, 23.7],
      [3.3, 24.8],
      [3.3, 8],
      [0.7, 8],
    ],
  ],
  // With the porches and garages towards Banhams Close.
  [
    'w166374893',
    'banhams',
    [
      [-0.7, -0.6],
      [1.45, -0.6],
      [1.45, -1.2],
      [8.5, -1.2],
      [8.5, -0.6],
      [9.9, -0.6],
      [9.9, -1.8],
      [13.35, -1.8],
      [13.35, -0.6],
      [13.9, -0.6],
      [13.9, 10.6],
      [13.4, 10.6],
      [13.4, 12.4],
      [9.4, 12.4],
      [9.4, 10.6],
      [5.2, 10.6],
      [5.2, 12.4],
      [1, 12.4],
      [1, 10.6],
      [-0.7, 10.6],
    ],
  ],
  [
    'w166374911',
    'banhamsMiddle',
    [
      [0, -0.6],
      [5.85, -0.6],
      [5.85, -1],
      [9.3, -1],
      [9.3, -1.9],
      [12.1, -1.9],
      [12.1, -1.3],
      [14.7, -1.3],
      [14.7, 10.6],
      [4.7, 10.6],
      [4.7, 12.4],
      [0.9, 12.4],
      [0.9, 10.6],
      [0, 10.6],
    ],
  ],
  // The pale house stands forward, behind a low link.
  [
    'w166374894',
    'banhamsEnd',
    [
      [0, -0.6],
      [6.9, -0.6],
      [6.9, -1],
      [7.3, -1],
      [7.3, -2.1],
      [10, -2.1],
      [10, -1],
      [12.2, -1],
      [12.2, -3.4],
      [17.8, -3.4],
      [17.8, 6.6],
      [14.4, 6.6],
      [14.4, 8.4],
      [10.4, 8.4],
      [10.4, 10.6],
      [4.6, 10.6],
      [4.6, 12.4],
      [0.8, 12.4],
      [0.8, 10.6],
      [0, 10.6],
    ],
  ],
]
export const boatRings = walls.map(([id, stand, ring]): [string, Vec2[]] => {
  const at = standFrame(stand)
  return [id, ring.map(([u, v]) => at(u, v))]
})

/** Clipped hedge between the house and the river path, and shrubs at its end, from l to r. */
export const banhamsHedges: { l: Vec2; r: Vec2; high: number; kind: 'clipped' | 'loose' }[] = [
  { l: [0.4, -2.2], r: [10.4, -2.9], high: 1.45, kind: 'clipped' },
  { l: [11.1, -2.9], r: [14.1, -2.1], high: 1.9, kind: 'loose' },
]
/** Roses in the grass by the water. */
export const banhamsRoses: Vec2[] = [
  [-3.6, -5.6],
  [-1.2, -6.2],
  [1.4, -6.7],
]
/** Shrubs before the other two rows: middle, width, height and leaves. */
export type Bush = { at: Vec2; wide: number; high: number; tint: string }
export const banhamsBushes: Record<'banhamsMiddle' | 'banhamsEnd', Bush[]> = {
  banhamsMiddle: [
    { at: [1.1, -1.9], wide: 1.7, high: 1.2, tint: '#4c6a3a' },
    { at: [2.7, -1.9], wide: 1.6, high: 1.1, tint: '#547240' },
    { at: [4.9, -1.75], wide: 1.5, high: 1.35, tint: '#5d7a44' },
    { at: [6.6, -1.95], wide: 1.5, high: 1.3, tint: '#7f8c56' },
    { at: [8.2, -2], wide: 1.5, high: 1.45, tint: '#87905c' },
    { at: [13.4, -2.3], wide: 1.9, high: 1.8, tint: '#5f7f3d' },
    { at: [15.9, -1.3], wide: 1.9, high: 2.3, tint: '#4f6d38' },
    { at: [10.4, -6.7], wide: 1.2, high: 1, tint: '#7d8a52' },
    { at: [12.6, -7], wide: 1.3, high: 0.95, tint: '#66823f' },
    { at: [15, -7.1], wide: 1.2, high: 1, tint: '#8a8f63' },
  ],
  banhamsEnd: [
    { at: [3.4, -1.45], wide: 1.4, high: 1.2, tint: '#4c6a3a' },
    { at: [5.8, -1.6], wide: 1.5, high: 1.5, tint: '#8f9870' },
    { at: [11.2, -2.4], wide: 1.4, high: 1.3, tint: '#6f8c4a' },
    { at: [1.6, -5.4], wide: 1.4, high: 0.95, tint: '#a3a36a' },
    { at: [4, -6], wide: 1.5, high: 1.1, tint: '#4f6f3a' },
    { at: [6.4, -6.4], wide: 1.4, high: 0.9, tint: '#a79a4c' },
    { at: [8.9, -6.9], wide: 1.5, high: 1, tint: '#5a7a40' },
    { at: [11.4, -7.3], wide: 1.4, high: 0.9, tint: '#a8a052' },
    { at: [13.9, -7.6], wide: 1.6, high: 1.2, tint: '#4e6c3a' },
    { at: [16.4, -7.9], wide: 1.4, high: 1, tint: '#a58072' },
  ],
}

/** Railing beside the boathouse of the Rowing Association, with its posts along v. */
export const slipRail = { u: -4.96, stops: [4.6, 7.4, 10.4], high: 0.95 }
export const kimberleyBoatSolids: Solid[] = [
  ...solidLine(
    'association-rail',
    slipRail.stops.map((v) => standFrame('association')(slipRail.u, v)),
    0.06,
    slipRail.high
  ),
  ...banhamsHedges.flatMap(({ l, r, high }, i) =>
    solidLine(
      'banhams-hedge-' + i,
      [l, r].map(([u, v]) => standFrame('banhams')(u, v)),
      0.7,
      high
    )
  ),
  ...Object.entries(banhamsBushes).flatMap(([stand, list]) =>
    list.map(({ at: [u, v], wide, high }, i) =>
      solidPost(
        `${stand}-bush-${i}`,
        standFrame(stand as Stand)(u, v),
        wide * 0.55,
        high,
        stands[stand as Stand].yaw
      )
    )
  ),
  ...banhamsRoses.map(([u, v], i) => solidPost('banhams-rose-' + i, standFrame('banhams')(u, v), 0.6, 0.9)),
]
