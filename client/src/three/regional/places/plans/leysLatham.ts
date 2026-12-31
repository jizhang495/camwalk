import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Looking towards Latham Road, +u is to the right. Distance t runs back
// down w4040838 towards the playing fields. Fit the parking bay marks in
// https://www.geograph.org.uk/photo/7559920 (1 August 2023) to a 5.5 m lane.
// Stop short of both junctions. No gate or change to service access.
export const lane = frameAt([41.6, 1470.8], -Math.atan2(33.4, 85.3))
const tree = (u: number, t: number, h: number, w: number): [number, number, number, number] => [
  ...lane(u, t),
  h,
  w,
]
export default {
  bounds: [-24, 1468, 48, 1569],
  walls: [
    ['west', [lane(-2.84, 6.3), lane(-2.84, 77.9)], 0.116, 1.713],
    ['east', [lane(2.84, 76.7), lane(2.84, 6.8)], 0.116, 1.706],
  ],
  // Approximate the clusters on the EA TL4055 last-return profile.
  // The low summer growth above the caps is from the photograph.
  trees: [
    tree(-5.26, 7.75, 12.4, 8.72),
    tree(-5.1, 15.88, 9.63, 8.19),
    tree(-5.55, 24.84, 7.26, 7.14),
    tree(-5.2, 32.27, 8.34, 7.52),
    tree(-4.63, 43.17, 11.86, 11.86),
    tree(-5.86, 49.46, 8.3, 7.9),
    tree(-4.26, 55.32, 10.16, 10.37),
    tree(-5.86, 64.71, 8.7, 9.713),
    tree(-5.48, 71.08, 9.59, 10.23),
    tree(4.46, 9.34, 8.27, 7.96),
    tree(5.54, 14.77, 6.54, 7.58),
    tree(4.39, 33.96, 8.68, 8.49),
    tree(5.69, 43.47, 10.61, 11.15),
    tree(4.16, 51.93, 7.13, 9.77),
    tree(3.99, 61.89, 12.6, 11.31),
    tree(5.15, 67.64, 10.89, 7.6),
    tree(6.85, 80.11, 13.21, 10.46),
    // The high crowns behind the veranda stop short of the return.
    [-8.5, 1541.4, 12.2, 10.75],
    [-1.5, 1541.6, 13.3, 11.14],
    [2.6, 1540.7, 17.3, 11.25],
    [15.2, 1552.1, 9.5, 8.66],
    [20.2, 1554.2, 8.4, 8.1],
    [17.9, 1564.2, 4.4, 4.2],
  ],
} satisfies PlacePlan
