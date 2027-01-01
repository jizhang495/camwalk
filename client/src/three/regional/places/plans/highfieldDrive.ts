import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, thicketEnds, type Yard } from '../../yardPlan'

// No. 10. Visitors turn behind the shrubs from the open drive. A
// narrow separate passage still reaches the side door next door.
// https://www.rightmove.co.uk/properties/93785538
export const yaw = Math.atan2(-4.4, -5.3)
export const at = frameAt([727.7, -2113.8], yaw)
export const rear = frameAt([728, -2102.6], Math.atan2(4.3, 5.3))
export const yard: Yard = {
  paving: [
    {
      ring: [
        at(-3.872, -4.143),
        at(-3.031, -4.126),
        at(-2.997, -1.531),
        at(-0.091, -1.496),
        at(0.195, 6.992),
        at(-3.884, 7.007),
      ],
      finish: 'aggregate:#948273',
    },
    { ring: [at(0.043, 0.019), at(2.127, 0.018), at(2.11, 1.657), at(0.137, 1.65)], finish: 'flags:#af9d86' },
    {
      ring: [at(11.664, 0.18), at(15.798, 0.28), at(15.743, 7.379), at(11.733, 7.28)],
      finish: 'aggregate:#b49d85',
    },
    {
      ring: [at(-17.583, 0.43), at(-15.817, 0.433), at(-15.841, 7.584), at(-17.614, 7.517)],
      finish: 'flags:#a29788',
    },
    {
      ring: [rear(0.334, 2.263), rear(7.099, 2.289), rear(7.044, 3.361), rear(0.293, 3.354)],
      finish: 'flags:#b4a38c',
    },
    {
      ring: [rear(6.749, 3.384), rear(7.199, 3.388), rear(7.33, 8.34), rear(6.821, 8.333)],
      finish: 'aggregate:#bca381',
    },
  ],
  edges: [
    { kind: 'board', line: [at(-2.841, -1.573), at(-0.017, -1.493)], height: 1.759, tint: '#594336' },
    {
      kind: 'leaves',
      line: [at(-4.454, 0.572), at(-4.662, 3.413), at(-4.593, 6.509)],
      height: 1.342,
      tint: '#5c773c',
      depth: 0.5,
    },
    {
      kind: 'privet',
      line: [at(7.135, 0.581), at(7.065, 3.016), at(7.213, 6.889)],
      height: 1.354,
      tint: '#617236',
      depth: 0.717,
    },
    {
      kind: 'leaves',
      line: [at(8.124, 6.779), at(10.645, 6.784)],
      height: 0.97,
      tint: '#48662e',
      depth: 0.912,
    },
    {
      kind: 'leaves',
      line: [rear(0.041, 2.386), rear(0.031, 9.734), rear(0.095, 19.817)],
      height: 2.324,
      tint: '#4e6526',
      depth: 1.166,
    },
    {
      kind: 'privet',
      line: [rear(8.272, 9.123), rear(8.444, 19.389)],
      height: 2.117,
      tint: '#556d30',
      depth: 0.994,
    },
  ],
  shrubs: [
    [...at(1.364, 5.873), 1.357, '#5a7235'],
    [...at(2.433, 5.697), 1.411, '#657642'],
    [...at(3.563, 4.761), 1.269, '#b3bc30'],
    [...at(4.227, 6.399), 1.086, '#8f9e32'],
    [...at(6.009, 5.079), 1.913, '#738631'],
    [...at(5.311, 6.579), 1.369, '#798f31'],
    [...at(7.585, 4.294), 2.032, '#577733'],
    [...at(8.92, 4.481), 1.647, '#4f612f'],
    [...at(-5.384, 3.817), 2.006, '#657732'],
    [...at(-8.384, 4.164), 1.369, '#77813e'],
  ],
  cars: [parked(at(-1.964, 2.721), at(-1.999, 0.531), 4, 0.867)],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [707, -2133, 750, -2085],
  walls,
  solids: [...solids, ...bushes(yard), ...thicketEnds(yard)],
  trees: [
    [...at(6.844, 3.181), 4.418, 4.676],
    [...rear(6.004, 4.654), 5.746, 5.935, 'Malus'],
    [...rear(4.317, 17.776), 5.341, 4.851, 'Malus'],
  ],
} satisfies PlacePlan
