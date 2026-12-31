import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The timber rail starts on the gable of w179316419. Keep the public
// pavement outside the rail and the private farm lane open at the bend.
export const rail: Vec2[] = [
  [-1971.4, 2472.4],
  [-1951.12, 2480.18],
]

export default {
  bounds: [-1973, 2461, -1947, 2481],
  homes: ['w179316419', 'w179316480'],
  walls: [['yard', rail, 0.13, 1.04]],
} satisfies PlacePlan
