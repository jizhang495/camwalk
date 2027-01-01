import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Measured along the west faces at Norton and Barton, then away
// from the house. The path between them (w137665448) stays clear.
export const norton = ruler([
  [-1043.7, 648.1],
  [-1045.1, 654.9],
])
export const barton = ruler([
  [-1051.7, 658.4],
  [-1054.2, 669.1],
])
export const seat = norton.at(-3.94, 2.68)
export const seatWidth = 2.61

// Across the short south wall in the recess next to Selwyn Gardens House.
export const toda = ruler([
  [-1056.3, 595],
  [-1053.3, 595.5],
])
export const columns = [0.79, 2.26]
export const out = 0.76
export const bed = toda.at(2.67, 3.24)
export const yews: [at: [number, number], height: number, width: number][] = [
  [toda.at(1.12, 4.76), 4.23, 0.88],
  [norton.at(-6.22, 2.32), 3.65, 0.76],
  [norton.at(-0.82, 2.14), 3.13, 0.58],
]

export default {
  bounds: [-1068, 594, -1041, 674],
  homes: ['w117302487', 'w137260113', 'w24620650', 'w24620676'],
  solids: [
    ['seat', boxAt(seat, norton.yaw(0), seatWidth, 0.58), 0.86],
    ['bed', boxAt(bed, toda.yaw(0), 0.88, 3.42), 0.42],
    ...solids.posts(
      'porch',
      columns.map((x) => toda.at(x, out)),
      0.305,
      2.58
    ),
    ...yews.map(([[x, z], height, width], i): NonNullable<PlacePlan['solids']>[number] => [
      'yew' + i,
      boxAt([x, z], 0, width, width),
      height,
    ]),
  ],
  // The spreading tree over the seat and the smaller, narrow crown
  // between the houses are visible from the two lawns. Sizes estimated.
  trees: [
    [...norton.at(-3.31, 1.82), 5.72, 6.32],
    [...barton.at(-0.94, 0.43), 7.47, 3.91],
  ],
} satisfies PlacePlan
