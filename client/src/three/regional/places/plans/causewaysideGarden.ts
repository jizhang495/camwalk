import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// The straight reach of w53456163, measured eastwards. Negative
// offsets face Causewayside. The public path w87285855 and Lammas Land
// are on the south bank of the road.
export const road: Vec2[] = [
  [-289.8, 650.9],
  [-107.2, 692.5],
]
export const at = (s: number, r: number) => offset(road, s, r)

// The NaPTAN survey points n533791445 and n533791441 are approximate.
// Stand both flags at the back of the footway, clear of the cycle path.
export const flags = [at(45.75, -5.59), at(34.54, 5.61)]
// Beside the north flag at the back of the walk, well away from the
// kerb and boarding area. https://www.geograph.org.uk/photo/3837622
export const stopLamp = at(44.27, -5.57)

// D01 B620. The low wall borders the inner edge of the public verge
// w373910223. Keep the separate driveways w1491873539 and w1491873538
// through to the service road and the passage w1494372473. The measured
// wall and clipped hedge bend away towards the eastern wing.
function border(height: number, stations: Vec2[]) {
  return {
    height,
    wall: stations.map(([s, r]) => at(s, r)),
    hedge: stations.map(([s, r]) => at(s, r - 0.72)),
  }
}
export const borders = [
  border(1.55, [
    [-12.28, -13.91],
    [0.13, -13.89],
  ]),
  border(1.1, [
    [5.45, -13.89],
    [49.51, -13.66],
  ]),
  border(1.14, [
    [54.93, -13.78],
    [59.6, -13.94],
    [75.47, -15.62],
  ]),
]

type Wall = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [-299, 632, -212, 670],
  walls: borders.flatMap(({ wall, hedge, height }, i): Wall[] => [
    ['wall-' + i, wall, 0.24, 0.61],
    ['hedge-' + i, hedge, 1.03, height],
  ]),
  solids: [...solids.posts('flag', flags, 0.11, 3), ...solids.posts('lamp', [stopLamp], 0.07, 8.62)],
  // Environment Agency, TL4055 first returns. Trunks estimated inside
  // the crowns, to match the photo pairs and leave both walks clear.
  trees: [
    // Roundabout corner between w1430230228 and the service road.
    // https://www.geograph.org.uk/photo/4124247
    [-304.69, 620.28, 13.32, 9.35],
    [-281.459, 644, 12.78, 8.45],
    [-267.247, 647.659, 10.83, 6.28],
    [-259.083, 649.19, 13, 4.76],
    [-250.137, 651.249, 7.89, 4.67],
    [-230.335, 654.909, 8.66, 7.05],
    [-218.372, 657.86, 10.44, 8.02],
    [-290.234, 658.883, 16.63, 10],
    [-273.575, 662.514, 18.22, 11.5],
    [-257.257, 666.386, 14.11, 11.2],
    [-242.733, 669.715, 12.93, 9.97],
  ],
} satisfies PlacePlan
