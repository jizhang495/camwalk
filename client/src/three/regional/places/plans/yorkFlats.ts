import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { flats } from '../../yorkMarksPlan'

// Car park of the flats at 46 to 88 York Terrace: block paving from the gate at the end of the
// street to the fronts and on under the building. Photographs and estimates are in ../yorkFlats.ts.
//
// (u, v) is metres along each front and out from it.
const { drive, deep, front: F, south: G } = flats
export const west = (u: number, v: number): Vec2 => F(u, -v),
  south = (u: number, v: number): Vec2 => G(u, -v)

export const paving: Vec2[] = [
  [1594.2, -76.4],
  [1599.2, -76.5],
  [1600.7, -77],
  [1599.5, -81.4],
  south(19.95, -11.3),
  south(19.95, 2.2),
  south(19.95, 1.65),
  south(15.2, 1.65),
  south(15.2, 2.65),
  south(9.4, 2.65),
  south(9.4, 1.5),
  west(drive[1], 0),
  west(drive[1], -deep),
  west(drive[1] + 1.6, -deep - 6),
  west(9, -deep - 6),
  west(9, -deep - 1.2),
  west(drive[0], -deep - 1.2),
  west(drive[0], 0),
  west(drive[0] - 0.6, 5.2),
  west(-1.4, 5.2),
  west(-1.4, 21),
  west(22.4, 21),
  [1592.3, -91.5],
]
/** Clipped shrubs between the bays and the fronts, with a gap before each flight of steps. */
export const hedges: Vec2[][] = [
  [west(-1.2, 4.75), west(4.9, 4.75)],
  [west(7.6, 4.75), west(15.3, 4.75)],
]
/** Tall hedge round the far sides of the car park. */
export const border: Vec2[] = [
  west(-1.9, 5.6),
  west(-1.9, 21.6),
  west(22.8, 21.6),
  [1591.5, -91.3],
  [1592.9, -79.5],
]
/** Low wall of the flats' own brick north of the second flight. */
export const planter: Vec2[] = [west(15.5, 1.5), west(15.5, 5.1)]
export const lamps: Vec2[] = [west(3.4, 5.35), west(14.6, 5.35), south(18.6, 3.1)]
export const shrubs: [at: Vec2, size: number, tint: string][] = [
  [west(1.2, 2.2), 1.6, '#4c6b3a'],
  [west(3.4, 2.6), 1.1, '#7d9150'],
  [west(9.4, 3), 1.2, '#4c6b3a'],
  [west(11.3, 2.8), 1, '#8c9a58'],
  [west(12.7, 3.6), 1.1, '#5d8043'],
  [south(16.4, 1), 0.8, '#6d8a4a'],
]

/** Cars nose in to the hedge, as seen in 2025. Which bays are taken is made up. */
const yaw = Math.atan2(west(0, 0)[0] - west(0, 1)[0], west(0, 0)[1] - west(0, 1)[1])
export const cars = (
  [
    [1.2, 0],
    [3.9, 3],
    [9.3, 4],
    [12, 1],
    [14.7, 2],
  ] as Vec2[]
).map(([u, paint]) => ({
  centre: west(u, 7.75),
  u,
  yaw,
  paint,
  scale: 1 - (paint % 3) * 0.058,
  height: paint % 2 ? 1.05 : 0.982,
}))

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1581, -124, 1629, -76],
  ways: ['w50921049'],
  unraised: ['w50921049'],
  trees: [[...west(14.3, 3.1), 8.5, 3.6, 'Betula']],
  walls: [
    ...hedges.map((line, i): [string, Vec2[], number, number] => ['hedge-' + i, line, 0.7, 1]),
    ['border', border, 0.8, 1.9],
    ['planter', planter, 0.26, 0.9],
  ],
  solids: [
    ...lamps.map((at, i): [string, ReturnType<typeof square>, number] => ['lamp-' + i, square(at, 0.08), 3]),
    ...shrubs
      .filter(([, size]) => size > 0.9)
      .map(([at, size], i): [string, ReturnType<typeof square>, number] => [
        'shrub-' + i,
        square(at, 0.36 * size),
        size,
      ]),
    ...cars.map(({ u, scale, height }, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => {
      const [l, w] = [2.2 * scale, 0.905]
      return [
        'car-' + i,
        [west(u - w, 7.75 - l), west(u + w, 7.75 - l), west(u + w, 7.75 + l), west(u - w, 7.75 + l)],
        1.42 * height,
      ]
    }),
  ],
} satisfies PlacePlan
