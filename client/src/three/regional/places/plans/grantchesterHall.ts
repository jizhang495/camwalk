import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// The Reading Room faces High Street. +X is towards Vicarage Drive.
// The hall is skewed slightly from the cottage. Measure along its west
// wall from the north end (by the stage) to the service wing at the rear.
export const front: Vec2 = [-1627.95, 2635.505]
export const porchYaw = Math.atan2(1.73, -6.42)
export const room = frameAt(front, porchYaw)
export const stageEnd: Vec2 = [-1629.825, 2642.195]
export const hallYaw = Math.atan2(-6.04, 19.25)
export const hall = frameAt(stageEnd, hallYaw)

// John Sutton, 24 April 2021. https://www.geograph.org.uk/photo/6816798
// and https://www.geograph.org.uk/photo/6816807. Leave an opening past the
// tall hedge at the entrance to the hall. Low rail beside the ramp.
export const rail = [hall(-5.9, 0.22), hall(-5.9, 6.3)]
export const privet = [hall(-6.18, 6.13), hall(-6.51, 12.4), hall(-6.72, 16.43)]
export const rear = [hall(-6.91, 18.86), hall(-7.13, 20.51)]
export const gardenWall = [rear[1], hall(-7.19, 21.77), hall(-7.41, 23.87)]
// Preserve the two breaks opposite the public hall ramp. The TL4055
// returns show stems outside the drive on either side of these gaps.
export const bank: Vec2[] = [
  [-1636.57, 2627.68],
  [-1637.16, 2630.18],
  [-1638.92, 2633.16],
]
export const low: Vec2[] = [
  [-1641, 2638.63],
  [-1642.16, 2641.2],
]
export const bend: Vec2[] = [
  [-1643.88, 2647.76],
  [-1645.87, 2652.35],
  [-1646.8, 2654.22],
  [-1647.82, 2655.37],
]
export const boundary = [room(-3.48, 0.76), room(-3.48, 5.78)]
export const pole = room(-3.16, 5.83)
export const lamp = room(10.48, 7.23)
export const plate = room(9.72, 7.06)
export const tree = room(1.76, 3.17)

export default {
  bounds: [-1649, 2622, -1621, 2663],
  homes: ['w179316473'],
  trees: [
    [...tree, 6.95, 4.06],
    [-1642.91, 2642.17, 10.94, 8.01],
    [-1646.21, 2650.46, 9.54, 6.88],
  ],
  walls: [
    ['rail', rail, 0.1, 0.89],
    ['privet', privet, 0.83, 2.28],
    ['rear', rear, 0.88, 1.53],
    ['garden', boundary, 0.23, 0.44],
    ['back', gardenWall, 0.29, 1.59],
    ['bank', bank, 1.69, 1.62],
    ['low', low, 1.17, 1.15],
    ['bend', bend, 1.01, 2.17],
  ],
  solids: [
    ['post', post(pole, 0.19), 7.8],
    ['lamp', post(lamp, 0.13), 5.86],
    ['name', plot(plate, porchYaw, 1.03, 0.12), 0.8],
    ['porch-left', plot(room(-0.695, 0.255), porchYaw, 0.28, 0.51), 2.07],
    ['porch-right', plot(room(0.695, 0.255), porchYaw, 0.28, 0.51), 2.07],
    // The surveyed outline includes the western return but misses the
    // adjoining kitchen on page 2 of the parish hall guide.
    ['kitchen', plot(hall(0.94, 15.96), hallYaw, 6.94, 2.94), 3.58],
  ],
} satisfies PlacePlan
