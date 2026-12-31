import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The front of the garage bank runs slightly obliquely to the road.
// Keep the dark fence behind the kerb and the garage apron unobstructed.
export const at = frameAt([1716.7, -1522], Math.atan2(-53.5, 33.4))
export const screen: Vec2[] = [at(8.501, -3.764), at(8.556, -8.108), [1732.3, -1512.3]]
export default {
  bounds: [1723, -1520, 1759, -1469],
  homes: ['w135763035'],
  walls: [['screen', screen, 0.122, 1.913]],
} satisfies PlacePlan
