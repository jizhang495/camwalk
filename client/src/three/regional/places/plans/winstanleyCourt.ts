import type { PlacePlan } from '../../places'
import { courtGuards } from '../../winstanleyGround'

// Grounds of the south and east ranges of Winstanley Court. See winstanleyGround.ts for the sources.
export default {
  bounds: [1967, -14, 2042, 46],
  ...courtGuards,
} satisfies PlacePlan
