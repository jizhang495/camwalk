import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Looking northwest from Fenner's Lawn, John Sutton, 13 April 2022,
// https://www.geograph.org.uk/photo/7145992. Metres along Gresham Road
// from the bend at w3128570 point 3, then right towards the flats.
export const yaw = Math.atan2(41.5, -33.8)
export const at = frameAt([865.8, 489.4], yaw)
export const axis = [at(0, 0), at(1, 0)]

// Immediately behind the raised walk. Keep the existing gap in the
// beech, all the stems in fenners.ts and both door approaches clear.
export const machine = at(-30.51, 6.48)
export const bin = at(-31.56, 6.41)
export const grille = at(-11.68, -6.34)
export const wall = [at(-19.9, -6.34), at(-10.05, -6.34)]

// Inferred approach from the opening beside the bin to the path of
// w108047436, edge 2. The door sits at 3.5 of six bays on this wall.
// Meet the south edge of its 1.35 m path at the two inland corners.
export const approach = [
  at(-33.87, 6.84),
  at(-32.52, 6.84),
  at(-32.52, 8.06),
  at(-30.12, 9.76),
  at(-28.458, 9.76),
  at(-28.291, 11.11),
  at(-30.55, 11.11),
  at(-33.87, 8.76),
]

export default {
  bounds: [865, 487, 900, 521],
  walls: [['vent', wall, 0.21, 2.02]],
  solids: [
    ['machine', plot(machine, yaw, 0.34, 0.39), 1.67],
    ['bin', plot(bin, yaw, 0.44, 0.36), 0.89],
  ],
  trees: [
    // Two stems visible over the clipped hedge in April. No matching
    // crown peaks in the winter EA data. Sizes estimated against the
    // three storeys of w108047436, without modelling seasonal blossom.
    [...at(-26, 9.1), 8.8, 7.4],
    [...at(-17.9, 9.79), 7.1, 6],
    // Farther along the lawn, exact EA 1 m DSM minus DTM returns.
    // Widths in leaf and the trunk positions beneath them are inferred.
    [875.759, 485.681, 10.021, 7.2],
    [869.908, 480.506, 7.837, 5.7],
  ],
} satisfies PlacePlan
