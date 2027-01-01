import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// This fence is on the field side of the track across Manor Farm.
// The junction with w108883399 falls outside its southern end.
// https://www.geograph.org.uk/photo/5234302
export const south: Vec2[] = [
  [-1518.245, 2859.475],
  [-1514.569, 2857.127],
  [-1509.47, 2850.74],
  [-1504.361, 2846.482],
]
export const gate: Vec2[] = [south[3], [-1502.39, 2844.807]]
export const north: Vec2[] = [gate[1], [-1497.84, 2840.557]]
export default {
  bounds: [-1520, 2839, -1496, 2861],
  walls: [
    ['rails-south', south, 0.146, 1.116],
    ['gate', gate, 0.193, 1.22],
    ['rails-north', north, 0.146, 1.116],
  ],
} satisfies PlacePlan
