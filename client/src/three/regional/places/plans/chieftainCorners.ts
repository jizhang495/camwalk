import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The three-storey stair gable and the four-storey chamfer face each
// other across Circus Drive. Positive offsets face the drive.
// OSM w262206617 and w262226530. Retain the service way w262520976.
export const westYaw = Math.atan2(20.2, -2.2)
export const eastYaw = -Math.atan2(19.9, 2.5)
export const west = frameAt([38.3, -3354], westYaw)
export const east = frameAt([58.9, -3377.7], eastYaw)

// The two west views agree on the blue column and rail ends. Positions
// estimated from the gate lines. Leave both paths to the stair open.
// https://www.rightmove.co.uk/house-prices/details/61f6369b-cd35-4ba8-a5f6-cf731c101fb4
export const driveRail: Vec2[] = [west(0.43, 1.37), west(15.19, 1.37)]
export const wayRail: Vec2[] = [west(22.54, -6.21), west(22.54, -19.64)]
export const lowBed: Vec2[] = [west(18.83, 0.81), west(21.03, -1.38)]

// Blue columns in front of the two corners and near No. 10 Circus Drive.
// Fit the taller columns behind the kerb, clear of the passage to No. 12.
// https://www.rightmove.co.uk/house-prices/details/82077bf0-c194-475d-8e39-438187914781
export const lamps: [string, Vec2, number, number][] = [
  ['blue-lamp', west(24.5, -0.42), westYaw + Math.PI / 2, 5.44],
  ['east-lamp', [67.52, -3382.362], Math.PI + 0.132, 7.82],
  ['circus-lamp', [43.71, -3329.45], westYaw, 7.82],
]

// Sharman Quinney and Radcliffe & Rust both show the clipped return
// over a low brick plinth and a litter bin in front of the chamfer.
export const court: Vec2[] = [east(-2.14, -10.22), east(-2.14, 0), east(-0.68, 1.66), east(9.18, 1.66)]
export const returnBed: Vec2[] = [east(11.36, 1.66), east(17.19, 1.66)]
export const bin = east(-2.31, 1.51)
export const binYaw = eastYaw - Math.PI / 4

export default {
  bounds: [14, -3386, 73, -3328],
  homes: ['w262206617', 'w262226530'],
  walls: [
    ['drive-rail', driveRail, 0.092, 0.907],
    ['way-rail', wayRail, 0.092, 0.907],
    ['stair-bed', lowBed, 0.875, 0.78],
    ['court', court, 0.885, 1.429],
    ['return', returnBed, 0.885, 1.429],
  ],
  solids: [
    ...lamps.map<NonNullable<PlacePlan['solids']>[number]>(([id, point, yaw, h]) => [
      id,
      plot(point, yaw, 0.142, 0.142),
      h,
    ]),
    ['litter-bin', plot(bin, binYaw, 0.527, 0.489), 0.973],
  ],
} satisfies PlacePlan
