import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// As in the street plan, the front of each house is seen from the
// approach. Positive offsets from these lines point out to the road.
export const path = ruler([
  [-1238.4, 491.5],
  [-1248.4, 489.3],
])
export const porch = ruler([
  [-1250.6, 489.2],
  [-1262, 487],
])
export const bend = ruler([
  [-1219.7, 524.9],
  [-1223.3, 524.1],
])
const b = bend.at,
  p = porch.at

// Both photographs of the east lawn show the same low trampoline.
// Guard the waist and ends separately to follow the oval, and keep
// the path from the kitchen door alongside it clear.
export const mat = path.at(6.428, -13.66)
export const tea = b(-1.588, -11.451)
export const tank = b(3.693, -9.255)
export const pump = b(-1.534, -16.892)
const matSide = (u: number) => boxAt(path.at(6.428 + u, -13.66), path.yaw(0), 0.693, 2.096)

export default {
  bounds: [-1265.7, 482.2, -1211.72, 546.1],
  homes: ['w176193815', 'w176193814', 'w192964748'],
  walls: [
    ['porch-left', [p(-0.745, 3.201), p(2.23, 3.075)], 0.478, 1.176],
    ['porch-right', [p(3.536, 3.046), p(12.796, 2.803)], 0.478, 1.176],
    ['end', [p(12.796, 2.803), p(12.943, 0.117)], 0.478, 1.205],
    ['lane', [b(5.994, 9.963), b(5.716, 5.632), b(4.742, 3.346)], 0.539, 1.524],
    ['lawn', [b(4.678, -0.229), b(4.741, -4.739), b(5.639, -8.397), b(5.246, -18.623)], 0.621, 1.763],
    ['panel', [b(-5.824, -7.337), b(-6.619, -17.743)], 0.114, 1.839],
  ],
  solids: [
    ['oval', boxAt(mat, path.yaw(0), 3.374, 3.054), 0.602],
    ['oval-east', matSide(-1.99), 0.602],
    ['oval-west', matSide(1.99), 0.602],
    ['patio', boxAt(tea, bend.yaw(0), 1.917, 1.745), 0.931],
    ['tubs', boxAt(tank, bend.yaw(0), 1.019, 0.536), 0.891],
    ...solids.posts('pump', [pump], 0.635, 1.04),
  ],
  // House and tree heights use the EA 1 m returns of 11 December
  // 2019. Position the small standards on the lawn side of the clipped
  // hedges, allowing for growth and for winter gaps in the crowns.
  trees: [
    // The two higher crowns lie between the footway and carriageway.
    [...path.at(6.314, 6.906), 6.216, 5.166],
    [...path.at(13.113, 6.613), 5.715, 4.521],
    [...path.at(1.201, 2.968), 4.473, 3.371],
    [...path.at(8.806, 2.683), 4.675, 3.246],
    [...porch.at(1.351, 2.581), 4.058, 3.171],
    [...b(2.152, 8.456), 4.187, 2.515],
    [...b(3.297, -14.182), 10.549, 3.864],
  ],
} satisfies PlacePlan
