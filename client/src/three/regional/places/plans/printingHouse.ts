import type { PlacePlan } from '../../places'

// The two large employment sites have their own private access drives.
// Do not route visitors into their courtyards.
export default {
  homes: ['r2048824', 'w26707960'],
} satisfies PlacePlan
