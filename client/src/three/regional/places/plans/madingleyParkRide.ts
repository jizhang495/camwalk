import type { PlacePlan } from '../../places'

// Leave the original path graph through the waiting area and between the
// radial shelters. No new through route or additional arrival at the bays.
export default {
  bounds: [-2299, -1230, -2258, -1186],
  ways: ['w502868517'],
  homes: ['w32943257', 'w32943258', 'w322745725', 'w322745751', 'w322745803'],
} satisfies PlacePlan
