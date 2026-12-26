import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Bed, Sign } from '../../rossRoad'

// Where Ross Street meets Fairfax Road: two short links with planted islands and a width limit
// of 6 ft 6 in. ../rossFork.ts draws them. The width of the gap follows the sign, the outlines of the
// islands are estimates that keep both mapped links open.

/** From the start of each link: the kerb, then both edges of the pavement behind a bed. */
export type Line = [s: number, kerb: number, inner: number, outer: number][]
export const links: Record<string, Record<-1 | 1, Line>> = {
  // Southbound, with the gap
  w3959595: {
    [-1]: [
      [0, 2.95, 2.95, 4.43],
      [9, 2.6, 2.7, 4.43],
      [13, 2.3, 2.4, 4.6],
      [17.5, 1.6, 3.3, 4.75],
      [24, 1.6, 3.3, 4.75],
      [26, 1.6, 3.3, 4.75],
    ],
    1: [
      [0, 2.95, 2.95, 3.1],
      [6, 1.65, 1.65, 1.8],
      [20.5, 1.65, 1.65, 1.8],
      [26, 2.95, 2.95, 3.1],
    ],
  },
  // Northbound
  w3959596: {
    [-1]: [
      [0, 2.95, 2.95, 4.43],
      [24, 2.95, 2.95, 4.43],
    ],
    1: [
      [0, 2.95, 2.95, 3.1],
      [5, 1.75, 1.75, 1.9],
      [18, 1.75, 1.75, 1.9],
      [24, 2.95, 2.95, 3.1],
    ],
  },
}

/** The island between the links in two parts, up to the kerb of Fairfax Road, then the bed on the east side of the gap. */
export const beds: Bed[] = [
  [
    [2258.85, 216.8],
    [2263.2, 221.6],
    [2265.5, 219.2],
    [2263.4, 214.9],
  ],
  [
    [2263.4, 214.9],
    [2265.5, 219.2],
    [2267.4, 215],
    [2269, 209.6],
  ],
  [
    [2268.7, 223],
    [2267.9, 221.8],
    [2264.9, 224.4],
    [2265.8, 225.6],
  ],
]
/** Black rail towards Fairfax Road and the white posts on both sides of the gap. */
export const rail: Vec2[] = [
  [2259.7, 216.5],
  [2263.15, 221.15],
]
export const posts: Vec2[] = [
  [2263.25, 221.3],
  [2265, 224.2],
]
const [[x, z], [u, v]] = rail
/** The name of Fairfax Road stands before the rail and faces it. */
export const plate = { at: [x + (u - x) * 0.55, z + (v - z) * 0.55] as Vec2, yaw: Math.atan2(z - v, u - x) }
export const signs: Sign[] = [{ at: [2262.6, 219.3], yaw: plate.yaw, kind: 'width' }]

const square = ([a, b]: Vec2, half: number): Bed => [
  [a - half, b - half],
  [a + half, b - half],
  [a + half, b + half],
  [a - half, b + half],
]
export default {
  bounds: [2257, 208, 2271, 227],
  ways: Object.keys(links),
  // Pears before 225 to 233: https://www.geograph.org.uk/photo/8279214 (26 March 2026). Their
  // places are measured in the picture and accurate to some 4 m.
  trees: [
    [2297, 126.9, 8, 4.2],
    [2303.9, 108.2, 7, 3.6],
  ],
  walls: [['rail', rail, 0.12, 1]],
  solids: [
    ...beds.map((bed, i): [string, Bed, number] => ['bed-' + i, bed, 0.7]),
    ...posts.map((at, i): [string, Bed, number] => ['post-' + i, square(at, 0.09), 1.1]),
  ],
} satisfies PlacePlan
