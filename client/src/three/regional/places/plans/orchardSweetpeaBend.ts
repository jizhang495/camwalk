import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// Keep the full path alongside no. 4 right up to the corner at no. 6.
// The garage doors at the two ends address separate side courts.
const two = frameAt([173, -3207.6], Math.atan2(6.8, 9.8))
const four = frameAt([159.7, -3197.9], Math.atan2(4.6, 5.9))
const western = frameAt([132, -3203.6], Math.atan2(-8.8, -6.6))
const inner = frameAt([137.6, -3190.3], Math.atan2(4.6, 3.4))

export const garden: Yard = {
  paving: [
    {
      ring: [two(-0.093, 0.015), two(12.021, 0.028), two(12.231, 2.041), two(-0.175, 2.138)],
      finish: 'herringbone:#bb9c7c',
      y: -0.016,
    },
    {
      ring: [
        two(12.006, 0.449),
        two(12.021, -5.221),
        two(17.862, -5.267),
        two(17.443, -16.46),
        two(22.453, -16.35),
        two(22.417, 0.297),
      ],
      finish: 'asphalt:#84736d',
      y: -0.018,
    },
    {
      ring: [four(0.113, 0.054), four(7.484, 0.075), four(7.502, 3.116), four(0.143, 3.106)],
      finish: 'flags:#baaf95',
      y: -0.017,
    },
    {
      ring: [four(7.321, 0.184), four(7.407, -11.099), [167.41, -3212.931], two(0.02, 2.569)],
      finish: 'asphalt:#81756a',
      y: -0.018,
    },
    {
      ring: [western(0, 0.096), western(11.299, 0.069), western(11.346, 4.724), western(-0.279, 4.787)],
      finish: 'asphalt:#817868',
      y: -0.018,
    },
    {
      ring: [inner(0, 0.054), inner(5.866, 0.016), inner(5.821, 3.837), inner(0.084, 3.874)],
      finish: 'asphalt:#746d65',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [two(0.084, 0.833), two(5.208, 0.937)],
      height: 0.622,
      depth: 0.617,
      tint: '#75823e',
    },
    {
      kind: 'leaves',
      line: [two(6.836, 0.955), two(11.512, 0.792)],
      height: 0.676,
      depth: 0.611,
      tint: '#707d3f',
    },
    {
      kind: 'leaves',
      line: [four(0.585, 1.272), four(1.174, 1.277)],
      height: 0.626,
      depth: 0.558,
      tint: '#486638',
    },
    {
      kind: 'leaves',
      line: [four(2.923, 1.348), four(7.063, 1.391)],
      height: 0.481,
      depth: 0.612,
      tint: '#7b633b',
    },
  ],
  shrubs: [
    [...two(1.361, 0.484), 0.518, '#677941'],
    [...two(2.775, 0.499), 0.767, '#874f44'],
    [...four(4.424, 0.734), 0.769, '#547034'],
    [...four(6.131, 0.793), 0.634, '#7b8141'],
  ],
}
const { walls, solids } = guards(garden)
export default {
  homes: ['w262596837', 'w262520956', 'w262596835', 'w262596836', 'w262427082', 'w262427083'],
  bounds: [121, -3235, 192, -3187],
  walls,
  solids,
} satisfies PlacePlan
