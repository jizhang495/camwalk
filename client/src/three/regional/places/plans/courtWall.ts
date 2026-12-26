import type { PlacePlan } from '../../places'
import { courtGate, courtRailHigh, courtWall } from '../../tramYardPlan'

// The wall of the garden south of Garden Court, and the footways of Adam and Eve Street.
export default {
  bounds: [970, -62, 1037, 14],
  walls: [
    ['wall', courtWall, 0.24, courtRailHigh],
    ['gate', courtGate, 0.08, courtRailHigh],
  ],
} satisfies PlacePlan
