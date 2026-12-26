import type { PlacePlan } from '../../places'
import { courtGuards } from '../../winstanleyGround'

// Grounds of the south and east ranges of Winstanley Court. See winstanleyGround.ts for the sources.
export default {
  bounds: [1972, -16, 2038, 43],
  // Three short ways end at the mapped wall, inside the porches.
  closed: ['w1007077602', 'w1007077603', 'w1007077605'],
  ...courtGuards,
} satisfies PlacePlan
