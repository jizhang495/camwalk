import type { PlacePlan } from '../../places'

// Both shopfronts and their paved aprons stay on the west side of
// Hawthorn Way. Keep the delivery gap between them unobstructed.
export default {
  homes: ['w26986883', 'w573296756'],
  bounds: [1013, -1356, 1036, -1318],
} satisfies PlacePlan
