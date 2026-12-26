import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The four newer houses round the turning head of Coniston Road, with their
// drives and hedges. The models in blocks/ take their corners from here.
//
// The Environment Agency survey flown on 11 December 2019 shows the hedges, the
// open drive before the garage of 9, the way in to 8a and 8b behind a tall hedge
// and the way round to 9a and its garage. Its picture lies 2.1 m east and 2.2 m
// south of the map and was moved back. What the drives are made of, the lawns
// and the kinds of the hedges are estimates. No photograph shows this ground.

/** Corner on the left as seen from the road, and a second point which gives the line of the front. */
export type Plot = { a: Vec2; b: Vec2 }
/** U runs from there to the right and V back from the front, in metres. */
export const spot = ({ a: [x, z], b: [p, q] }: Plot, u: number, v: number): Vec2 => [
  x + (p - x) * u + (q - z) * v,
  z + (q - z) * u - (p - x) * v,
]
/** Plot from the two rear corners on the map, `deep` metres in front of them. */
const before = ([x, z]: Vec2, [p, q]: Vec2, deep: number): Plot => {
  const d = Math.hypot(p - x, q - z)
  const [u, w] = [(p - x) / d, (q - z) / d]
  return { a: [x - w * deep, z + u * deep], b: [x - w * deep + u, z + u * deep + w] }
}
export const nine = before([2016.9, 1650.6], [2028.9, 1654], 10.7)
export const nineA = before([2000.8, 1645], [2015.9, 1649.4], 9.3)
export const eightA = before([2038.6, 1669.1], [2048.2, 1671.6], 9.3)
export const eightB = before([2038.4, 1653.3], [2052.6, 1657.2], 9.6)

/** Walls of 9 with the flat-roofed room beside its low front, which the map leaves out. */
export const nineRing: Vec2[] = (
  [
    [0, 0.3],
    [4.9, 0.3],
    [4.9, 0],
    [12.4, 0],
    [12.4, 3.3],
    [19.4, 3.3],
    [19.4, 10.1],
    [12.4, 10.1],
    [12.4, 10.7],
    [0, 10.7],
  ] satisfies Vec2[]
).map(([u, v]) => spot(nine, u, v))

/** Corners of the conservatory of 9a, from the west end of its wing round to the east end. */
export const glazed: Vec2[] = [
  [5.8, -0.75],
  [5.8, -3.7],
  [7.1, -4.9],
  [8.6, -5],
  [10.1, -3.4],
  [10.2, -0.75],
]
/** Walls of 9a. The map cuts its south-west corner a little short. */
export const nineARing: Vec2[] = (
  [
    [0, 0],
    [4.8, 0],
    [4.8, -0.75],
    ...glazed,
    [10.25, -0.75],
    [10.25, 0],
    [15.6, 0],
    [15.6, 9.3],
    [0, 9.3],
  ] satisfies Vec2[]
).map(([u, v]) => spot(nineA, u, v))

/** Walls of 8b by the survey: a narrower wing to the south and a low part to the east, which the map leaves out. */
export const eightBRing: Vec2[] = (
  [
    [0, 2.6],
    [6.7, 2.6],
    [6.7, 0],
    [13.3, 0],
    [13.3, 5.5],
    [16.4, 5.5],
    [16.4, 10.3],
    [11.2, 10.3],
    [11.2, 9],
    [0, 9],
  ] satisfies Vec2[]
).map(([u, v]) => spot(eightB, u, v))

/** Hedges with their thickness and height. */
export const hedges: [name: string, line: Vec2[], thick: number, high: number][] = [
  // Between the drive of 9 and the way in to 8a and 8b
  [
    'drive',
    [
      [2034.1, 1664.6],
      [2033, 1667],
      [2032.4, 1669.5],
      [2031.7, 1675],
    ],
    1.2,
    2.4,
  ],
  // Before the garden of 9
  [
    'front',
    [
      [2013.8, 1670.4],
      [2018, 1671.1],
      [2023.3, 1670.4],
    ],
    0.9,
    1.4,
  ],
  // Between 9 and 9a
  [
    'side',
    [
      [2012, 1660.4],
      [2010.8, 1665.4],
    ],
    1,
    1.6,
  ],
  // The gardens of Lichfield Road behind the houses
  [
    'back',
    [
      [2000.4, 1640.4],
      [2006.6, 1641.4],
      [2013, 1643.6],
      [2020, 1645],
      [2028, 1647],
      [2036, 1649.2],
    ],
    1.5,
    3.3,
  ],
]

export default {
  bounds: [1997, 1639, 2050, 1681],
  walls: hedges.map(([name, line, thick, high]) => [name, line, thick, high]),
} satisfies PlacePlan
