import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// Edge 1 of w191235193 and the continuation on w27117957.
// Shared entrance walks cross the lawn on the other side of the range.
export const yaw = Math.atan2(15.5, -12.6)
export const at = frameAt([854.8, -1627.1], yaw)
export const yard: Yard = {
  edges: [
    {
      kind: 'privet',
      line: [at(-1.62, 4.84), at(6.31, 4.86), at(12.8, 4.88)],
      height: 1.176,
      depth: 0.645,
      tint: '#7a7344',
    },
    {
      kind: 'privet',
      line: [at(12.8, 4.88), at(19.35, 4.76), at(26.44, 4.69)],
      height: 1.453,
      depth: 0.683,
      tint: '#726643',
    },
    {
      kind: 'privet',
      line: [at(26.44, 4.69), at(39.71, 4.56)],
      height: 1.363,
      depth: 0.622,
      tint: '#756236',
    },
  ],
}
const { walls } = guards(yard)
// Station 34.15 of w4075970, 34 cm behind the kerb.
export const stem: [number, number] = [860.815, -1631.274]
const brace = frameAt(stem, yaw)
walls.push(['stakes', [brace(-0.31, 0), brace(0.31, 0)], 0.084, 1.37])

export default {
  bounds: [829, -1662, 862, -1625],
  walls,
} satisfies PlacePlan
