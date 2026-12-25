import type { Vec2 } from '../../geo'
import { frameAt, solidLine, solidPost, type Solid } from './solidSpans'

// Where the two groups of flats at the end of Brackyn Road and on Corrie Road
// stand, and the brick piers of their porches for walkers and routes. No
// drawing code here, because the route planner loads the solids first.
export type Group = { x: number; z: number; turn: number }
/** Plan of a group in metres from the south-west corner of its tall bar, east and north. */
export const west: Group = { x: 1821.7, z: 1028.9, turn: 12.66 }
export const east: Group = { x: 1854.5, z: 1077.6, turn: 12.23 }
export function onMap({ x, z, turn }: Group, [u, v]: Vec2): Vec2 {
  const a = (turn * Math.PI) / 180
  return [x + u * Math.cos(a) + v * Math.sin(a), z + u * Math.sin(a) - v * Math.cos(a)]
}

/** Porch in an inner corner: the piers with the slots, from the corner along the wall. */
export const cornerPiers: Vec2 = [1.65, 3.48]
export const cornerDepth = 1.65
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
function pier({ id, group, at: [u, v], along, out }: Porch, [a, b]: Vec2, depth: number): Solid[] {
  const line = [0.1, depth].map((d) => onMap(group, [u + out * d, v + (along * (a + b)) / 2]))
  return solidLine(`${id}-porch${a < 0 ? '-left' : ''}`, line, b - a, 2.4)
}
// Posts of the flat porch and of the carport of 1b Brackyn Road, from the corner of
// its bay as in blocks/w172644877.ts.
const bend = Math.atan2(2.6, -11.9)
const cottage = frameAt([1975.2, 1092.2], bend)
const posts: Vec2[] = [[4.95, 0.1], [7.8, 0.1], ...[2.25, 5, 7.6, 10.1].map((v): Vec2 => [15.2, -v])]

export const brackynPorches: Solid[] = [
  ...posts.map((p, i) => solidPost(`w172644877-post-${i}`, cottage(...p), 0.14, 2.7, bend)),
  ...corners.flatMap((p) => pier(p, cornerPiers, cornerDepth)),
  ...middles.flatMap((p) => [
    ...pier(p, middlePiers, middleDepth),
    ...pier(p, [-middlePiers[1], -middlePiers[0]], middleDepth),
  ]),
]
