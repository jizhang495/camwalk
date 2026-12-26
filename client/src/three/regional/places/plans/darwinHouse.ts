import type { Vec2 } from '../../../../geo'
import { on } from '../../napierPlan'
import { darwin } from '../../newmarketNorthPlan'
import type { PlacePlan } from '../../places'
import { guards, type Edge, type Yard } from '../../yardPlan'

// Forecourt of Darwin House beside Kingsley Walk: pale paving and a raised bed with birches.
//
// Seen: an undated summer photograph in https://search.savills.com/property-detail/gbcarecal130088l (for looking
// only): red brick bed with a birch, grey planters with clipped bushes beside the ramp, and block paving.
// Measured: the trees in the Environment Agency survey of 11 December 2019. Estimates: all outlines.
const at = (...points: Vec2[]) => points.map(([u, v]) => on(darwin, u, v))
const bed = at([-0.8, -10.6], [4.6, -10.6], [4.6, -13], [-0.8, -13], [-0.8, -10.6]) // prettier-ignore
const brick = (line: Vec2[]): Edge => ({ kind: 'wall', line, height: 0.72, tint: 'brick:#96503c', coping: 'brick:#8a4a38' }) // prettier-ignore

export const planters: Vec2[] = [5.9, 7.3, 8.7, 10.1, 11.5].map((u) => on(darwin, u, -2.9))
export const yard: Yard = {
  paving: [
    { ring: at([-5.6, 1.5], [-5.6, -6], [13, -6], [13, -0.2], [8.7, -0.2], [8.7, 2.4], [1.2, 6.6], [0.3, 1.5]), finish: 'pavement:#c9bfae' }, // prettier-ignore
    { ring: bed.slice(0, 4), finish: 'grass:#7f9061', y: 0.55 },
  ],
  edges: [brick(bed)],
}
const { walls, solids } = guards(yard)

export default {
  bounds: [1218, -631, 1240, -609],
  trees: [
    [...on(darwin, 0.6, -11.8), 6.4, 3.6, 'Betula'],
    [...on(darwin, 3.2, -11.8), 5.6, 3.2, 'Betula'],
  ],
  walls: [...walls, ['planters', [on(darwin, 5.4, -2.9), on(darwin, 12, -2.9)], 0.7, 1.35]],
  solids,
} satisfies PlacePlan
