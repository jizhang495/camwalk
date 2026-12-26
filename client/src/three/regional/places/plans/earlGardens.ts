import { earl } from '../../parkerStreets'
import type { PlacePlan } from '../../places'
import { bushesOf, gardens, together, wallsOf, type Fence } from '../../terraceYards'

// Gardens between the north side of Earl Street and the south side of Orchard
// Street. The party lines follow the fronts. The 2022 height survey shows a
// line of walls and bushes midway between the terraces and small trees behind
// some homes. Heights, paving and plants are estimates.
const step = (from: number, to: number, count: number) =>
  Array.from({ length: count + 1 }, (_, i) => +(from + ((to - from) * i) / count).toFixed(2))
const middle = -25.6
const back: Fence = {
  line: [earl.at(26.8, middle), earl.at(66, middle), earl.at(119.4, middle)],
  kind: 'brick',
  high: 1.8,
}
const end: Fence = { line: [earl.at(26.8, -14.4), earl.at(26.8, -39.6)], kind: 'brick', high: 1.8 }
export const yards = together(
  gardens(earl, step(29, 119.4, 18), -11.5, middle),
  gardens(earl, step(29.9, 65.7, 7), -39.4, middle, 2),
  { fences: [back, end], paved: [], shrubs: [], trees: [] }
)

export default {
  bounds: [633, -213, 725, -146],
  walls: wallsOf(yards.fences),
  trees: yards.trees,
  solids: bushesOf(yards.shrubs),
} satisfies PlacePlan
