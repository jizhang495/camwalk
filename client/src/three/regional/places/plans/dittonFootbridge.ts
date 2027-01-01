import { region } from '../../../../geo/region'
import { length, roadWidth, yawOf } from '../../../roadPlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Ditton Meadows. This short timber bridge carries the public grass
// path at ground level. Leave both landings open to the adjoining paths.
const bridge = region.roads.find((f) => f.id === 'w147142349')!
const [a, b] = bridge.points
const along = frameAt(a, yawOf(a, b))
const span = length(a, b)
export const offset = roadWidth(bridge) / 2 + 0.1
export const handrail = 1.07

export default {
  ways: [bridge.id],
  walls: [
    ['river', [along(0, -offset), along(span, -offset)], 0.12, handrail],
    ['meadow', [along(0, offset), along(span, offset)], 0.12, handrail],
  ],
} satisfies PlacePlan
