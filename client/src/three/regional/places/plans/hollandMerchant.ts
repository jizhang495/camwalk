import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// The boundary sign at 79 Victoria Road is perpendicular to the frontage
// of w136615543. Stop it short of the marked pavement w128363755.
export const centre: Vec2 = [86.344, -1239.977]
export const yaw = Math.atan2(5.2, 1.3)
export const width = 1.476

export default {
  bounds: [85, -1241, 87, -1239],
  solids: [['board', plot(centre, yaw, width, 0.089), 1.632]],
} satisfies PlacePlan
