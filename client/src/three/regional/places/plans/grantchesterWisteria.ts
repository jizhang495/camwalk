import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D04 B803, No. 44 High Street. Work north from the south-east corner
// of w179316474. The projecting gable and box bay stand in the garden.
// https://www.geograph.org.uk/photo/7565275 (11 August 2023)
export const yaw = Math.atan2(15.7, -1)
export const at = frameAt([-1540.9, 2768.5], yaw)
export const wing = { x: 10.15, half: 2.08, out: 0.87 }
export const bay = { x: 3.69, w: 2.48, out: 0.63 }

// Keep the wicket closed. The two returns finish inside this plot, well
// short of the permissive churchyard path and the drive to the north.
export const centre = at(4.61, 7.85)
export const angle = yaw + 0.22
const wicket = frameAt(centre, angle)
export const gate = [wicket(-0.69, 0), wicket(0.69, 0)]
export const south = [at(-2.04, -0.6), at(-2.04, 5.46), at(-0.37, 7.55), gate[0]]
export const north = [gate[1], at(8.6, 6.31), at(13.1, 4.77), at(16.17, 3.92)]

export default {
  bounds: [-1545, 2751, -1531, 2772],
  homes: ['w179316474'],
  walls: [
    ['south', south, 0.76, 1.16],
    ['north', north, 0.78, 1.19],
    ['wicket', gate, 0.125, 1.25],
  ],
  solids: [
    ['gable', plot(at(wing.x, wing.out / 2), yaw, wing.half * 2, wing.out), 4.54],
    ['bay', plot(at(bay.x, bay.out / 2), yaw, bay.w, bay.out), 2.33],
  ],
} satisfies PlacePlan
