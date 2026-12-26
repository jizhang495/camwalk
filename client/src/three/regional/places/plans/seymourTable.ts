import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, type Yard } from '../../yardPlan'

// The raised crossing of Seymour Street at No. 44 and the garden wall of that bungalow.
// ../seymourTable.ts draws both and names the photographs.
//
// Measured: the tree beside the garden, in the 1 m height survey of 11 December 2019. Estimated from the
// photographs, to half a metre: the band of blocks and the length of each part of the wall.

const street: Vec2[] = [
  [2361.1, 574.7],
  [2512.1, 616.2],
]
const lane = (s: number, r: number) => offset(street, s, r)
/** Blocks from kerb to kerb. */
export const table = [lane(151, 2.93), lane(151, -2.93), lane(155.4, -2.93), lane(155.4, 2.93)]
/** White marks on the left of each approach, pointing up the ramp. */
export const marks: Vec2[][] = [
  ...[-2.15, -0.95].map((r) => [lane(151.05, r - 0.33), lane(152.15, r), lane(151.05, r + 0.33)]),
  ...[2.15, 0.95].map((r) => [lane(155.35, r - 0.33), lane(155.35, r + 0.33), lane(154.25, r)]),
]
/** Broken line in the middle. */
export const dashes: Vec2[][] = [151.9, 153.6].map((s) => [
  lane(s, 0.05),
  lane(s, -0.05),
  lane(s + 0.9, -0.05),
  lane(s + 0.9, 0.05),
])

/** Metres along the front of the bungalow from its east corner, then out to the pavement. */
export const front = (u: number, v: number): Vec2 => [
  2508 - 0.9597 * u + 0.2809 * v,
  621.4 - 0.2809 * u - 0.9597 * v,
]
export const facing = Math.atan2(0.2809, -0.9597)
export const wall = { from: 0.04, to: 8.52, out: 1.3, high: 0.94 }
/** White iron gate, open against the corner of the house. */
export const gate = { at: front(-0.02, 1.14), yaw: facing - Math.PI / 2, wide: 1.02 }
/** Path to the door at the side, and the paved strip behind the wall. */
export const path = [front(-0.04, 1.6), front(-1.28, 1.6), front(-1.28, -6), front(-0.04, -6)]
export const strip = [front(8.5, 1.2), front(0, 1.2), front(0, 0.02), front(8.5, 0.02)]

export const yard: Yard = {
  edges: [
    { kind: 'board', line: [front(-1.36, 1.3), front(-1.36, -9.4)], height: 1.35, tint: '#a07c4e' },
    { kind: 'board', line: [front(8.6, 1.2), front(8.6, 0)], height: 0.9, tint: '#8f7a5c' },
  ],
  bins: [
    [...front(-1.02, -1.6), facing + Math.PI / 2, '#2f4c78'],
    [...front(-1.02, -2.3), facing + Math.PI / 2, '#30353a'],
    [...front(-1.02, -3), facing + Math.PI / 2, '#31573d'],
  ],
}
const behind = guards(yard)
export default {
  bounds: [2499, 611, 2513, 632],
  trees: [[2519.8, 621.8, 5.8, 4.4, 'Acer']],
  walls: [
    ...behind.walls,
    ['front', [front(wall.from, wall.out), front(wall.to, wall.out)], 0.3, wall.high],
    ['gate', [front(-0.02, 1.1), front(-0.02, 0.1)], 0.08, 0.95],
  ],
  solids: behind.solids,
} satisfies PlacePlan
