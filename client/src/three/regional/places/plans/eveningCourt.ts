import type { Vec2 } from '../../../../geo'
import { on } from '../../napierPlan'
import { eveningCourt, tips } from '../../newmarketNorthPlan'
import type { PlacePlan } from '../../places'
import { guards, type Edge, type Yard } from '../../yardPlan'

// The paved court of Evening Court, with the small beds before its houses.
//
// Seen: brick paving, shrubs and a path of blocks before No 3 in undated pictures of its listing at
// https://search.savills.com (for looking only). The low wall and the hedge at the mouth of the court are in
// https://www.geograph.org.uk/photo/732592 (2008).
// Estimates: the outline of the paving, the beds and the plants.
const [one, two, three, four, five] = eveningCourt
const bed = (a: Vec2, b: Vec2, height: number, tint: string, depth = 0.7): Edge => ({ kind: 'leaves', line: [a, b], height, depth, tint }) // prettier-ignore

export const yard: Yard = {
  paving: [
    { ring: [[1191, -533.7], [1205.9, -532.5], [1206.4, -549.2], [1213.4, -550.4], [1208.6, -561.5], [1187.2, -554], [1186.8, -545.9]], finish: 'brick:#a08a70' }, // prettier-ignore
    { ring: [on(three, 0.1, 0.2), on(three, 0.1, -2.3), on(five, 5.3, -2.3), on(five, 5.3, 0.2)], finish: 'brick:#a8906c' }, // prettier-ignore
  ],
  edges: [
    bed(on(three, 0.5, -0.55), on(three, 2.6, -0.55), 0.85, '#6f8a45'),
    bed(on(four, 2.6, -0.55), on(four, 5, -0.55), 0.8, '#7f9061'),
    bed(on(one, 3.6, -0.55), on(one, 4.3, -0.55), 0.8, '#6f8a45'),
    bed(on(two, 2.2, -0.55), on(two, 2.8, -0.55), 0.8, '#8c9a55'),
  ],
}
const { walls, solids } = guards(yard)

export default {
  bounds: [1169, -563, 1215, -531],
  walls: [...walls, ...tips(yard.edges)],
  solids,
} satisfies PlacePlan
