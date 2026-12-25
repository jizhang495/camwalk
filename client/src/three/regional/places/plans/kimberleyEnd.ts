import type { Vec2 } from '../../../../geo'
import { standFrame } from '../../kimberleyBoatsPlan'
import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// The concrete between the backs of the boathouses and 90 to 94 Kimberley Road, as in
// http://www.cambridge2000.com/cambridge2000/html/0009/P9142534.html (14 September 2000)
// and in an agent's picture without a date, online on 25 December 2026
// (https://www.rightmove.co.uk/properties/173518481). The map also calls it concrete.
// The cycles on the rail of the Rowing Association follow three photographs of 15 March 2014,
// 17 October 2015 and 28 October 2018 (https://www.geograph.org.uk/photo/3964395, 4874703, 6450219).
// Estimates: the joints, the bins, the car and the drives of the last houses.

/** From the bend of Kimberley Road round the walls on both sides to Beaulands Close. */
export const hard: Vec2[] = [
  [844.6, -888.9],
  [845.4, -888.3],
  [847.2, -886.3],
  [850.2, -883.4],
  [857.3, -874.2],
  [859.1, -872.4],
  [861.3, -871.1],
  [861.5, -869.1],
  [861.7, -868],
  [864.7, -865.5],
  [867.5, -863.1],
  [870.8, -862.6],
  [872.2, -860.4],
  [873.5, -858.2],
  [877.4, -853.5],
  [873.2, -849.5],
  [870.7, -850.8],
  [867.8, -853.2],
  [857, -861.3],
  [853.4, -862.4],
  [854, -865.5],
  [856.1, -868],
  [836.3, -887.5],
  [837.2, -887.4],
]
/** Joints across the lane. */
export const joints: [Vec2, Vec2][] = [
  [
    [845.4, -878.7],
    [850, -883.2],
  ],
  [
    [849.7, -874.5],
    [854.3, -878.1],
  ],
  [
    [854.4, -869.9],
    [859, -872.5],
  ],
  [
    [859, -860.2],
    [864.4, -865.5],
  ],
  [
    [865.4, -855.2],
    [871.4, -861.5],
  ],
]
const at = standFrame('banhamsEnd')
/** Drives from Banhams Close to the garages of the last houses, from l to r. */
export const drives: Vec2[][] = [
  [at(0.9, 12.45), at(4.5, 12.45), at(5.2, 13.9), at(1.2, 16.4)],
  [at(10.6, 8.45), at(14.3, 8.45), at(14.8, 11.4), at(10.9, 13.6)],
]
export const yard: Yard = {
  cars: [parked([853.55, -871.6], [858, -867.25], 2, 0.98)],
  bins: [
    [845.6, -879.6, 0.79 + Math.PI / 2, '#3f6b4c'],
    [846.2, -879, 0.72 + Math.PI / 2, '#33363a'],
    [846.8, -878.4, 0.8 + Math.PI / 2, '#2f4a78'],
  ],
}
const wall = standFrame('association')
/** Cycles against the rail on the west wall of the Rowing Association, turned to the river. */
export const cycles: { at: Vec2; to: Vec2; tint: string }[] = [
  '#2f4a5e',
  '#2c2d2e',
  '#7c2f2a',
  '#8b8f90',
  '#34363a',
  '#3d5a45',
].map((tint, i) => {
  const v = 4.55 + i * 0.52
  return { at: wall(-5.6 + (i % 3) * 0.05, v), to: wall(-5.05, v + 0.72), tint }
})
const row: NonNullable<PlacePlan['solids']>[number] = [
  'cycles',
  [wall(-6.05, 3.85), wall(-5.02, 3.85), wall(-5.02, 7.85), wall(-6.05, 7.85)],
  1.05,
]

export default {
  bounds: [785, -938, 880, -849],
  solids: [...guards(yard).solids, row],
} satisfies PlacePlan
