import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// Along the two south walls from the left. Positive out is towards Barton Road.
export const chadwick = (u: number, out: number) =>
  offset(
    [
      [-1092.4, 727.9],
      [-1076.7, 732.7],
    ],
    u,
    out
  )
export const wei = (u: number, out: number) =>
  offset(
    [
      [-1071, 734.7],
      [-1057.9, 738.9],
    ],
    u,
    out
  )
export const hedge40 = [wei(1.55, 9.38), wei(13.7, 9.62)]
export const postSpace = 0.76
export const projection = 0.88

export default {
  bounds: [-1091, 728, -1057, 749],
  homes: ['w117302165', 'w192972948'],
  solids: [
    ...solids.posts(
      'porch',
      [-postSpace, postSpace].flatMap((dx) => [chadwick(7.505 + dx, projection), wei(6.88 + dx, projection)]),
      0.08,
      2.43
    ),
  ],
  walls: [['front-40', hedge40, 0.64, 0.82]],
  // The 2019 survey puts two tall crowns at the east of the lawn.
  // Estimate the smaller tree overhanging the drive from the guide
  // and the 4–5 m returns by the hedge. Keep its trunk off the cycleway.
  trees: [
    [...wei(4.6, 8.61), 5.45, 6.05],
    [...wei(14.4, 4.75), 6.4, 4.7],
    [...wei(14.6, 8.92), 9.6, 6.8],
  ],
} satisfies PlacePlan
