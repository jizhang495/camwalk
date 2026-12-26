import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'

// Norfolk Street from Staffordshire Street to Gwydir Street. The mapped line runs 0.7 m north of the
// middle between the corrected fronts of 91 to 116, so the kerbs are given here. Homes, cars and lamps
// are in ../../streets/w54624704.ts. ../norfolkStreet.ts draws the road.
export const way = 'w54624704'
export const axis: Vec2[] = [
  [1290.5, -79],
  [1306.2, -75.4],
  [1370.1, -62.8],
  [1383.5, -60.9],
  [1466.3, -52.9],
]
/** Metres from Staffordshire Street and to the right of the mapped line, which is the south side. */
export const on = wayFrame(axis)
export const north: Edge = [
  [0, 2.95, 4.43],
  [99.3, 2.95, 4.43],
  [102, 2.65, 4.6],
  [109.8, 2.15, 4.5],
  [112.6, 2, 4.43],
  [113.2, 1.98, 3.12],
  [121, 1.95, 3.14],
  [150, 1.95, 3.2],
  [173.6, 1.98, 3.27],
  [174, 2.05, 4.43],
  [178, 2.95, 4.43],
]
export const south: Edge = [
  [0, 2.95, 4.43],
  [94, 2.95, 4.4],
  [100, 2.95, 4.36],
  [109, 2.95, 4.18],
  [128.5, 3.05, 4.22],
  [129.4, 3.05, 4.48],
  [136, 3.1, 4.62],
  [173.8, 3.1, 4.62],
  [175, 3.05, 4.43],
  [178, 2.95, 4.43],
]
export const kerbs = { [-1]: north, 1: south }
export const mouths: Record<-1 | 1, Vec2[]> = {
  [-1]: [
    [22.5, 28.5],
    [90.2, 99.3],
    [174, 178],
  ],
  1: [
    [12, 20],
    [56, 64],
    [174.9, 178],
  ],
}
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 100, 173.4],
  [1, 88, 120.5],
]
export const bays: [side: -1 | 1, from: number, to: number][] = [[1, 121, 170]]
/** Sign for the hump, on the lamp beside the Old School. */
export const hump = on(133.3, 3.3).at

/** Boards across the passage between 2 St Matthew's Street and 92. They are an estimate. */
export const passage: Vec2[] = [
  [1400.5, -66.2],
  [1402.3, -65.9],
]
export const passageFloor: Vec2[] = [
  [1400.12, -63.4],
  [1402.1, -63.3],
  [1402.68, -69.15],
  [1400.85, -70.2],
]

export default {
  bounds: [1289, -84, 1468, -48],
  ways: [way],
  kerbs: { [way]: kerbs },
  // The tall tree behind 79 to 87 stands over the roofs in the photograph of April 2020.
  trees: [[1328.5, -44, 15, 9]],
  walls: [['passage', passage, 0.1, 1.8]],
} satisfies PlacePlan
