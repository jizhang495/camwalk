import type { PlacePlan } from '../../places'
import { field } from './huntingdonStables'

// MD Ecology sheet 27 shows the field gate and short timber return at
// the north corner. The track beyond the gate is private. Preserve both
// closed ranges on w155194951 even where the steel sides are open.
export const endGate = [field(26.72, 21.18), field(26.72, 23.61), field(26.72, 27.12)]

export default {
  bounds: [-2803, -2957, -2780, -2933],
  walls: [['field-gate', endGate, 0.112, 1.33]],
} satisfies PlacePlan
