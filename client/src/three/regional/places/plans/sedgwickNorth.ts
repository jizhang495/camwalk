import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Sedgwick Street between Cromwell Road and Wetenhall Road: kerbs, parked cars, lamps,
// telegraph poles, signs and bins. ../sedgwickNorth.ts draws them.
//
// South of 113 and 130 the fronts stand 9 m apart. The mapped line runs 3.7 to 4.5 m
// from the west side there and 4.9 m from the east side, so the usual kerb would leave
// 70 cm in front of 103. Both kerbs follow the fronts instead.
const start: Vec2 = [1970.1, 324.3],
  end: Vec2 = [1929.8, 428.8]
export const long = Math.hypot(end[0] - start[0], end[1] - start[1])
const south: Vec2 = [(end[0] - start[0]) / long, (end[1] - start[1]) / long]
/** Metres from Cromwell Road and to the right of the mapped line, which is the west side. */
export const on = (s: number, r: number): Vec2 => [
  start[0] + south[0] * s - south[1] * r,
  start[1] + south[1] * s + south[0] * r,
]

/** Distance from Cromwell Road, then the kerb and the back of the pavement from the mapped line. */
export type Edge = [s: number, kerb: number, back: number][]
export const west: Edge = [
  [0, 2.95, 4.43],
  [5.6, 3.15, 4.9],
  [42, 3.2, 4.9],
  [48.6, 1.98, 4.9],
  [48.9, 1.96, 3.4],
  [69.5, 1.9, 3.4],
  [69.6, 1.9, 3.72],
  [71.6, 1.78, 3.72],
  [82, 1.78, 3.72],
  [84.2, 1.85, 4.05],
  [94, 1.9, 4.05],
  [95, 1.95, 3.74],
  [107.7, 2.35, 3.74],
  [long, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.9],
  [22.4, 3.05, 4.9],
  [22.6, 3.05, 4.84],
  [45.5, 3.1, 4.84],
  [51.4, 3.35, 4.88],
  [59.9, 3.38, 4.9],
  [68.1, 3.4, 4.96],
  [68.9, 3.45, 5.12],
  [75.1, 3.45, 5.18],
  [77.9, 3.2, 4.62],
  [85.4, 3.2, 4.78],
  [98.9, 3.3, 4.96],
  [107, 3.25, 4.9],
  [long, 2.95, 4.9],
]
export function kerbAt(edge: Edge, s: number) {
  const i = Math.max(
      1,
      edge.findIndex((p, j) => p[0] >= s || j === edge.length - 1)
    ),
    [a, b] = [edge[i - 1], edge[i]]
  return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
}

/** Marked bays. The cars stand on the road beside the kerb. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [-1, 1.5, 7.6],
  [-1, 11.8, 49.5],
  [-1, 52.8, 106],
  [1, 12, 42],
]
export const kerbGap = 0.14
// A dark car before 148 and a white one before 117 stand on the photograph. The other
// places and all other paints are illustrative.
export const cars = (
  [
    [-1, 4.8, 2],
    [-1, 20.7, 6],
    [-1, 31.4, 1],
    [-1, 45.6, 5],
    [-1, 55.7, 3],
    [-1, 64, 0],
    [-1, 77.6, 4],
    [-1, 89.2, 2],
    [-1, 103.4, 6],
    [1, 26, 3],
    [1, 39.2, 0],
  ] as [side: -1 | 1, s: number, paint: number][]
).map(([side, s, paint]) => ({
  s,
  side,
  centre: on(s, side * (kerbAt(side > 0 ? west : east, s) - kerbGap - 0.905)),
  yaw: Math.atan2(-south[1], south[0]) - (side * Math.PI) / 2,
  paint,
  scale: 1 - (paint % 3) * 0.058,
  height: paint % 2 ? 1.05 : 0.982,
}))

/** Station and offset. All stand at the back of the pavement. */
export const lamps: Vec2[] = [
  [15.55, 4.68],
  [66.8, 3.16],
  [106.7, 3.5],
  [38.6, -4.6],
]
export const poles: Vec2[] = [
  [51.05, -4.52],
  [98.6, -4.74],
]
/** Post with the blue plate for the one-way street, which cycles may use both ways. */
export const sign: Vec2 = [36.6, -4.62]
/** White plate on two low posts, before the garden wall of Cromwell Road. */
export const plate: { s: Vec2; r: number } = { s: [-3, -1.75], r: 4.68 }
/** Wheeled bins between two doors and at the wall of 97: place, then colour. */
export const bins: [s: number, r: number, kind: 0 | 1 | 2][] = [
  [53.8, 3.98, 1],
  [63.49, 4.08, 1],
  [96.3, 3.35, 2],
]
/** Low walls and hedges before the bays of 95, 97 and 107 to 113, closer to the road than the kit allows. */
export const fronts: [name: string, kind: 'gault' | 'red' | 'hedge', line: Vec2[]][] = [
  ['95', 'gault', [on(102.75, 3.86), on(106.1, 3.86), on(106.1, 4.5)]],
  ['97', 'gault', [on(99.75, 3.86), on(96.8, 3.86), on(96.8, 5.55)]],
  ['107', 'red', [on(65, 3.52), on(69.38, 3.52), on(69.38, 4.42)]],
  ['109', 'gault', [on(62, 3.52), on(58.75, 3.52)]],
  ['111', 'hedge', [on(58.55, 3.61), on(55.35, 3.61)]],
  ['113', 'hedge', [on(52.25, 3.61), on(49.15, 3.61)]],
]
/** Clipped hedge in front of 119, much lighter than the rest. */
export const golden: Vec2[] = [on(37.5, 5.3), on(39.85, 5.3)]
/** Bushes behind the front walls of 131 and 133: place and size. */
export const bushes: [s: number, r: number, size: number][] = [
  [14.4, 5.75, 1.25],
  [13.3, 5.6, 0.85],
  [9.4, 5.5, 0.7],
  [7.9, 5.75, 0.95],
  [6.6, 5.5, 0.75],
]
/** Low hump with a white triangle for each direction. */
export const hump = { s: [7.9, 11.2], arrows: [-1.55, 1.75] } as const
/** Green pipe at the corner of the end wall of 133. */
export const pipe: Vec2 = [6.9, 7.3]

/** Concrete between those walls and the homes. */
export const yards: [s: Vec2, r: Vec2][] = [
  [
    [96.7, 106.2],
    [3.7, 5.9],
  ],
  [
    [48.98, 69.5],
    [3.36, 4.6],
  ],
]
/** Tarmac between the homes, from the pavement to the back: both ends along the street, then both offsets. */
export const passages: [s: Vec2, r: Vec2][] = [
  [
    [48.2, 48.9],
    [4.8, 14],
  ],
  [
    [69.55, 71.65],
    [3.6, 12],
  ],
  [
    [81.95, 84.05],
    [3.7, 12],
  ],
  [
    [93.8, 96.6],
    [3.8, 12],
  ],
  [
    [21.85, 22.72],
    [-6.2, -13],
  ],
  [
    [50.75, 51.45],
    [-4.8, -13],
  ],
  [
    [68.12, 68.95],
    [-4.9, -13],
  ],
  [
    [75.1, 77.93],
    [-4.7, -13],
  ],
]

type Ring = [Vec2, Vec2, Vec2, Vec2]
const square = ([s, r]: Vec2 | readonly [number, number], half: number): Ring => [
  on(s - half, r - half),
  on(s + half, r - half),
  on(s + half, r + half),
  on(s - half, r + half),
]
const solid = (name: string, outline: Ring, height: number): [string, Ring, number] => [name, outline, height]
export default {
  bounds: [1923, 318, 1976, 429],
  ways: ['w132619141'],
  walls: [
    ['hedge-119', golden, 0.75, 1.5],
    ...fronts.map(([name, kind, line]): [string, Vec2[], number, number] => [
      'front-' + name,
      line,
      kind === 'hedge' ? 0.42 : 0.24,
      kind === 'hedge' ? 1.05 : 0.72,
    ]),
  ],
  solids: [
    ...cars.map(({ s, side, scale, height }, i) => {
      const r = side * (kerbAt(side > 0 ? west : east, s) - kerbGap - 0.905),
        l = 2.2 * scale,
        w = 0.905
      return solid(
        'car-' + i,
        [on(s - l, r - w), on(s + l, r - w), on(s + l, r + w), on(s - l, r + w)],
        1.42 * height
      )
    }),
    ...[...lamps, ...poles].map((at, i) => solid('column-' + i, square(at, 0.12), 3)),
    solid('sign', square(sign, 0.06), 2.6),
    solid(
      'plate',
      [
        on(plate.s[0], plate.r - 0.05),
        on(plate.s[1], plate.r - 0.05),
        on(plate.s[1], plate.r + 0.05),
        on(plate.s[0], plate.r + 0.05),
      ],
      0.95
    ),
    ...bins.map(([s, r], i) => solid('bin-' + i, square([s, r], 0.28), 1.05)),
  ],
} satisfies PlacePlan
