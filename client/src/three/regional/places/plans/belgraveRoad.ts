import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'
import { offset, type Quad } from '../../yardPlan'

// Belgrave Road. For its first 35 m the mapped line runs up to 3 m too far to the east,
// close to the side wall of 263 Mill Road. The kerbs are drawn midway between the buildings on
// both sides, as in https://www.geograph.org.uk/photo/6239868 (17 August 2019) and
// https://www.geograph.org.uk/photo/6927552 (3 October 2020). The width of the road there is
// an estimate. Yellow lines and the broken edge of the parking bays follow the same pictures and
// https://www.geograph.org.uk/photo/6298552 (17 October 2019). Where they end is read by eye.
// Cars, lamps and poles are in streets/w3959609.ts with the homes.
// The brick store with blue doors before the gable of No. 1 and the low white garage beside No. 2
// stand in both photographs from Mill Road. The Environment Agency 1 m height survey of 11 December
// 2019 has the store 8 m long and 2.9 m high and the garage about 2 m high, 3.5 m behind the pavement.

/** Metres along the way, to the kerb and to the back of the pavement, on the left (-1) and right. */
export const kerbs: Record<string, Record<-1 | 1, Edge>> = {
  w3959609: {
    // West
    [-1]: [
      [0, 2.95, 4.6],
      [2.4, 5.1, 6.9],
      [9.4, 5.1, 6.9],
      [26, 3.25, 5.2],
      [27.4, 3.15, 4.6],
      [34.5, 3.1, 4.6],
      [40, 2.95, 4.6],
      [149.9, 2.95, 4.6],
    ],
    // East. The side wall and the yard of 263 Mill Road, then the front gardens from No. 2.
    1: [
      [0, 2.95, 4.6],
      [4, 0.2, 1.25],
      [13, 0.2, 1.25],
      [21.2, 0.5, 1.5],
      [34.2, 0.9, 1.9],
      [38, 2.95, 4.6],
      [149.9, 2.95, 4.6],
    ],
  },
}

/** Where Mill Road, the lane to the Old Bakery and St Philip's Road leave no kerb. */
export const mouths: Record<-1 | 1, Vec2[]> = {
  [-1]: [
    [0, 5],
    [68.9, 72.1],
    [145.3, 149.9],
  ],
  1: [
    [0, 5],
    [145.3, 149.9],
  ],
}
/** The dropped kerb before the archway of No. 35, and that before the garage beside No. 2. */
export const drives: Vec2[] = [[119.9, 122.9]]
export const eastDrives: Vec2[] = [[35, 38.3]]
/** The way under it, as far as the walls on both sides. Its surface is an estimate. */
export const archway: Vec2 = [119.75, 123.65]

/** The brick table across the mouth, from one distance to another. */
export const table: Vec2 = [11.2, 14.6]

const axis: Vec2[] = [
  [2206.1, 763.7],
  [2250.1, 625.5],
]
/** Metres from Mill Road, then to the right of the way, which is east. */
export const at = (s: number, r: number): Vec2 => offset(axis, s, r)
export { axis }
export const store = { from: 18.7, to: 27, near: -7.02, far: -10.9, high: 2.85 }
export const garage = { from: 35.1, to: 38.2, near: 5.3, far: 10.2, high: 2.15 }
/** Brick piers on both sides of the drive to the garage. */
export const piers: Vec2[] = [at(34.55, 2.75), at(38.5, 4.85)]
/** Boards at the back of the pavement beside the yard of 263 Mill Road. */
export const boards: Vec2[] = [at(25.9, 1.95), at(33.4, 2.1), at(34.4, 2.65)]
const box = ({ from, to, near, far }: Omit<typeof store, 'high'>): Quad => [at(from, near), at(to, near), at(to, far), at(from, far)]

type Run = [side: -1 | 1, from: number, to: number]
export const lines: Run[] = [
  [-1, 5, 16.5],
  [1, 5, 34],
  [-1, 117, 124],
  [-1, 139.5, 145.3],
  [1, 137, 145.3],
]
export const bays: Run[] = [
  [-1, 17.5, 68],
  [-1, 73, 116.5],
  [-1, 124.5, 139],
  [1, 39, 136],
]

export default {
  bounds: [2200, 726, 2229, 746],
  ways: Object.keys(kerbs),
  kerbs,
  walls: [['boards', boards, 0.1, 1.7]],
  solids: [
    ['store', box(store), store.high],
    ['garage', box(garage), garage.high],
    ...piers.map(([x, z], i): [string, Quad, number] => [
      'pier-' + i,
      [
        [x - 0.2, z - 0.2],
        [x + 0.2, z - 0.2],
        [x + 0.2, z + 0.2],
        [x - 0.2, z + 0.2],
      ],
      1.35,
    ]),
  ],
} satisfies PlacePlan
