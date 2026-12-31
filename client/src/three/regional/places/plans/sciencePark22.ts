import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Chord of w688989549 from the corner by w194911589 to the corner
// towards 25. The steps stop at a private podium.
export const origin: Vec2 = [2024.3, -2993.3]
export const turn = Math.atan2(17.6, -42.2)
const c = Math.cos(turn),
  s = Math.sin(turn)
const map = ([x, z]: Vec2): Vec2 => [origin[0] + x * c + z * s, origin[1] - x * s + z * c]

export const level = 1.73
export const left = 18.87,
  right = 29.17
export const markerLine: Vec2[] = [
  [16.9, 9.456],
  [17.78, 10.098],
]
export const edge: Vec2[] = [
  [45.63, 1.01],
  [55.17, 0.43],
]
// Staked young trees in the architect's photograph. Each root starts
// in the terrain underneath the raised planting. Heights are estimates.
export const stems: Vec2[] = [
  [-1.74, 9.26],
  [3.22, 5.18],
  [3.19, 8.45],
  [10.02, 2.16],
  [9.58, 7.61],
  [13.59, 2.42],
  [15.92, 3.31],
  [35.64, 2.45],
  [39.96, 2.46],
  [44.26, 2.5],
]
export const banks = [
  [0.08, left, 14.58, 8.22],
  [right, 45.63, 7.2, 3.14],
]

export default {
  bounds: [1972, -3018, 2032, -2990],
  solids: [
    ['steps', [map([left, 0.22]), map([right, 0.22]), map([right, 6.08]), map([left, 6.08])], level],
    ...banks.map(([a, b, l, r], i): NonNullable<PlacePlan['solids']>[number] => [
      'bank-' + i,
      [map([a, 0]), map([b, 0]), map([b, r]), map([a, l])],
      level,
    ]),
  ],
  walls: [
    ['x004', markerLine.map(map), 0.126, 1.717],
    ['podium', edge.map(map), 0.26, 2.69],
  ],
  trees: stems.map((pt, i) => [
    ...map(pt),
    [6.75, 5.61, 5.35, 5.34, 4.93, 4.53, 4.69, 4.12, 4.26, 4.44][i],
    1.18 + (i % 3) * 0.212,
  ]),
} satisfies PlacePlan
