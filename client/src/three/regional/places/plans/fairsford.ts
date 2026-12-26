import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Fairsford Place: gardens, railings, lamps and shrubs. Photographs and estimates are in
// ../fairsford.ts. The seven blocks with a model of their own are in blocks/.

/** Metres along a front from its left end, and out from it. */
const from = ([x, z]: Vec2, [p, q]: Vec2) => {
  const d = Math.hypot(p - x, q - z),
    c = (p - x) / d,
    s = (q - z) / d
  return (u: number, v: number): Vec2 => [x + u * c - v * s, z + u * s + v * c]
}
/** The rows from 21 to 16, 5 to 2 and 12 to 9, 22 alone, and both walls of 1. */
export const east = from([1585.1, -174.5], [1595.1, -143.5]),
  west = from([1587.5, -142.3], [1580.3, -165.8]),
  south = from([1610.4, -140.7], [1592.4, -135]),
  alone = from([1582.3, -185.1], [1584.8, -177.7]),
  corner = from([1580.3, -165.8], [1577.5, -173.6]),
  mouth = from([1577.5, -173.6], [1563.7, -169.3])

export const lamps: { at: Vec2; to: Vec2 }[] = [
  { at: east(0.75, 1), to: east(0.75, 3) },
  { at: south(4.72, 1), to: south(4.72, 3) },
]
/** Hoop-topped railings around the front garden of 22. */
export const railing: Vec2[] = [
  alone(4.55, 0.35),
  alone(4.5, 1.9),
  alone(3.3, 3),
  alone(1.5, 4.7),
  alone(0.2, 6.6),
  alone(-0.45, 8.2),
]
export const garden: Vec2[] = [alone(4.6, 0), ...railing.slice(1), alone(-2.4, 8.1), alone(-2.4, 0)]
/** Position beside 22, size and tint. */
export const shrubs: [at: Vec2, size: number, tint: string][] = [
  [alone(3.3, 0.85), 0.9, '#6d8a4a'],
  [alone(1.2, 1), 1.3, '#4f7038'],
  [alone(-0.9, 1.6), 1.9, '#4a6a38'],
  [alone(-0.8, 3.8), 2, '#55743c'],
  [alone(-1.1, 6.2), 1.9, '#4a6a38'],
  [alone(1.1, 3.3), 1.3, '#7c9348'],
  [alone(3.4, 2), 0.7, '#8ea06a'],
  [alone(6.95, 0.95), 1.4, '#6f8f4e'],
]
/** Board fences around the back gardens. */
const back = -14.35,
  unit = 32.57 / 6
export const fences: Vec2[][] = [
  [east(0, -10.6), east(0, back), east(32.57, back), east(32.57, -10.6)],
  ...[1, 2, 3, 4, 5].map((i) => [east(i * unit, -10.6), east(i * unit, back)]),
  [west(0, -9.8), west(0, back), west(24.6, back), west(24.6, -10.3)],
  ...[5.78, 12.39, 18.18].map((u) => [west(u, -9.8), west(u, back)]),
]
export const lawns: Vec2[][] = [
  [east(0, -12), east(32.57, -12), east(32.57, back), east(0, back)],
  [west(0, -11.4), west(24.6, -11.4), west(24.6, back), west(0, back)],
]
export const terraces: Vec2[][] = [
  [east(0, -10.3), east(32.57, -10.3), east(32.57, -12), east(0, -12)],
  [west(0, -9.4), west(24.6, -9.4), west(24.6, -11.4), west(0, -11.4)],
]

/** Block paving from Abbey Walk to the two ends of the lane and to the garages. */
export const paving: Vec2[] = [
  [1562.9, -179.1],
  [1562.6, -169],
  [1577.5, -173.4],
  [1580, -165.7],
  [1587.2, -142.2],
  [1578.3, -139.4],
  [1576.4, -136.4],
  [1577.6, -130.8],
  [1591.1, -135],
  [1592.4, -134.9],
  [1610.4, -140.6],
  [1613.1, -141.7],
  [1617.6, -143.1],
  [1620.2, -143.9],
  [1618.2, -150.6],
  [1616, -157.1],
  [1614, -156.6],
  [1607.7, -154.8],
  [1605.1, -146.8],
  [1595.2, -143.6],
  [1585.2, -174.5],
  [1595.1, -177.6],
  [1600, -178.8],
  [1610.6, -182.2],
  [1609.1, -188.4],
  [1606, -187.5],
  [1597.4, -184.5],
  [1592.2, -180.2],
  [1584.8, -177.8],
  [1582.4, -185.2],
  [1573.9, -182.7],
  [1564, -179.5],
]
/** Ends of the lane and of the garage court. */
export const ends: Vec2[][] = [
  [
    [1621.3, -143.6],
    [1618.6, -150.8],
    [1616.2, -157.2],
  ],
  [
    [1610.75, -182.3],
    [1609.3, -188.5],
    [1606.1, -187.4],
  ],
]

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1561, -190, 1622, -130],
  ways: ['w3987026', 'w3987027', 'w52115629'],
  unraised: ['w3987026', 'w3987027'],
  homes: [
    'w52115627',
    'w52115626',
    'w52115632',
    'w52115621',
    'w52115631',
    'w52115636',
    'w52115635',
    'w52115634',
    'w52115641',
    'w52115642',
    'w52115643',
    'w52115625',
    'w52115640',
  ],
  walls: [
    ['railing', railing, 0.08, 0.95],
    ...fences.map((line, i): [string, Vec2[], number, number] => ['fence-' + i, line, 0.1, 1.7]),
    ...ends.map((line, i): [string, Vec2[], number, number] => ['end-' + i, line, 0.1, 1.8]),
  ],
  solids: [
    ...lamps.map(({ at }, i): [string, ReturnType<typeof square>, number] => [
      'lamp-' + i,
      square(at, 0.08),
      3,
    ]),
    ...shrubs.map(([at, size], i): [string, ReturnType<typeof square>, number] => [
      'shrub-' + i,
      square(at, 0.38 * size),
      size,
    ]),
  ],
  trees: [[...alone(2.3, 2.1), 5.2, 2.4, 'Prunus']],
} satisfies PlacePlan
