import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'

// Beds, posts, cars and lamps before the houses of Clara Rackham Street. Fronts are the
// mapped walls with the widths which streets/w860620813.ts adds, from left to right as
// seen from the street. The planting and the charger before 49 and 51 follow a
// photograph of 2025, those before 11 to 17 another and Geograph 7281682 of 13 September
// 2022. Every other pair repeats them.
type Four = [Vec2, Vec2, Vec2, Vec2]
export type Front = [name: string, x: number, z: number, X: number, Z: number, door: 'L' | 'R']

/** A place in front of a house: metres from its left corner, then out from the wall. */
export function before([, x, z, X, Z]: Front, u: number, out: number): Vec2 {
  const d = Math.hypot(X - x, Z - z),
    [s, t] = [(X - x) / d, (Z - z) / d]
  return [x + s * u - t * out, z + t * u + s * out]
}
export const width = ([, x, z, X, Z]: Front) => Math.hypot(X - x, Z - z)

/** Left and right end in metres from the left corner, and its distance from the wall. */
type Bed = [from: number, to: number, out?: number]
/** Houses with planting of their own. That of 1 lies in front of its path. */
const own: Record<string, Bed[]> = {
  1: [
    [-1, 2.55, 1.3],
    [4.35, 5.75, 1.3],
  ],
  19: [
    [0.2, 7.3],
    [9.65, 11.6],
  ],
  21: [[0.6, 5.5]],
  53: [
    [0.2, 5.3],
    [7.5, 8.75],
  ],
}
/** Beds at the foot of the front, clear of the way to the door. */
export function beds(front: Front): Bed[] {
  const w = width(front)
  if (own[front[0]]) return own[front[0]]
  const both: Bed[] = [
    [0.12, 1.3],
    [3.3, w],
  ]
  return front[5] === 'L' ? both : both.map(([a, b]): Bed => [w - b, w - a])
}
const bedDeep = 0.88,
  bedHigh = 0.55
export const bedRing = (f: Front, a: number, b: number, out: number): Four => [
  before(f, a, out),
  before(f, b, out),
  before(f, b, out + bedDeep),
  before(f, a, out + bedDeep),
]
/** A car that stands with its nose to the house, `u` metres from the left corner. */
export type Parked = [front: Front, u: number, paint: number]
export const carOut = 3.7

const square = ([x, z]: Vec2, w: number): Four => [
  [x - w, z - w],
  [x + w, z - w],
  [x + w, z + w],
  [x - w, z + w],
]
/** Grey shed at the end of a garden beside the party wall, in metres from the left corner and out from the wall. */
export type Garden = [front: Front, end: number]
export function shed([front, end]: Garden): { u: number; out: number; wide: number; deep: number } {
  const wide = 1.8,
    deep = 1.25
  const u = front[5] === 'L' ? width(front) - 0.12 - wide / 2 : 0.12 + wide / 2
  return { u, out: -(end - 0.14 - deep / 2), wide, deep }
}
export const shedHigh = 1.95
export const chargerOut = 1.08
/** What stops a walker: beds, chargers and lamps, made from what ../places draws. */
export const solids = (
  fronts: Front[],
  chargers: Front[],
  lamps: Vec2[],
  gardens: Garden[],
  cars: Parked[] = []
): NonNullable<PlacePlan['solids']> => [
  ...gardens.map((g): NonNullable<PlacePlan['solids']>[number] => {
    const { u, out, wide, deep } = shed(g),
      f = g[0]
    return [
      'shed-' + f[0],
      [
        before(f, u - wide / 2, out - deep / 2),
        before(f, u + wide / 2, out - deep / 2),
        before(f, u + wide / 2, out + deep / 2),
        before(f, u - wide / 2, out + deep / 2),
      ],
      shedHigh,
    ]
  }),
  ...cars.map(([f, u], i): NonNullable<PlacePlan['solids']>[number] => [
    'car-' + i,
    [
      before(f, u - 0.91, carOut - 2.2),
      before(f, u + 0.91, carOut - 2.2),
      before(f, u + 0.91, carOut + 2.2),
      before(f, u - 0.91, carOut + 2.2),
    ],
    1.46,
  ]),
  ...fronts.flatMap((f) =>
    beds(f).map(([a, b, out = 0], i): NonNullable<PlacePlan['solids']>[number] => [
      `bed-${f[0]}-${i}`,
      bedRing(f, a, b, out),
      bedHigh,
    ])
  ),
  ...chargers.map((f): NonNullable<PlacePlan['solids']>[number] => [
    'charger-' + f[0],
    square(before(f, width(f), chargerOut), 0.11),
    1.25,
  ]),
  ...lamps.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, square(p, 0.09), 3]),
]
