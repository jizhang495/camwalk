import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import { plot, type Floor } from '../../placeFloors'
import type { PlacePlan } from '../../places'

/**
 * Metres along Lensfield Road from its bend outside the polar institute, going west, and metres from the
 * middle of the road towards the buildings.
 */
export const on = (s: number, d: number): Vec2 => [618 - 0.896 * s + 0.444 * d, 587.3 + 0.444 * s + 0.896 * d]

// Kerb at 4 m, back of the footway at 6.4 m.
export const clipped: Vec2[][] = [
  [on(44.6, 7.2), on(20.4, 7.2)],
  [on(16.6, 7.2), on(6.8, 7.2)],
]
export const hedgeHeights = [1.02, 1.5]
/** Iron gate posts, with the gates open between them. */
export const posts: Vec2[] = [on(19.9, 7.1), on(17.1, 7.1)]
export const eastWall: Vec2[] = [on(6.1, 6.9), on(6.1, 21.5)]
export const statue = on(14.6, 12.4)

// West doors of w8115699. The landing spans both the steps w311420305 and the
// sloping approach. Only the two edges of the ramp have rails.
export const west = { door: 37.68, head: 39.12, toe: 46.6, left: 31.1, split: 33.12, right: 34.9, rise: 0.6 }
const { door, head, toe, left, split, right, rise } = west
const tread = 0.53
export const flight = [
  { a: door, b: head, end: right, height: rise },
  ...Array.from({ length: 3 }, (_, i) => ({
    a: head + tread * i,
    b: head + tread * (i + 1),
    end: split,
    height: (rise * (3 - i)) / 4,
  })),
]
// Walkers, route finding and map arrivals share the same three supports.
// The slope through the treads ends half a tread beyond the last riser.
const way = 'w311420305'
const toMap = ([s, d]: Vec2) => on(s, d)
const foot = head + 3.5 * tread
export const landingLevel = terrainHeight(...on((door + head) / 2, (left + right) / 2)) + rise
export const rampFoot = terrainHeight(...on(toe, split)) + 0.005
const stairFoot = terrainHeight(...on(foot, (left + split) / 2)) + 0.01
// End the floors at the inside faces of the two existing rail guards.
const inner = 0.11,
  outer = 0.035
export const polarFloors: Floor[] = [
  plot(toMap, way, [door, head], [left, right - outer], landingLevel, 'w'),
  plot(toMap, way, [head, foot], [left, split - inner], (s) => (s === head ? landingLevel : stairFoot), ''),
  plot(
    toMap,
    way,
    [head, toe],
    [split + inner, right - outer],
    (s) => (s === head ? landingLevel : rampFoot),
    'ew'
  ),
]
export const boat = on(41.2, 27.2)
/** Low wall before the laboratories, as far as the drive beside the institute. */
export const lowWall: Vec2[] = [
  [563.5, 621.4],
  [530.5, 636],
  [506.5, 646.3],
]

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]

export default {
  bounds: [497, 593, 625, 726],
  ways: [way],
  walls: [
    ...clipped.map((line, i): [string, Vec2[], number, number] => ['hedge-' + i, line, 0.88, hedgeHeights[i]]),
    ['east-wall', eastWall, 0.25, 1.9],
    ['west-inner', [on(head, split), on((head + toe) / 2, split)], 2 * inner, 1.39],
    ['west-inner-low', [on((head + toe) / 2, split), on(toe, split)], 2 * inner, 1.09],
    ['west-outer', [on(door, right), on((head + toe) / 2, right)], 2 * outer, 1.44],
    ['west-outer-low', [on((head + toe) / 2, right), on(toe, right)], 2 * outer, 1.09],
    ['low-wall', lowWall, 0.3, 0.55],
  ],
  solids: [
    ...posts.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'gate-post-' + i,
      square(p, 0.235),
      1.64,
    ]),
    ['statue', square(statue, 0.9), 3.6],
    ['boat', [on(43.9, 26.4), on(38.4, 26.4), on(38.4, 28), on(43.9, 28)], 1.7],
  ],
  // Planes before the laboratories and the false acacia at the west doors, placed by the height survey.
  trees: [
    [506.6, 650.2, 14, 9, 'Platanus'],
    [520.8, 646, 13, 8, 'Platanus'],
    [530.6, 641.4, 15, 9, 'Platanus'],
    [541.8, 636.4, 11, 7, 'Platanus'],
    [551.6, 631.8, 10, 6, 'Platanus'],
    [560.6, 626.4, 12, 7, 'Platanus'],
    [...on(45.4, 27.6), 11, 9, 'Robinia'],
  ],
} satisfies PlacePlan
