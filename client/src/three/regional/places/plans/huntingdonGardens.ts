import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Huntingdon Road, north side. The April 2026 view from the carriageway
// shows tall hedges and mature trees. The separate footway keeps its own
// mapped surface. Exact openings follow the garden paths in w31476850.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=b4nnKEKqKf07O_RRhbS_yw&heading=309.17&pitch=-6.30&fov=90
//
// Environment Agency 2022 1 m composite, TL4060, flight P_10771 on
// 11 December 2019. The strip 1–3 m from the path axis gives a 2.7–3.2 m
// hedge in front of w161652802. Heights beneath crowns, widths, colours
// and stem positions within the two groups of high returns are estimates.
// https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb

// Metres along the first straight of w1292714672 and to its right.
const length = Math.hypot(109.6, 89.3)
const at = (s: number, r: number): Vec2 => [
  -1232 + (-109.6 * s + 89.3 * r) / length,
  -1755.8 - (89.3 * s + 109.6 * r) / length,
]

type Hedge = [line: Vec2[], depth: number, height: number, tint: string]
const front = (
  from: number,
  to: number,
  offset: number,
  depth: number,
  height: number,
  tint: string
): Hedge => [[at(from, offset), at(to, offset)], depth, height, tint]

const dark = '#426239'
const olive = '#5c753a'
const green = '#527442'
export const hedges: Hedge[] = [
  // w161652669 and w161652712. The narrow strips between the two gates
  // meet the long, lower dividers on the axes of the paired houses.
  front(17.87, 23.55, 1.56, 0.76, 2.18, green),
  front(24.88, 26.84, 1.56, 0.76, 2.27, green),
  front(28.19, 34.74, 1.64, 0.94, 2.61, dark),
  [[at(25.61, 1.96), at(25.58, 15.06)], 0.46, 1.38, green],
  front(41.78, 48.42, 1.53, 0.7, 1.92, olive),
  front(49.78, 51.72, 1.58, 0.8, 2.18, olive),
  front(53.09, 58.42, 1.48, 0.62, 1.58, green),
  [[at(50.47, 2), at(50.22, 15.51)], 0.46, 1.38, green],

  // w161652802. The tall centre hedge also extends back into the garden.
  front(78.05, 86.28, 1.75, 1.16, 2.76, dark),
  front(87.76, 89.53, 1.77, 1.18, 3.18, green),
  front(91.05, 100.42, 1.91, 1.44, 3.08, green),
  [[at(88.33, 2.41), at(88.04, 6.4)], 0.75, 2.65, green],
  [[at(88.04, 6.42), at(87.36, 15.98)], 0.46, 1.27, dark],

  // w161652853. Step down to the shorter clipped runs beyond this pair.
  front(107.36, 114.08, 1.67, 0.96, 2.42, olive),
  front(115.59, 117.41, 1.54, 0.72, 1.78, dark),
  front(118.93, 124.51, 1.5, 0.68, 1.54, dark),
  [[at(116.2, 1.94), at(114.89, 18.5)], 0.46, 1.05, dark],
]

// The looser bank beneath the existing tree between two side drives.
// Face its leafy side towards the walk and allow for the tapered ends.
const depth = 1.04
const tip = 0.3 * depth
export const bank = {
  line: [at(74.38 - tip, 1.86), at(61.94 + tip, 1.86)],
  depth,
  height: 2.18,
}

export default {
  bounds: [-1329, -1844, -1241, -1766],
  walls: [
    ...hedges.map(([line, depth, height], i): [string, Vec2[], number, number] => [
      'hedge-' + i,
      line,
      depth,
      height,
    ]),
    ['bank', [at(74.38, 1.86), at(61.94, 1.86)], bank.depth, bank.height],
  ],
  trees: [
    [-1249.5, -1781.5, 13.6, 8],
    [-1312, -1835.3, 14, 11],
  ],
} satisfies PlacePlan
