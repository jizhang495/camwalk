import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Distance north along the east wall of the college range and out into Lee Court.
export const lee = ruler([
  [-1085.5, 636.1],
  [-1078.8, 597.2],
])

export default {
  bounds: [-1097, 595, -1074, 638],
} satisfies PlacePlan
