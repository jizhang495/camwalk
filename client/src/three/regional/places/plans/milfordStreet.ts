import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'

// Milford Street from Sturton Street to Gwydir Street. The public house on the corner stands 2.1 m
// from the mapped line, so the road bends round it. ../milfordStreet.ts draws it.
export const way = 'w50928338'
const axis: Vec2[] = [
  [1561.1, -9.4],
  [1483.6, 8.4],
  [1480.5, 8.6],
]
/** Metres from Sturton Street and to the right of the mapped line, which is the north side. */
export const on = wayFrame(axis)
export const south: Edge = [
  [0, 2.95, 4.43],
  [6, 3.05, 4.5],
  [22, 3.12, 4.68],
  [33, 3.1, 4.6],
  [50, 3.12, 4.7],
  [54.6, 2.9, 4.7],
  [56.6, 1.6, 3.4],
  [58.2, 1.08, 2.08],
  [66, 1.1, 2.12],
  [78, 1.22, 2.26],
  [82.6, 1.6, 2.7],
]
export const north: Edge = [
  [0, 2.95, 4.43],
  [6, 2.95, 4.5],
  [53, 2.95, 4.44],
  [66, 2.95, 4.34],
  [82.6, 2.95, 4.22],
]
export const kerbs = { [-1]: south, 1: north }
export const mouths: Record<-1 | 1, Vec2[]> = {
  [-1]: [
    [0, 4.6],
    [78.8, 82.6],
  ],
  1: [
    [0, 4.6],
    [78.8, 82.6],
  ],
}
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 5, 78.4],
  [1, 5, 11],
  [1, 62, 78.4],
]
export const bays: [side: -1 | 1, from: number, to: number][] = [[1, 11.5, 61]]
/** The row is as in 2019. Paints are illustrative, and each car keeps clear of the doors. */
export const cars = kerbCars(on, kerbs, [
  [1, 17.8, 2],
  [1, 22.5, 5],
  [1, 29.4, 4],
  [1, 41.9, 0],
  [1, 50.6, 3],
  [1, 58.6, 1],
])
/** Black iron post at the corner of 21. */
export const bollard = on(5, 3.35).at
/** Magnolia in the front garden of 21, 3.5 m high. */
export const magnolia = on(6.9, 5.85).at
const post = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]

export default {
  bounds: [1478, -16, 1563, 12],
  ways: [way],
  kerbs: { [way]: kerbs },
  // In the yard behind the public house, in the 2019 height survey.
  trees: [[1508, 17, 10.5, 6]],
  solids: [...carSolids(cars), ['bollard', post(bollard, 0.09), 1], ['magnolia', post(magnolia, 0.1), 2]],
} satisfies PlacePlan
