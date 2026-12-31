import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'

// The short recess between the school hedge and the gable of 35 Norfolk Street.
export const lamp: Vec2 = [1214.89, -91.941]
export const bin = { at: [1215.406, -91.899] as Vec2, yaw: 2.81516, kind: 1 }

export default {
  bounds: [1213, -94, 1245, -83],
  solids: [
    ['lamp', post(lamp, 0.17), 6.68],
    ['bin', plot(bin.at, bin.yaw, 0.55, 0.65), 1.05],
  ],
} satisfies PlacePlan
