import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { Flight, Stair } from './beaulandsFlats'
import { frameAt, solidPost, solidQuad, type Frame, type Solid } from './solidSpans'

// Open stairs of three of the flats in Beaulands Close, and the walls behind them.
// The two western blocks have theirs in belvoirBoatsPlan.ts and defrevilleYardsPlan.ts.
// U and V are those of each block, see planBlocks.ts. This file holds no drawing
// code, because the route planner loads it. The recesses run further into the houses
// than the outlines of the map, up to the doors.

/** Corner and direction of the plan of each block. */
export const origins = {
  w93136305: [
    [945.1, -806.5],
    [949.1, -807],
  ],
  w93136309: [
    [974.7, -794.8],
    [978.3, -793.7],
  ],
  w93136313: [
    [1020.1, -810.5],
    [1029.5, -809.5],
  ],
} satisfies Record<string, [Vec2, Vec2]>
type Block = keyof typeof origins
const frame = (id: Block): Frame => {
  const [[x, z], [p, q]] = origins[id]
  const at = frameAt([x, z], Math.atan2(z - q, p - x))
  return (u, v) => at(u, -v)
}

/** Part of the lower flights that stops a walker, with the store below. The mapped paths to the doors run close beside them. */
const guard = 1.15
/** Depth of the landing before the doors, behind the flights. */
export const landingDeep = 1.15
export const recesses: Record<'w93136305' | 'w93136309', Stair> = {
  w93136305: {
    from: [11.66, 8.5],
    to: [8.31, 8.5],
    depth: 3.5,
    flight: 1.5,
    store: guard,
    hand: 'left',
    floors: 3,
    hood: [8.4, 7.55],
  },
  w93136309: {
    from: [0, 11.84],
    to: [0, 8.83],
    depth: 3.38,
    flight: 1.5,
    store: guard,
    hand: 'right',
    floors: 3,
    hood: [8.45, 7.55],
  },
}
/** Stairs in the open at both entrances of the east block. */
export const eastFlights: Flight[] = [
  {
    foot: [10.98, 0.2],
    head: [10.98, -3.6],
    wide: 1.1,
    landing: [9.49, 11.6, -5.19, -3.6],
    guards: [
      [
        [9.53, -3.62],
        [10.4, -3.62],
      ],
      [
        [11.55, -3.62],
        [11.55, -5.13],
      ],
    ],
    posts: [
      [11.52, -3.68],
      [9.57, -3.68],
    ],
  },
  {
    foot: [9.75, -24.9],
    head: [9.75, -21.1],
    wide: 1.1,
    landing: [8.97, 10.4, -21.1, -18.12],
    guards: [
      [
        [10.35, -21.08],
        [10.35, -18.16],
      ],
    ],
    posts: [
      [10.32, -21.02],
      [10.32, -18.2],
    ],
  },
]

/** Outlines with the recesses as they are built. A resurvey of the map falls back to its own. */
export const beaulandsRings = (
  [
    // Number of corners, then the corners at the recess and what takes their place.
    [
      'w93136305',
      20,
      [14, 16],
      [
        [11.66, 5],
        [8.31, 5],
      ],
    ],
    [
      'w93136309',
      20,
      [16, 18],
      [
        [3.38, 11.84],
        [3.38, 8.83],
      ],
    ],
    // The landing of the south entrance is open below.
    ['w93136313', 24, [5, 8], [[8.95, -18.1]]],
  ] satisfies [Block, number, [number, number], Vec2[]][]
).flatMap(([id, corners, [from, to], ring]): [string, Vec2[]][] => {
  const points = region.buildings.find((b) => b.id === id)?.points
  if (points?.length !== corners) return []
  const at = frame(id)
  return [[id, [...points.slice(0, from), ...ring.map(([u, v]) => at(u, v)), ...points.slice(to)]]]
})

export const beaulandsSolids: Solid[] = [
  ...Object.entries(recesses).map(([id, { from, to, depth, hand, store }]) => {
    const at = frame(id as Block),
      wide = Math.hypot(to[0] - from[0], to[1] - from[1]),
      [du, dv] = [(to[0] - from[0]) / wide, (to[1] - from[1]) / wide]
    const place = (x: number, deep: number) => at(from[0] + du * x - dv * deep, from[1] + dv * x + du * deep)
    const [l, r] = hand === 'left' ? [0, store] : [wide - store, wide],
      back = depth - landingDeep
    return solidQuad(`${id}-flight`, [place(l, 0), place(r, 0), place(r, back), place(l, back)], 2)
  }),
  ...eastFlights.flatMap(({ foot, head, wide, posts }, i) => {
    const at = frame('w93136313'),
      half = wide / 2,
      // There is room for a head below the last steps.
      end = foot[1] + (head[1] - foot[1]) * 0.87
    return [
      solidQuad(
        `beaulands-stair-${i}`,
        [
          at(foot[0] - half, foot[1]),
          at(foot[0] + half, foot[1]),
          at(foot[0] + half, end),
          at(foot[0] - half, end),
        ],
        2
      ),
      ...posts.map((p, j) => solidPost(`beaulands-stair-${i}-post-${j}`, at(...p), 0.12, 2.4)),
    ]
  }),
]
