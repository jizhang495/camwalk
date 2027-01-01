import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The house beside Luard Road is approached from Hills Road.
// Keep the garden planting behind both public footways.
const yaw = [Math.atan2(7, -2.7), Math.atan2(7.5, -2.8)]
export const atSouth = frameAt([1463.2, 2222.2], yaw[0])
export const atNorth = frameAt([1460.5, 2215.2], yaw[1])
export const atBay = [2.697, 5.221]
export const projection = 0.656
export const halfWidth = 1.961
export const lowBox = [atNorth(1.982, 5.944), atNorth(2.834, 9.214), atNorth(1.948, 11.359)]
export const streetHedge = [atSouth(3.229, 10.738), atNorth(2.312, 11.064)]
export const corner = [atNorth(8.552, 11.17), atNorth(11.337, 10.774), atNorth(11.853, 8.845)]
export const side = [atNorth(11.661, 6.584), atNorth(10.56, -10.039), atNorth(10.27, -17.427)]
export const forecourt = [
  atNorth(1.112, 0.006),
  atNorth(3.498, 0.006),
  atNorth(3.648, 2.552),
  atNorth(6.878, 2.837),
  atNorth(8.302, 0.933),
  atNorth(9.478, 3.82),
  atNorth(8.026, 8.316),
  atNorth(8.023, 13.22),
  atNorth(3.287, 13.168),
  atNorth(3.791, 7.444),
  atNorth(3.016, 4.411),
  atNorth(0.67, 2.372),
]

function bayBase(i: number) {
  const at = i === 0 ? atSouth : atNorth
  return plot(at(atBay[i], (projection - 0.069) / 2), yaw[i], halfWidth * 2, projection + 0.069)
}

export default {
  homes: ['w178351580', 'w178351578'],
  bounds: [1439, 2199, 1478, 2224],
  solids: [
    ['south-gable', bayBase(0), 7.183],
    ['north-gable', bayBase(1), 7.183],
  ],
  walls: [
    ['box', lowBox, 1.156, 1.321],
    ['frontage', streetHedge, 1.224, 2.553],
    ['return', corner, 1.197, 1.482],
    ['luard', side, 1.092, 1.316],
  ],
  trees: [
    [...atSouth(1.771, 9.198), 8.776, 6.531],
    [...atNorth(0.521, 7.082), 6.254, 5.634],
    [...atNorth(3.841, 1.807), 4.827, 3.961],
    [...atNorth(10.327, -3.13), 6.564, 5.823],
    [...atNorth(8.752, -13.425), 5.912, 4.344],
  ],
} satisfies PlacePlan
