import type { PlacePlan } from '../../places'
import { solids, walls } from '../../brunswickTerracePlan'

// Dwarf walls and ramped party walls before 12 to 24 Brunswick Terrace.
export default {
  bounds: [894, -556, 905, -515],
  walls,
  solids,
} satisfies PlacePlan
