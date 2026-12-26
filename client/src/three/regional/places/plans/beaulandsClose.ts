import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Beaulands Close from the end of De Freville Avenue to the lawns behind the
// boathouses. The six blocks of flats are models of their own.
//
// Seen on agents' pictures, for looking only:
// https://www.rightmove.co.uk/properties/170761790 (summer 2025 and winter): the road, the bays, the
// walls with red copings, the drying yard, both lawns, the willow and the fence behind
// https://www.rightmove.co.uk/properties/149047016 (June 2025): the paved court with its railing, the
// robinia and a rose bed
// https://www.rightmove.co.uk/properties/159139523 (April 2025): the lawn from the north
// The large trees also stand in the 1 m height survey of the Environment Agency of 11 December 2019.
// Estimates: the exact lines of the walls, the number of bays, the lamps after the first, and all
// of the road west of De Freville Avenue, which no picture shows.

/** Mapped line of the road from the boathouses to its east end, and on into the court. */
export const axis: Vec2[] = [
  [875.3, -851.5],
  [882.8, -843.6],
  [898.7, -831.9],
  [922, -813.9],
  [925.6, -813.7],
  [930.8, -815.2],
  [934.9, -817.3],
  [945.8, -824.4],
  [959.1, -824.3],
  [976.8, -826.5],
  [988.6, -827.3],
  [999.4, -826.8],
  [1030.1, -823.5],
]
export const half = 2.95
/** A line beside the road, mitred at the bends. South is on the right. */
export function beside(right: number, from = 0, to = axis.length - 1): Vec2[] {
  const turn = (i: number): Vec2 => {
    const [a, b] = [axis[i], axis[i + 1]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(a[1] - b[1]) / d, (b[0] - a[0]) / d]
  }
  return axis.slice(from, to + 1).map(([x, z], j) => {
    const i = from + j,
      m = turn(Math.max(0, i - 1)),
      n = turn(Math.min(i, axis.length - 2)),
      fit = right / (1 + m[0] * n[0] + m[1] * n[1])
    return [x + (m[0] + n[0]) * fit, z + (m[1] + n[1]) * fit]
  })
}
/** Point on the kerb at one longitude, for the level stretch east of De Freville Avenue. */
export function kerbAt(x: number, right = half): Vec2 {
  const line = beside(right, 7),
    next = line.findIndex((p) => p[0] >= x)
  // Past either end the line runs straight on.
  const i = next < 0 ? line.length - 1 : Math.max(1, next)
  const [a, b] = [line[i - 1], line[i]]
  return [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])]
}

/** Paved in pale blocks: the bays before the middle block, two more to the west, and the east court. */
const bay = 2.7
export const bays: { from: number; count: number; deep: number }[] = [
  { from: 976.4, count: 5, deep: 5 },
  { from: 965.6, count: 2, deep: 5.2 },
]
export const bayAt = (from: number, i: number, back: number): Vec2 => {
  const [x, z] = kerbAt(from + i * bay)
  return [x, z + back]
}
export const court: Vec2[] = [
  kerbAt(1016.2),
  kerbAt(1027.8),
  [1027.6, -813.1],
  [1019.4, -813.95],
  [1016.2, -814.7],
]

/** Yellow brick under a red coping. */
export const walls: { name: string; line: Vec2[]; height: number }[] = [
  // The long wall of the gardens on the north side.
  {
    name: 'north',
    line: [
      [969.2, -831.1],
      [977.6, -831.7],
      kerbAt(989.5, -3.7),
      kerbAt(1012, -3.6),
      kerbAt(1029, -3.6),
      [1036.2, -826.4],
    ],
    height: 1.9,
  },
  // Behind the bays, and back along the path to the corner of the block.
  {
    name: 'bays',
    line: [
      [990.6, -818.6],
      [976.1, -818],
      [976.5, -812],
      [978.7, -811.2],
    ],
    height: 1.35,
  },
  // The drying yard, open at its north side.
  {
    name: 'yard',
    line: [
      [969, -815.7],
      [972.8, -815.6],
      [972.8, -809.7],
      [966.5, -810.1],
      [966.5, -815.8],
      [967.6, -815.75],
    ],
    height: 1.35,
  },
  {
    name: 'court',
    line: [
      [1015.7, -814.85],
      [1019.3, -813.7],
    ],
    height: 0.95,
  },
]
/** Galvanised rails on a low coped wall between the court and the lowest flats. */
export const railing: Vec2[] = [
  [1019.3, -813.7],
  [1027.2, -812.85],
]
/** Close boards between the lawns and the track of the boathouses. */
export const fence: Vec2[] = [
  [934.6, -807.7],
  [974.5, -788.8],
  [978, -787.6],
  [996.8, -781.4],
  [1003.2, -779.7],
  [1019.2, -777.8],
]
/** Dark leaves behind the walls: a clipped hedge under the west windows, laurels and the east boundary. */
export const hedges: { name: string; line: Vec2[]; depth: number; height: number; loose?: true }[] = [
  {
    name: 'windows',
    line: [
      [975.5, -801.8],
      [974.1, -797.2],
    ],
    depth: 0.9,
    height: 0.95,
  },
  {
    name: 'corner',
    line: [
      [992.8, -819.6],
      [991.2, -816.6],
    ],
    depth: 1.3,
    height: 1.5,
  },
  {
    name: 'laurels',
    line: [
      [996.2, -783.6],
      [985.4, -787.2],
    ],
    depth: 2.6,
    height: 3.4,
    loose: true,
  },
  {
    name: 'east',
    line: [
      [1033.4, -781.5],
      [1034.2, -797],
      [1035.6, -811],
      // Up to the wall, so that nobody walks through its last leaves
      [1036.5, -826],
    ],
    depth: 1.3,
    height: 2.3,
    loose: true,
  },
]
/** Rose beds in the lawns: centre, half length, half width and turn. */
export const beds: [Vec2, number, number, number][] = [
  [[963.4, -800], 2.5, 1.05, 0.45],
  [[989.4, -791.6], 2.3, 1, 0.3],
  [[1001.4, -791.8], 2.4, 1.1, 0.25],
  [[1010.2, -791.2], 1.9, 0.9, -0.1],
]
/** The golden robinia before the low block is painted by the place. */
export const robinia: Vec2 = [1015.6, -798.2]
export const airer: Vec2 = [969.7, -812.8]
export const bollards: Vec2[] = [
  [972.8, -806.8],
  [972.5, -820.4],
  [1007.6, -820.2],
]
export const lamps: Vec2[] = [kerbAt(963.4, -3.35), kerbAt(998, -3.25), [1031.6, -827.1]]

export type Parked = { at: Vec2; yaw: number; paint: number; scale: number }
const inBay = (from: number, i: number, paint: number, nose = 0): Parked => {
  const [x, z] = bayAt(from, i + 0.5, 2.55)
  return { at: [x, z], yaw: nose, paint, scale: 1 - (paint % 3) * 0.05 }
}
export const cars: Parked[] = [
  inBay(976.4, 0, 5),
  inBay(976.4, 1, 3, Math.PI),
  inBay(976.4, 2, 0, Math.PI),
  inBay(976.4, 4, 2),
  inBay(965.6, 0, 6),
  { at: [1024.6, -817.3], yaw: 0.1, paint: 3, scale: 0.95 },
]

type Corners = [Vec2, Vec2, Vec2, Vec2]
const box = ([x, z]: Vec2, half: number): Corners => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
const outline = ({ at: [x, z], yaw, scale }: Parked): Corners => {
  const [u, v] = [Math.sin(yaw), Math.cos(yaw)]
  const corner = (along: number, across: number): Vec2 => [
    x + u * along * scale - v * across,
    z + v * along * scale + u * across,
  ]
  return [corner(-2.2, -0.9), corner(2.2, -0.9), corner(2.2, 0.9), corner(-2.2, 0.9)]
}
const post = (name: string, half: number, height: number) => (p: Vec2, i: number) =>
  [name + '-' + i, box(p, half), height] as [string, Corners, number]

export default {
  bounds: [872, -855, 1039, -776],
  ways: ['w882173856'],
  unraised: ['w882173856'],
  trees: [
    // Horse chestnut in the corner of the walls.
    [978.2, -815.9, 11, 7.6, 'Aesculus'],
    [966.6, -797.4, 7.5, 7, 'Prunus'],
    [991.8, -807.2, 5.6, 5, 'Prunus'],
    [998.6, -787.6, 7.5, 6.5, 'Salix'],
    [1012, -782.4, 11.5, 7, 'Fraxinus'],
    // Behind the east path.
    [1036.4, -793.2, 13, 7.5],
    [1036.6, -806, 9, 4.6, 'Cedrus'],
  ],
  walls: [
    ...walls.map(({ name, line, height }): [string, Vec2[], number, number] => [name, line, 0.24, height]),
    ['railing', railing, 0.16, 1.2],
    ['fence', fence, 0.12, 1.7],
    ...hedges.map(({ name, line, depth, height }): [string, Vec2[], number, number] => [
      'hedge-' + name,
      line,
      depth,
      height,
    ]),
  ],
  solids: [
    ...cars.map((car, i): [string, Corners, number] => ['car-' + i, outline(car), 1.45]),
    ...lamps.map(post('lamp', 0.09, 5)),
    ...bollards.map(post('bollard', 0.08, 0.95)),
    ...[airer].map(post('airer', 0.06, 1.7)),
    ...[robinia].map(post('robinia', 0.14, 3)),
  ],
} satisfies PlacePlan
