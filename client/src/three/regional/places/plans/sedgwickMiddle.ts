import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Sedgwick Street from Wetenhall Road to St Philip's Road, its junction there and the
// pavement in front of 42 to 56: kerbs, bays, cars, the bed beside 56, signs, a lamp and
// the walls and gates beside the homes. ../sedgwickMiddle.ts draws them.
//
// The mapped line runs 2.9 m from 85 to 93 and 4.8 m from 90, so the usual kerb would touch
// the west fronts. Both kerbs follow the fronts instead, with pavements of 1.2 to 2 m.
type Frame = (s: number, r: number) => Vec2
/** Metres along a line and to its right. */
const frame =
  ([x, z]: Vec2, [u, v]: Vec2): Frame =>
  (s, r) => {
    const d = Math.hypot(u - x, v - z),
      [dx, dz] = [(u - x) / d, (v - z) / d]
    return [x + dx * s - dz * r, z + dz * s + dx * r]
  }
/** Southwards from Wetenhall Road. West is on the right. */
export const street = frame([1929.8, 428.8], [1899.5, 511.3])
/** Eastwards along St Philip's Road from the middle of the junction. South is on the right. */
export const philip = frame([1897.9, 514.3], [1914.6, 519.2])
/** Southwards from St Philip's Road. */
export const south = frame([1896.2, 517.4], [1842.3, 654.7])

/** Distance along the way, then its kerb and the back of the pavement from the mapped line. */
export type Edge = [s: number, kerb: number, back: number][]
export const west: Edge = [
  [0, 2.95, 4.43],
  [3, 2.95, 4.43],
  [4.6, 2.3, 3.7],
  [6.5, 1.65, 2.92],
  [29.6, 1.75, 3.11],
  [29.7, 1.78, 4.56],
  [34.1, 2.35, 4.11],
  [38.5, 2.4, 3.67],
  [38.6, 2.4, 4.7],
  [39.9, 2.4, 4.7],
  [40, 2.4, 4.1],
  [44.8, 2.35, 3.7],
  [44.9, 2.35, 5.4],
  [46.4, 2.4, 5.4],
  [46.5, 2.4, 4.78],
  [50, 2.25, 4.44],
  [51.2, 1.85, 4.32],
  [56, 1.7, 3.74],
  [56.1, 1.7, 5.4],
  [56.8, 1.72, 5.4],
  [56.9, 1.72, 4.7],
  [60.5, 2.3, 4.45],
  [62.5, 2.5, 4.31],
  [64, 2.55, 4.1],
  [80, 2.6, 4.1],
  [81.5, 2.6, 4.39],
  [88.4, 2.6, 3.76],
  [91.3, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.43],
  [0.4, 3, 4.87],
  [5, 3.35, 4.85],
  [9.55, 3.45, 4.72],
  [9.65, 3.45, 5.5],
  [11.9, 3.45, 5.5],
  [12, 3.45, 4.84],
  [86.4, 2.2, 3.56],
  [88.4, 2.3, 3.7],
  [91.3, 2.95, 4.43],
]
/** St Philip's Road beside 58. The road narrows there to one lane. */
export const north: Edge = [
  [0, 2.95, 4.43],
  [3, 2.7, 4.5],
  [4.3, 2.55, 4.53],
  [12.1, 2.5, 3.92],
  [14.4, 2.6, 4.5],
  [17.4, 2.95, 4.43],
]
/** The same beside 56, behind the lane for cycles. */
export const lane: Edge = [
  [0, 3.9, 5.3],
  [4.1, 3.95, 5.28],
  [11.9, 3.95, 5.84],
  [15.6, 3.8, 5.95],
  [17.4, 2.95, 5.95],
]
export function kerbAt(edge: Edge, s: number) {
  const i = Math.max(
      1,
      edge.findIndex((p, j) => p[0] >= s || j === edge.length - 1)
    ),
    [a, b] = [edge[i - 1], edge[i]]
  return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
}

/** From the mapped line of the southern street to the fronts of 56 to 42 and to the gates between them. */
export const fronts: [s: number, wall: number][] = [
  [0, 5.08],
  [5.94, 5.16],
  [10.62, 5.28],
  [15.17, 5.46],
  [19.76, 5.54],
  [24.14, 5.71],
  [24.15, 6.8],
  [25.82, 6.8],
  [25.83, 5.13],
  [30.28, 5.27],
  [34.67, 5.44],
  [34.68, 6.4],
  [36.25, 6.4],
  [36.26, 5.36],
  [40.48, 5.3],
]

/** Westwards along Wetenhall Road. South is on the left. */
const wetenhall = frame([1929.8, 428.8], [1815.6, 398.2])
/**
 * Tarmac from the back of a pavement to a wall behind it: to the end wall of 93, to the
 * wall behind 58 and to the fence behind 56.
 */
export const aprons: [Vec2, Vec2, Vec2, Vec2][] = [
  [wetenhall(3.6, -3.1), wetenhall(6.1, -3.1), wetenhall(6.1, -6.08), wetenhall(3.6, -6.12)],
  [wetenhall(6.1, -4.41), wetenhall(10.75, -4.41), wetenhall(10.75, -5.62), wetenhall(6.1, -6.08)],
  [wetenhall(10.75, -4.41), wetenhall(22, -4.41), wetenhall(22, -4.66), wetenhall(10.75, -5.62)],
  [philip(17.35, -4.41), philip(24.5, -4.41), philip(24.5, -4.6), philip(17.35, -4.52)],
  [philip(17.35, 4.41), philip(24, 4.41), philip(24, 5.76), philip(17.35, 5.97)],
]

/** Marked bays. On the east side they end where the yellow lines begin. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [-1, 9.5, 75],
  [1, 42, 73],
]
/** The cars stand partly on the pavement, as the marks allow: metres over the kerb. */
export const onto = 0.3
// The height survey of 11 December 2019 caught fourteen cars on the east side and four on
// the west side. No car stands across a front door here, so that every home can be reached
// from the street. That leaves room for these. Their paint is illustrative.
export const cars = (
  [
    [-1, 12.5, 6],
    [-1, 20.8, 1],
    [-1, 33.9, 4],
    [-1, 42.6, 2],
    [-1, 51.4, 3],
    [-1, 64.6, 0],
    [-1, 72.7, 6],
    [1, 46.7, 5],
    [1, 68.8, 2],
  ] as [side: -1 | 1, s: number, paint: number][]
).map(([side, s, paint]) => {
  const edge = side > 0 ? west : east
  const at = (d: number) => street(s + d, side * (kerbAt(edge, s + d) + onto - 0.905))
  const [a, b] = [at(-1.4), at(1.4)],
    d = Math.hypot(b[0] - a[0], b[1] - a[1])
  const along: Vec2 = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return {
    centre: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as Vec2,
    along,
    yaw: Math.atan2(along[0], along[1]),
    paint,
    scale: 1 - (paint % 3) * 0.058,
    height: paint % 2 ? 1.05 : 0.982,
  }
})

/**
 * Raised bed on the road side of the lane for cycles, with a tree and a tail of paving
 * towards the junction. It stands within the mapped width of the road, so the painter
 * draws the tree.
 */
export const bed = { s: [5, 11.2], r: [1.55, 2.72], tree: [8.4, 2.12], tail: 3.1 } as const
export const tree = { at: philip(...bed.tree), h: 6.7, r: 2.35, girth: 0.11 }

/** Black bollards at the corner of 58, along its end wall and at the east end of the bed. */
export const bollards: Vec2[] = [philip(3.45, -3.05), philip(5.7, -2.85), philip(11.5, 1.8)]
export const signs = {
  noEntry: philip(3.78, -4.15),
  priority: philip(11.5, -3.75),
  blank: philip(11.55, 2.4),
}
export const lamp = philip(14.35, -4.3)

type Line = [name: string, from: Vec2, to: Vec2, high: number]
/** Boards across the gaps between the homes. */
export const gates: Line[] = [
  ['90', street(9.6, -5.36), street(11.97, -5.32), 1.9],
  ['81', street(38.55, 4.55), street(39.95, 4.5), 1.85],
  ['77', street(44.95, 5.3), street(46.5, 5.2), 1.9],
  ['48', south(24.3, -6.3), south(25.8, -6.3), 1.85],
  ['44', south(34.85, -5.95), south(36.25, -5.95), 1.9],
]
/** Low walls with railings around the bays of 75 and 77. */
export const railings: [name: string, line: Vec2[]][] = [
  ['75', [street(56, 3.78), street(55.91, 2.81), street(52.98, 3.16), street(53.08, 4)]],
  ['77', [street(49.48, 4.42), street(49.39, 3.55), street(46.4, 3.84), street(46.48, 4.7)]],
]
/** Behind 58: a rendered pier, black boards and a wall of buff brick. */
export const yard = {
  pier: ['58-pier', philip(12.14, -3.98), philip(12.6, -4.07), 1.85] as Line,
  boards: ['58-boards', philip(12.6, -4.07), philip(14.15, -4.42), 1.8] as Line,
  wall: ['58-wall', philip(14.15, -4.46), philip(24.5, -4.6), 1.75] as Line,
}
/** Boards behind 56, and the yard of 93 along Wetenhall Road. */
export const boards: Line = ['56', philip(19.4, 5.96), philip(24, 5.76), 1.8]
/** Boards from the wall behind 58 to the end wall of Jubilee Terrace. An estimate. */
export const close: Line = ['58-close', philip(24.55, -4.58), [1929.1, 519.7], 1.8]
export const brick: Line = ['93', street(6.6, 10.25), street(6.6, 21.4), 1.75]

const square = ([x, z]: Vec2, half: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
export default {
  bounds: [1882, 425, 1933, 559],
  ways: ['w43868212', 'w4678144'],
  walls: [
    ...[...gates, yard.pier, yard.boards, yard.wall, boards, close, brick].map(
      ([name, from, to, high]): [string, Vec2[], number, number] => [
        name,
        [from, to],
        name === '58-wall' || name === '93' ? 0.24 : 0.1,
        high,
      ]
    ),
    ...railings.map(([name, line]): [string, Vec2[], number, number] => ['rail-' + name, line, 0.22, 1]),
  ],
  solids: [
    ...cars.map(({ centre: [x, z], along: [dx, dz], scale, height }, i) => {
      const corner = (a: number, b: number): Vec2 => [x + dx * a - dz * b, z + dz * a + dx * b]
      const [l, w] = [2.2 * scale, 0.905]
      return ['car-' + i, [corner(-l, -w), corner(l, -w), corner(l, w), corner(-l, w)], 1.42 * height] as [
        string,
        [Vec2, Vec2, Vec2, Vec2],
        number,
      ]
    }),
    [
      'bed',
      [
        philip(bed.s[0], bed.r[0]),
        philip(bed.s[1], bed.r[0]),
        philip(bed.s[1], bed.r[1]),
        philip(bed.s[0], bed.r[1]),
      ],
      0.6,
    ],
    ['trunk', square(tree.at, 0.15), 4],
    ...bollards.map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'bollard-' + i,
      square(at, 0.1),
      1,
    ]),
    ...[...Object.values(signs), lamp].map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'post-' + i,
      square(at, 0.07),
      3,
    ]),
  ],
} satisfies PlacePlan
