import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// The road curves back on itself, passing through the narrowest gap
// outside no. 15. The wider entrance courts are at the two ends.
const row25 = frameAt([149.2, -3131], Math.atan2(1.3, 4.3))
const row23 = frameAt([145.6, -3144.7], Math.atan2(-7.9, 2.1))
const row21 = frameAt([145.7, -3161.6], Math.atan2(-7, -1.7))
const row19 = frameAt([147.6, -3168.2], Math.atan2(-6.6, -1.9))
const row17 = frameAt([155.2, -3176.3], Math.atan2(-4.5, -4.1))
const row15 = frameAt([163.9, -3186.7], Math.atan2(-4, -4.8))
const row13 = frameAt([168.6, -3190.6], Math.atan2(-3.9, -4.7))
const row11 = frameAt([177.4, -3196.8], Math.atan2(-4.6, -5.4))
const row9 = frameAt([183.7, -3202.2], Math.atan2(-5.4, -6.3))
const row1 = frameAt([217.5, -3229.4], Math.atan2(-8.4, -9.9))
export const garden: Yard = {
  paving: [
    {
      ring: [row25(-0.034, 0.048), row25(9.712, 0.403), row25(9.797, 1.946), row25(-0.063, 1.512)],
      finish: 'aggregate:#baaa94',
      y: -0.018,
    },
    {
      ring: [row23(-0.164, 0.062), row23(14.028, -0.024), row23(14.147, 1.632), row23(-0.137, 1.592)],
      finish: 'flags:#c9b498',
      y: -0.016,
    },
    {
      ring: [row23(0.147, 0.249), row23(-5.141, -0.083), row23(-5.312, -12.311), row23(0.453, -12.168)],
      finish: 'herringbone:#ac8f75',
      y: -0.017,
    },
    {
      ring: [row19(0.024, 0.027), row21(7.278, 0.031), row21(7.146, 1.607), row19(0.099, 1.814)],
      finish: 'flags:#b39d84',
      y: -0.018,
    },
    {
      ring: [row17(-0.029, 0.066), row19(0.164, 0.028), row19(0.275, 1.729), row17(-0.134, 1.787)],
      finish: 'flags:#ab9781',
      y: -0.017,
    },
    {
      ring: [row13(-0.187, 0.049), row15(6.247, 0.096), row15(6.261, 1.231), row13(-0.202, 1.488)],
      finish: 'flags:#bdab91',
      y: -0.016,
    },
    {
      ring: [row9(0.022, 0.045), row11(7.216, -0.147), row11(7.341, 2.968), row9(0.041, 2.527)],
      finish: 'herringbone:#ae9273',
      y: -0.016,
    },
    {
      ring: [row11(6.944, 1.922), row11(10.697, 1.794), row11(10.713, -2.227), row11(6.993, -2.363)],
      finish: 'herringbone:#ad9272',
      y: -0.017,
    },
    {
      ring: [row1(-0.011, 0.077), row1(12.975, 0.036), row1(12.984, 3.046), row1(1.778, 3.066)],
      finish: 'herringbone:#b29a75',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [row25(1.261, 0.587), row25(2.338, 0.661)],
      height: 0.751,
      depth: 0.684,
      tint: '#48602b',
    },
    {
      kind: 'leaves',
      line: [row23(3.687, 0.782), row23(7.672, 0.788)],
      height: 0.691,
      depth: 0.673,
      tint: '#7a7231',
    },
    {
      kind: 'leaves',
      line: [row21(0.124, 0.583), row21(4.453, 0.641)],
      height: 0.724,
      depth: 0.664,
      tint: '#758044',
    },
    {
      kind: 'leaves',
      line: [row19(3.068, 0.446), row19(6.439, 0.612)],
      height: 0.629,
      depth: 0.612,
      tint: '#576b36',
    },
    {
      kind: 'leaves',
      line: [row17(0.233, 0.771), row17(3.724, 0.744)],
      height: 0.705,
      depth: 0.651,
      tint: '#546336',
    },
    {
      kind: 'leaves',
      line: [row13(2.54, 0.513), row15(1.571, 0.379)],
      height: 0.661,
      depth: 0.563,
      tint: '#576a3c',
    },
    {
      kind: 'leaves',
      line: [row11(3.247, 1.138), row11(6.537, 1.238)],
      height: 0.817,
      depth: 0.756,
      tint: '#728137',
    },
    {
      kind: 'hedge',
      line: [row9(0.191, 0.835), row9(2.914, 0.968)],
      height: 0.938,
      depth: 0.706,
      tint: '#607332',
    },
    {
      kind: 'hedge',
      line: [row9(5.36, 0.888), row9(8.093, 0.983)],
      height: 1.042,
      depth: 0.697,
      tint: '#566a36',
    },
    {
      kind: 'leaves',
      line: [row1(1.859, 0.694), row1(3.035, 0.813)],
      height: 0.736,
      depth: 0.67,
      tint: '#87684a',
    },
    {
      kind: 'leaves',
      line: [row1(5.163, 1.041), row1(8.084, 1.002)],
      height: 0.913,
      depth: 0.614,
      tint: '#637042',
    },
  ],
  shrubs: [
    ...[5.469, 6.47, 7.219, 8.625].map((x, j): [number, number, number, string] => [
      ...row25(x, 0.881),
      0.337 + 0.124 * j,
      j % 2 ? '#745334' : '#576832',
    ]),
    [...row21(6.657, 0.546), 0.512, '#9c5742'],
    [...row15(0.536, 0.445), 0.523, '#904438'],
    [...row11(5.615, 0.678), 0.696, '#9b533d'],
    [...row1(1.874, 0.559), 0.628, '#8c4734'],
  ],
}
const { walls, solids } = guards(garden)
export default {
  homes: [
    'w262596718',
    'w262596721',
    'w262596745',
    'w262596749',
    'w262596753',
    'w262596760',
    'w262596763',
    'w262596765',
    'w262596768',
    'w262596796',
    'w262596861',
  ],
  bounds: [142, -3231, 218, -3129],
  walls,
  solids,
} satisfies PlacePlan
