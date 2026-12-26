import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameAt, frameOf, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

// Where the two groups of flats at the end of Brackyn Road and on Corrie Road
// stand, and the brick piers of their porches and the shrubs for walkers and routes. No
// drawing code here, because the route planner loads the solids first.
export type Group = { x: number; z: number; turn: number }
/** Plan of a group in metres from the south-west corner of its tall bar, east and north. */
export const west: Group = { x: 1821.7, z: 1028.9, turn: 12.66 }
export const east: Group = { x: 1854.5, z: 1077.6, turn: 12.23 }
export function onMap({ x, z, turn }: Group, [u, v]: Vec2): Vec2 {
  const a = (turn * Math.PI) / 180
  return [x + u * Math.cos(a) + v * Math.sin(a), z + u * Math.sin(a) - v * Math.cos(a)]
}

export type Bar = {
  group: Group
  /** Ends of the front, from left to right as seen from the street. */
  front: [Vec2, Vec2]
  /** Middle along the front and back from it, size and leaves. */
  shrubs: [u: number, v: number, size: number, tint?: string][]
}
/** The tall bars lie in the plan of their group. */
const plain: Bar['front'] = [
  [0, 0],
  [1, 0],
]
export const bars = {
  w1000934605: {
    group: west,
    front: plain,
    shrubs: [
      [-0.7, 3.4, 0.8],
      [-0.7, 1.4, 0.65, '#6b8a4c'],
      [7.1, 2.2, 0.9],
      [10.4, 4.6, 0.8, '#66824a'],
    ],
  },
  w1000934606: {
    group: west,
    front: [
      [-6.17, 24.4],
      [-6.17, 9.2],
    ],
    shrubs: [
      [1.2, -0.7, 0.8],
      [11.3, -0.55, 0.5, '#66824a'],
    ],
  },
  w1000934611: {
    group: east,
    front: plain,
    shrubs: [
      [-0.75, 22.3, 1.5, '#4c6b3c'],
      [-0.6, 19.3, 0.6],
      [-0.7, 17.6, 0.85, '#6b8a4c'],
      [7.2, 18.2, 0.8],
      [7.3, 19.4, 1, '#5c7a44'],
      [12.4, 21, 0.9],
      [17, 27.2, 0.7, '#66824a'],
    ],
  },
  w1000934612: {
    group: east,
    front: [
      [-5.83, 40.07],
      [-5.83, 26.45],
    ],
    shrubs: [
      [4.9, -0.6, 0.7],
      [12.9, -0.75, 0.9, '#7b8a58'],
    ],
  },
  w1000934613: {
    group: east,
    front: plain,
    shrubs: [
      [-0.75, 15.2, 0.8],
      [-0.8, 14.2, 1],
      [-0.8, 13, 1.1, '#6b8a4c'],
      [-0.9, 11.6, 1.2, '#5c7a44'],
      [-2.4, 11.1, 1.1],
      [-3.9, 11.1, 0.8, '#6b8a4c'],
      [7.2, 12.4, 0.9, '#5c7a44'],
      [7.2, 14, 0.7],
      [3.2, -0.8, 0.9],
    ],
  },
  w1000934614: {
    group: east,
    front: [
      [12.5, -6.38],
      [12.5, 7.68],
    ],
    shrubs: [
      [4.3, -0.6, 0.9, '#6f8a52'],
      [5.6, -0.5, 0.55, '#7d8f6a'],
      [9.4, -0.5, 0.5],
      [12.4, -0.8, 1.15, '#5f8247'],
      [13.4, -0.7, 0.8, '#6d8b4a'],
    ],
  },
} satisfies Record<string, Bar>

/** Porch in an inner corner: the piers with the slots, from the corner along the wall. */
export const cornerPiers: Vec2 = [1.65, 3.48]
export const cornerDepth = 1.65
/** The double door left of those piers stands this far before the wall. */
export const cornerDoor = 0.55
/** Porch in the middle of a lower bar: a pier on each side of the door. */
export const middlePiers: Vec2 = [0.49, 1.17]
export const middleDepth = 1.25

/** A porch at a point of a wall. Along and out are both 1 or -1, for the north and for the east. */
type Porch = { id: string; group: Group; at: Vec2; along: number; out: number }
const corners: Porch[] = [
  { id: 'w1000934605', group: west, at: [0, 9.2], along: -1, out: -1 },
  { id: 'w1000934611', group: east, at: [0.12, 26.45], along: -1, out: -1 },
  { id: 'w1000934613', group: east, at: [6.45, 7.68], along: 1, out: 1 },
]
const middles: Porch[] = [
  { id: 'w1000934606', group: west, at: [-6.17, 15.65], along: -1, out: -1 },
  { id: 'w1000934612', group: east, at: [-5.83, 32.9], along: -1, out: -1 },
  { id: 'w1000934614', group: east, at: [12.5, 1.23], along: 1, out: 1 },
]
function pier(
  { id, group, at: [u, v], along, out }: Porch,
  [a, b]: Vec2,
  depth: number,
  name = a < 0 ? 'porch-left' : 'porch'
): Solid[] {
  const line = [0.1, depth].map((d) => onMap(group, [u + out * d, v + (along * (a + b)) / 2]))
  return solidLine(`${id}-${name}`, line, b - a, 2.4)
}
// Posts of the flat porch and of the carport of 1b Brackyn Road, from the corner of
// its bay as in blocks/w172644877.ts.
const bend = Math.atan2(2.6, -11.9)
const cottage = frameAt([1975.2, 1092.2], bend)
/** Its west part stands back behind the porch. The map draws a plain rectangle. */
export const cottageBay = { wide: 4.65, back: 1.42 }
export const cottageRings = new Map<string, Vec2[]>()
const plot = region.buildings.find((b) => b.id === 'w172644877')?.points ?? []
if (plot.length === 4 && plot[1][0] === 1975.2 && plot[1][1] === 1092.2) {
  const { wide, back } = cottageBay,
    far = Math.hypot(plot[2][0] - plot[1][0], plot[2][1] - plot[1][1])
  cottageRings.set('w172644877', [
    plot[1],
    cottage(wide, 0),
    cottage(wide, -back),
    cottage(far, -back),
    plot[3],
    plot[0],
  ])
}
const posts: Vec2[] = [[4.95, 0.1], [7.8, 0.1], ...[2.25, 5, 7.6, 10.1].map((v): Vec2 => [15.2, -v])]

export const brackynPorches: Solid[] = [
  ...posts.map((p, i) => solidPost(`w172644877-post-${i}`, cottage(...p), 0.14, 2.7, bend)),
  ...corners.flatMap((p) => [
    ...pier(p, cornerPiers, cornerDepth),
    ...pier(p, [0, cornerPiers[0]], cornerDoor + 0.05, 'door'),
  ]),
  ...middles.flatMap((p) => [
    ...pier(p, middlePiers, middleDepth),
    ...pier(p, [-middlePiers[1], -middlePiers[0]], middleDepth),
  ]),
  ...Object.entries<Bar>(bars).flatMap(([id, { group, front, shrubs }]) => {
    const [a, b] = front.map((p) => onMap(group, p))
    const half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
    return shrubs.flatMap(([u, v, size], i) =>
      solidShrub(`${id}-shrub-${i}`, frameOf(a, b)(u - half, -v), 1.2 * size, size)
    )
  }),
]
