import type { Vec2 } from '../../geo'
import { axes } from './quaysidePlan'

// Plan of the saw-tooth houses at the north end of Eden Street Backway: 1a, 1b and 1c
// Portland Place and 1 to 9 Eden Street Backway. The map has two plain boxes. The 1 m
// survey shows narrow ranges side by side, each under one steep slope, with small courts
// between them and one flat range across. Points are metres along a front, then behind it.
// The map draws neither the courts nor the gardens, so the walls here close them instead.
export const portland = 'w304214826',
  backway = 'w304214827'

export type Comb = {
  frame: ReturnType<typeof axes>
  /** Where the tall side of each range stands along the front. */
  tall: number[]
  /** Side of the tall wall: -1 left, 1 right as seen from the front. */
  side: -1 | 1
  wide: number
  /** Distance of the fronts, the lobbies, the cross range and its back from the mapped line. */
  front: number
  lobby: number
  cross: [near: number, far: number]
  /** Rear end of the ranges. */
  back: number
  /** Ends of the cross range. */
  ends: Vec2
  /** Height of a range at its tall side and at its low side, of the cross range and of a lobby. */
  high: number
  low: number
  flat: number
  porch: number
}
export const combs: Record<string, Comb> = {
  [portland]: {
    frame: axes([815.1, -209.3], [831.2, -202.3]),
    tall: [1.2, 7, 12.8],
    side: -1,
    wide: 3.7,
    front: 0.25,
    lobby: 2.7,
    cross: [4.8, 7.6],
    back: 7.6,
    ends: [1.2, 17],
    high: 6.05,
    low: 3.45,
    flat: 5.3,
    porch: 2.75,
  },
  [backway]: {
    frame: axes([840.4, -217.3], [851.9, -240.9]),
    tall: [-2.1, 4.5, 11.1, 17.7, 24.3],
    side: 1,
    wide: 3.7,
    front: 3.7,
    lobby: 5.9,
    cross: [8.3, 11],
    back: 14.5,
    ends: [-5.8, 24.3],
    high: 6.05,
    low: 3.45,
    flat: 5.3,
    porch: 2.75,
  },
}
/** Left and right end of each range. */
export const ranges = ({ tall, side, wide }: Comb) =>
  tall.map((s): Vec2 => (side < 0 ? [s, s + wide] : [s - wide, s]))
/** The gaps between two ranges, and one beside the last where the cross range runs on. */
export function gaps(c: Comb): Vec2[] {
  const all = ranges(c)
  return all.slice(1).map(([l], i): Vec2 => [all[i][1], l])
}
/** Outer walls in the frame of the front, running clockwise from above. */
export function outline(c: Comb): Vec2[] {
  const all = ranges(c),
    [near, far] = c.cross,
    deep = c.back > far
  const front = all.flatMap(([l, r], i): Vec2[] => [
    ...(i ? ([[l, c.lobby]] as Vec2[]) : l > c.ends[0] + 0.1 ? ([[c.ends[0], near], [l, near]] as Vec2[]) : []),
    [l, c.front],
    [r, c.front],
    ...(i < all.length - 1 ? ([[r, c.lobby]] as Vec2[]) : r < c.ends[1] - 0.1 ? ([[r, near], [c.ends[1], near]] as Vec2[]) : []),
  ])
  const rear = deep
    ? all
        .slice()
        .reverse()
        .flatMap(([l, r], i): Vec2[] => [
          ...(i ? ([[r, far]] as Vec2[]) : []),
          [r, c.back],
          [l, c.back],
          ...(i < all.length - 1 ? ([[l, far]] as Vec2[]) : []),
        ])
    : ([
        [c.ends[1], far],
        [c.ends[0], far],
      ] as Vec2[])
  return [...front, ...rear]
}
const on = (a: Vec2, b: Vec2, ring: Vec2[]) => ring.map((p) => axes(a, b).map(p))
/** Drawn walls of Eden Court with the end of No. 64, and of 50 to 52 with the gate beside them. */
export const streetRings: [string, Vec2[]][] = [
  [
    'w171230692',
    on([862.3, -186.4], [856.7, -175.7], [
      [0, 0],
      [12.1, 0],
      [12.1, 11.1],
      [12.7, 11.1],
      [12.7, 20.57],
      [1.9, 20.57],
      [1.9, 7.28],
      [0, 7.28],
    ]),
  ],
  [
    'w171230686',
    on([892.5, -240.3], [890.5, -233.2], [
      [-8.8, 2.7],
      [-3.7, 1.1],
      [0, 1.3],
      [0, 0],
      [5.1, 0],
      [5.1, 0.25],
      [7.4, 0.25],
      [7.4, 0.45],
      [5.1, 0.45],
      [5.1, 4.2],
      [7.8, 4.2],
      [8.15, 8.4],
      [5.1, 8.4],
      [5.1, 11.7],
      [2.2, 11.7],
      [1.9, 8.6],
      [0.1, 8.6],
      [0.1, 9.7],
      [0.85, 9.7],
      [0.92, 13.2],
      [-2.2, 13.6],
      [-2.5, 9.72],
      [-8.6, 10.3],
    ]),
  ],
]
/** What stops a walker, on the map. */
export const combRings: [string, Vec2[]][] = [
  ...Object.entries(combs).map(([id, c]): [string, Vec2[]] => [id, outline(c).map((p) => c.frame.map(p))]),
  ...streetRings,
]
const at = (id: string, p: Vec2) => combs[id].frame.map(p)
/** Old brick wall along the lane between the two groups, and boards round the gardens. */
export const laneWall: Vec2[] = [at(portland, [16.9, 7.7]), at(backway, [-5.7, 3.6])]
export const boards: Vec2[][] = [
  [at(portland, [1.25, 7.6]), at(portland, [1.25, 11.6]), at(backway, [-5.9, 14.6])],
  [at(backway, [-5.8, 14.6]), at(backway, [-5.8, 17.2]), at(backway, [24.4, 17.2]), at(backway, [24.4, 14.6])],
]
/** Low shrubs in the courts, as size and place. */
export const planting: { at: Vec2; size: number; tint: string }[] = [
  ...gaps(combs[portland]).map(([l], i) => ({ at: at(portland, [l + 0.45, 0.9 + i * 0.3]), size: 0.75, tint: '#7f9a62' })),
  ...gaps(combs[portland]).map(([l]) => ({ at: at(portland, [l + 0.4, 1.95]), size: 0.6, tint: '#6d8a4a' })),
  ...gaps(combs[backway]).map(([l], i) => ({ at: at(backway, [l + 0.5, 4.3 + (i % 2) * 0.5]), size: 0.8, tint: i % 2 ? '#7f9a62' : '#5d7f45' })),
  ...ranges(combs[backway]).map(([l]) => ({ at: at(backway, [l + 0.7, 3.2]), size: 0.6, tint: '#8a9f6a' })),
]
/** Paved strip before the houses on the lane, and the courts of both groups. */
export const forecourts: Vec2[][] = [
  [
    [-5.8, 0.4],
    [24.6, 0.4],
    [24.6, 3.7],
    [-5.8, 3.7],
  ].map((p) => at(backway, p as Vec2)),
  ...gaps(combs[backway]).map(([l, r]) =>
    ([[l, 3.7], [r, 3.7], [r, 5.9], [l, 5.9]] as Vec2[]).map((p) => at(backway, p))
  ),
  ...gaps(combs[portland]).map(([l, r]) =>
    ([[l, -0.2], [r, -0.2], [r, 2.7], [l, 2.7]] as Vec2[]).map((p) => at(portland, p))
  ),
]
