import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// The two short groups are separated by the entrance to Buttercup Road.
const first = frameAt([-18.3, -3218.7], Math.atan2(-7.5, -3.7))
const third = frameAt([-22, -3211.2], Math.atan2(-7.6, -3.7))
const fifth = frameAt([-25.7, -3203.6], Math.atan2(-8.1, -3.9))
const seventh = frameAt([-35.3, -3166.3], Math.atan2(-9.7, -2.1))
const ninth = frameAt([-37.4, -3156.6], Math.atan2(-5.1, -1))
export const lamps = [[-7.483, -3219.644] as [number, number], first(7.303, 1.828)]
export const rails = [
  [first(-0.924, -6.787), first(-0.921, 1.371), first(3.424, 1.375)],
  [first(4.974, 1.377), third(3.437, 1.391)],
  [third(4.991, 1.396), fifth(3.627, 1.382)],
  [fifth(5.349, 1.389), fifth(9.041, 1.369), fifth(9.043, 0.018)],
]
export const garden: Yard = {
  paving: [
    {
      ring: [
        first(-1.107, -6.355),
        first(0, -6.353),
        first(0, 0),
        fifth(8.994, 0),
        fifth(9.024, 2.791),
        third(0, 3.258),
        first(-1.093, 3.394),
      ],
      finish: 'herringbone:#af805d',
      y: -0.016,
    },
    {
      ring: [seventh(-0.164, -0.023), ninth(5.254, -0.009), ninth(5.232, 4.584), seventh(-0.167, 3.85)],
      finish: 'herringbone:#a97a5e',
      y: -0.017,
    },
    ...[first, third, fifth, seventh, ninth].map((p, i) => {
      const u = [4.18, 4.222, 4.496, 4.958, 1.316][i]
      return {
        ring: [p(u - 0.692, 0), p(u + 0.692, 0), p(u + 0.694, 1.447), p(u - 0.691, 1.445)],
        finish: 'flags:#c9b497',
        y: -0.011,
      }
    }),
  ],
  edges: [
    {
      kind: 'privet',
      line: [fifth(0.313, 0.873), fifth(3.328, 0.891)],
      depth: 0.781,
      height: 1.041,
      tint: '#4b632b',
    },
    {
      kind: 'leaves',
      line: [fifth(5.755, 0.811), fifth(8.439, 0.836)],
      depth: 0.731,
      height: 0.913,
      tint: '#48592d',
    },
    {
      kind: 'privet',
      line: [seventh(0.213, 1.083), seventh(3.924, 1.078)],
      depth: 0.748,
      height: 0.917,
      tint: '#536536',
    },
    {
      kind: 'leaves',
      line: [seventh(6.274, 0.963), seventh(9.358, 0.942)],
      depth: 0.992,
      height: 1.129,
      tint: '#4a572e',
    },
    {
      kind: 'privet',
      line: [ninth(2.58, 1.163), ninth(4.883, 1.137)],
      depth: 0.675,
      height: 0.941,
      tint: '#626d30',
    },
  ],
  shrubs: [
    [...first(1.542, 0.862), 0.624, '#8a8542'],
    [...first(5.802, 0.577), 0.733, '#596230'],
    [...third(2.355, 1.034), 0.457, '#7b6232'],
    [...third(6.091, 0.735), 0.548, '#896940'],
    [...ninth(3.917, 0.639), 0.751, '#7d6135'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, p] of rails.entries()) walls.push(['rail-' + i, p, 0.058, 1.041])
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.124), i ? 5.836 : 8.316])

export default {
  homes: ['w262226507', 'w262226508', 'w262226509', 'w262289386', 'w262234093'],
  bounds: [-44, -3222, -6, -3151],
  walls,
  solids,
  // The centres of the two EA canopy returns have been set back onto
  // the verge to clear the w1395035010 footway.
  trees: [
    [-10.59, -3220.42, 7.143, 4.107],
    [-3.38, -3218.14, 6.509, 3.539],
  ],
} satisfies PlacePlan
