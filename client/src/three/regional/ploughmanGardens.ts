import type { Vec2 } from '../../geo'
import { offset, parked, type Edge, type Quad, type Yard } from './yardPlan'

export type Plot = [
  id: string,
  number: number,
  face: number,
  roof: 'gable' | 'flat' | 'semi',
  rightDoor: boolean,
  detached: boolean,
]
export const plots: Plot[] = [
  ['w650349235', 1, 1, 'flat', true, true],
  ['w650349233', 2, 1, 'flat', true, false],
  ['w860629777', 3, 1, 'flat', false, false],
  ['w860629780', 4, 1, 'flat', false, false],
  ['w650349236', 5, 1, 'flat', true, false],
  ['w650349234', 6, 1, 'flat', true, false],
  ['w650349242', 7, 2, 'gable', true, true],
  ['w860629779', 8, 1, 'flat', false, false],
  ['w860629739', 9, 2, 'gable', true, true],
  ['w650349237', 10, 1, 'flat', true, false],
  ['w860629738', 11, 2, 'gable', true, true],
  ['w860629778', 12, 1, 'flat', false, false],
  ['w860629737', 13, 2, 'gable', true, true],
  ['w860629744', 14, 0, 'semi', true, false],
  ['w860629736', 15, 2, 'gable', true, true],
  ['w650349238', 16, 0, 'semi', false, false],
  ['w860629729', 17, 2, 'flat', false, false],
  ['w860629742', 18, 0, 'semi', true, false],
  ['w860629730', 19, 2, 'flat', true, false],
  ['w860629743', 20, 0, 'semi', false, false],
  ['w860629735', 21, 2, 'gable', false, true],
  ['w860629741', 22, 0, 'semi', true, true],
  ['w860629734', 23, 2, 'gable', false, true],
  ['w860629745', 24, 0, 'gable', true, true],
  ['w860629733', 25, 2, 'gable', false, true],
  ['w650349230', 26, 0, 'gable', false, true],
  ['w860629732', 27, 2, 'gable', false, true],
  ['w860629814', 28, 0, 'semi', true, false],
  ['w860629731', 29, 2, 'gable', false, true],
  ['w694358298', 30, 0, 'semi', false, false],
  ['w860629812', 32, 0, 'semi', true, false],
  ['w860629813', 34, 0, 'semi', false, false],
  ['w650349229', 36, 0, 'gable', false, true],
]
export const utility = 'w1035203107'

// The upper rooms bridge garage doors without public passages. Surveyed
// offsets vary at the bend. Paint and collision use these exact returns.
export type Link = { n: number; ring: Quad; roof?: 'flat' | 'hip' }
export const links: Link[] = [
  {
    n: 7,
    roof: 'hip',
    ring: [
      [-876.691, 4050.934],
      [-877.68, 4054.281],
      [-871.442, 4056.073],
      [-870.467, 4052.773],
    ],
  },
  {
    n: 9,
    ring: [
      [-878.799, 4058.702],
      [-879.899, 4061.602],
      [-873.625, 4063.338],
      [-872.525, 4060.438],
    ],
  },
  {
    n: 11,
    ring: [
      [-881.203, 4065.903],
      [-882.303, 4069.703],
      [-876.056, 4071.498],
      [-874.956, 4067.698],
    ],
  },
  {
    n: 13,
    ring: [
      [-883.331, 4074.121],
      [-884.14, 4077.65],
      [-878.113, 4079.381],
      [-877.288, 4075.793],
    ],
  },
  {
    n: 15,
    ring: [
      [-885.532, 4081.895],
      [-886.832, 4084.895],
      [-880.517, 4086.709],
      [-879.217, 4083.709],
    ],
  },
  {
    n: 17,
    roof: 'flat',
    ring: [
      [-888.172, 4089.227],
      [-889.037, 4093.132],
      [-884.058, 4094.942],
      [-883.065, 4090.639],
    ],
  },
  {
    n: 19,
    roof: 'flat',
    ring: [
      [-891.939, 4100.919],
      [-893.239, 4104.119],
      [-888.211, 4105.922],
      [-886.912, 4102.724],
    ],
  },
  {
    n: 21,
    ring: [
      [-894.475, 4108.481],
      [-895.075, 4111.581],
      [-889.398, 4113.679],
      [-888.798, 4110.579],
    ],
  },
  {
    n: 23,
    ring: [
      [-896.648, 4115.859],
      [-897.558, 4119.387],
      [-891.682, 4121.559],
      [-890.751, 4117.974],
    ],
  },
  {
    n: 25,
    ring: [
      [-900.094, 4123.319],
      [-901.794, 4126.219],
      [-895.897, 4128.335],
      [-894.197, 4125.435],
    ],
  },
  {
    n: 27,
    ring: [
      [-902.603, 4130.697],
      [-904.903, 4137.197],
      [-898.862, 4139.429],
      [-896.562, 4132.929],
    ],
  },
]

type Point = (s: number, r: number) => Vec2
const axis =
  (a: Vec2, b: Vec2): Point =>
  (s, r) =>
    offset([a, b], s, r)
const cross = axis([-936.8, 4009.9], [-859.9, 4031.8])
const head = axis([-889.4, 4059.3], [-900.3, 4096.3])
const lower = axis([-900.3, 4096.3], [-921.5, 4156.5])
const edges: Edge[] = []
const shrubs: NonNullable<Yard['shrubs']> = []
const paving: NonNullable<Yard['paving']> = []
const stone = 'herringbone:#c2b3a1'
const apricot = 'herringbone:#b98269'
const soil = 'aggregate:#886f4e'
function strip(p: Point, a: number, b: number, l: number, r: number, finish: string, y = -0.032) {
  paving.push({ ring: [p(a, l), p(b, l), p(b, r), p(a, r)], finish, y })
}
function boards(a: Vec2, b: Vec2, h = 1.782) {
  edges.push({ kind: 'board', line: [a, b], height: h, tint: '#877255' })
}

// Only the back paths and approximate lengths of the enclosed plots
// can be inferred here. Keep clear of the Porter Road cross streets.
function gardens(p: Point, parties: number[], rears: number[], end: number) {
  const side = Math.sign(end)
  for (const [i, t] of parties.entries()) {
    const next = parties[i + 1]
    const r = rears[i] ?? rears[i - 1]
    const start = side * Math.max(Math.abs(rears[i - 1] ?? r), Math.abs(r))
    boards(p(t, start), p(t, end), 1.684 + (i % 3) * 0.072)
    if (next === undefined) break
    boards(p(t, end), p(next, end), 1.739)
    strip(p, t + 0.043, next - 0.044, r, end - side * 0.061, 'grass:#7f9255')
    strip(p, t + 0.214, next - 0.218, r, r + side * (i % 2 ? 1.782 : 2.014), 'flags:#b6ad9e', -0.018)
    shrubs.push([...p(next - 0.623, end - side * 0.661), i % 3 ? 0.637 : 0.826, i % 2 ? '#5c7f3b' : '#7c8e40'])
  }
}

// The two gabled runs meet at a pair with flat roofs. Block paving
// extends all the way to the set-back garage doors, except for the
// narrow beds immediately below the study windows.
function gables() {
  strip(head, -11.603, 28.392, -4.074, -6.537, 'herringbone:#b7aea3')
  strip(lower, -6.701, 44.941, -4.074, -6.409, stone)
  for (const {
    n,
    ring: [a, b],
  } of links) {
    const p = n <= 15 ? head : lower
    const centre = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const end = p(0, -4.091),
      dir = p(1, -4.091)
    const s = (centre[0] - end[0]) * (dir[0] - end[0]) + (centre[1] - end[1]) * (dir[1] - end[1])
    const half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
    paving.push({
      ring: [p(s - half, -4.091), p(s + half, -4.091), b, a],
      finish: n === 7 ? 'herringbone:#acaea4' : stone,
      y: -0.021,
    })
  }
  for (const [p, centres] of [
    [head, [-6.351, 1.095, 9.319, 17.575, 25.271]],
    [lower, [-4.012, -1.293, 8.151, 15.731, 23.935, 31.639, 43.136]],
  ] as const) {
    for (const [i, s] of centres.entries()) {
      strip(p, s - 1.026, s + 1.034, -4.323, -6.718, soil, -0.017)
      for (const [u, v] of [
        [-0.445, -4.893],
        [0.431, -4.824],
        [0.284, -5.389],
        [-0.374, -5.851],
        [0.433, -6.123],
      ]) {
        const red = p === head && i === 4 && v < -5 && u > 0
        const gold = p === lower && i < 3
        const tallest = p === head && (i === 0 || i === 4) && v < -5.2
        shrubs.push([
          ...p(s + u, v),
          red ? 1.23 : tallest ? 1.087 : 0.679 + 0.104 * (i % 3),
          red ? '#af5236' : gold || tallest ? '#a5ab3f' : i % 2 ? '#8b973c' : '#6e883e',
        ])
      }
    }
  }
  gardens(
    head,
    [-11.388, -1.712, 6.053, 14.131, 22.263, 30.222],
    [-17.172, -16.647, -16.754, -17.071, -16.827],
    -24.691
  )
  gardens(
    lower,
    [-7.904, -2.571, 3.307, 11.136, 18.893, 27.061, 36.734, 45.166],
    [-15.307, -15.221, -16.411, -16.791, -17.032, -16.312, -16.279],
    -24.418
  )
}

function west() {
  strip(head, -7.892, 19.136, 4.09, 9.572, apricot)
  strip(head, 19.136, 21.926, 4.09, 14.27, stone)
  strip(head, 21.926, 29.196, 4.09, 5.476, stone)
  strip(lower, 4.032, 10.332, 4.09, 6.467, stone)
  strip(lower, 10.332, 35.349, 4.09, 9.238, apricot)
  strip(lower, 35.349, 40.824, 4.09, 6.274, stone)
  for (const [p, positions] of [
    [head, [-2.377, 8.259]],
    [lower, [16.665, 27.931]],
  ] as const) {
    for (const t of positions) {
      strip(p, t - 0.682, t + 0.681, 4.284, 8.818, soil, -0.019)
      edges.push({
        kind: 'privet',
        line: [p(t, 4.654), p(t, 8.287)],
        height: 0.666,
        tint: '#667637',
        depth: 0.782,
      })
      for (const z of [6.814, 7.785, 8.342]) shrubs.push([...p(t + 0.451, z), 0.649, '#75813d'])
    }
  }
  // A gravel strip and a closed gate sit between 30 and 32.
  strip(lower, 21.249, 23.397, 4.104, 13.667, 'aggregate:#c7a580', -0.016)
  boards(lower(21.196, 12.713), lower(23.631, 12.713))
  boards(lower(32.606, 11.436), lower(35.875, 11.436))
  boards(head(2.254, 11.986), head(3.704, 11.986))
  boards(head(12.887, 11.713), head(14.309, 11.713))
  boards(head(19.009, 12.932), head(22.229, 12.932))
  gardens(
    head,
    [-7.92, -2.274, 3.146, 8.394, 13.721, 20.672, 27.197],
    [17.568, 17.58, 17.791, 17.711, 17.836, 14.693],
    23.859
  )
  gardens(
    lower,
    [4.431, 10.967, 16.87, 22.547, 28.163, 34.304, 40.756],
    [15.319, 16.855, 16.788, 16.762, 16.717, 13.967],
    22.233
  )
}

function north() {
  for (const [a, b] of [
    [7.686, 20.196],
    [22.097, 35.126],
    [39.017, 50.912],
    [65.812, 77.311],
    [78.663, 85.763],
  ]) {
    strip(cross, a, b, 4.13, 5.989, stone)
    if (b < 70) strip(cross, b, b + 1.831, 4.151, 12.941, 'aggregate:#bca17c')
    for (const u of [a + 1.071, b - 0.947]) shrubs.push([...cross(u, 4.576), 0.46, '#879b44'])
  }
  gardens(
    cross,
    [7.891, 14.16, 21.443, 29.137, 37.506, 44.799, 50.921],
    [13.317, 13.102, 13.43, 13.298, 13.199, 13.052],
    20.342
  )
  gardens(cross, [65.742, 71.635, 77.922, 85.687], [13.47, 13.288, 13.748], 20.771)
}

gables()
west()
north()
export const homes: Yard = {
  paving,
  edges,
  shrubs,
  sheds: [
    {
      at: lower(24.316, 20.793),
      yaw: Math.atan2(60.2, 21.2),
      size: [1.691, 1.493, 1.846, 2.171],
      walls: 'matte:#947352',
      roof: 'metal:#69706d',
      door: '#86664a',
    },
  ],
  cars: [
    parked(lower(3.294, -6.828), lower(3.29, -3), 2, 0.938),
    parked(lower(20.274, 6.614), lower(20.278, 3), 3, 0.936),
  ],
  bins: [
    [...head(19.495, 11.794), -0.24, '#434744'],
    [...lower(23.07, 11.688), -0.34, '#455849'],
    [...lower(26.748, 21.635), Math.atan2(60.2, 21.2), '#424b4c'],
  ],
}
