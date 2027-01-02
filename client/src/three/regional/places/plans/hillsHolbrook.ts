import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// D06 B784-07, B785, B794 and B801. Measurements along the straight
// from Hills Avenue, then east. The axis of w566807933 moves up to
// 1.8 m off this line as it approaches Long Road.
export const yaw = Math.atan2(61.6, 158.1)
const frame = frameAt([1511.3, 2289.5], yaw)
export const road = (s: number, e: number) => frame(e, s)
export const west = yaw - Math.PI / 2
// CA_CAHV02. Estimate on the verge north of the drive, clear of
// w1418029865 and the entrance piers in perseEastGate.
export const stonePost = road(219.26, -9.44)
export const shelter = road(151.58, -4.86)
// The three glazed sides and the bench share the dimensions in
// busShelter. Leave the open face accessible from the island.
const [a, b, c, d] = plot(shelter, west, 3.77, 0.98)
const bench = frameAt(shelter, west)(-0.25, -0.26)
export const flags = [road(139.85, -5.61), road(252.63, 4.42)]
export const binSite = road(140.38, -5.39)
export const arrows = [road(155.36, -4.49), road(163.32, -4.53), road(245.78, 4.23)]
export const lamps = [
  [120.54, -10.74],
  [139.47, 8.48],
  [165.65, -8.97],
  [164.52, 8.49],
  [206.21, -9.27],
  [206.77, 7.94],
  [240.32, -8.92],
  [238.35, 8.54],
  [281.19, -9.55],
  [271.6, 10.02],
  [316.52, -9.46],
  [319.12, 8.03],
  [360.14, -9.39],
  [356.31, 7.84],
  [396.56, -9.21],
  [397.03, 7.98],
  [442.57, -8.19],
  [440.25, 8.91],
]
// n7592091614, n14086575946–47. This is the pedestrian and cycle
// crossing, separate from the service entrance w1418029866.
export const lights = [road(219.59, -7.37), road(214.14, 5.59)]
export const plates: [Vec2, number, string][] = [
  [road(165.32, 10.49), yaw - 0.21, 'GLEBE ROAD'],
  [road(375.24, 9.94), yaw - 0.24, 'HOLBROOK ROAD'],
]
// Keep the crossing of w566807935 at w1548726711 between the posts.
// At the school use the equivalent table on w566807934 (w566807946).
export const markers: Vec2[] = [
  road(144.91, -8.21),
  road(142.88, -8.21),
  road(144.91, -6.09),
  road(247.93, 7.85),
  road(249.97, 7.85),
  road(247.93, 5.57),
]
export const cabinets: [Vec2, number, number, number][] = [
  [road(184.09, 8.79), 0.76, 0.48, 0.82],
  [road(185.29, 8.86), 0.49, 0.36, 0.74],
  [road(186.47, 8.91), 0.46, 0.36, 0.81],
]

// Broad brick and gravel forecourts narrow at their openings in
// the screens. Keep the walks and cycle strips clear throughout.
function drive(s: number, e: number, door: number, back: number, span: number, colour: string) {
  const step = back - Math.sign(back) * 2.85
  return {
    ring: [
      road(s - 1.77, e),
      road(s + 1.77, e),
      road(s + 1.96, step),
      road(door + span, step),
      road(door + span, back),
      road(door - span, back),
      road(door - span, step),
      road(s - 1.95, step),
    ],
    finish: colour,
  }
}
const gravel = 'looseGravel:#c4b297',
  blocks = 'herringbone:#b08e75'
const gardens: Yard = {
  paving: [
    drive(139.93, 8.03, 140.57, 21.76, 4.38, gravel),
    drive(152.24, 8.04, 151.88, 19.74, 4.25, gravel),
    drive(200.52, -8.47, 199.34, -23.26, 6.13, blocks),
    drive(245.58, -8.37, 242.87, -21.84, 5.09, gravel),
    drive(262.12, -8.54, 261.31, -21.01, 4.46, blocks),
    drive(276.42, -8.46, 278.35, -20.66, 5.17, gravel),
    drive(292.01, -8.28, 295.55, -21.27, 5.48, blocks),
    drive(298.67, 7.44, 300.17, 17.68, 4.04, gravel),
  ],
  edges: [
    // Close boards turn the corner with Glebe Road. Keep the gravel
    // entrances and the opening to the pavement after the lamp.
    { kind: 'palings', line: [road(133.38, 9.1), road(137.93, 9.06)], height: 1.49, tint: '#635641' },
    { kind: 'palings', line: [road(142.11, 9.03), road(149.81, 8.92)], height: 1.52, tint: '#50463b' },
    {
      kind: 'palings',
      line: [road(154.84, 9.09), road(164.65, 9.22), road(169.44, 34.6)],
      height: 1.99,
      tint: '#504034',
    },
    {
      kind: 'leaves',
      line: [road(179.32, 10.02), road(194.25, 9.68)],
      height: 1.08,
      depth: 1.68,
      tint: '#4c6234',
    },
    {
      kind: 'privet',
      line: [road(190.69, -9.69), road(197.57, -9.91)],
      height: 2.11,
      depth: 1.15,
      tint: '#435236',
    },
    {
      kind: 'leaves',
      line: [road(204.47, -10.48), road(217.81, -10.41), road(221.34, -10.66)],
      height: 2.14,
      depth: 1.62,
      tint: '#4d653d',
    },
    {
      kind: 'privet',
      line: [road(235.29, -10.37), road(243.12, -10.11)],
      height: 2.42,
      depth: 1.29,
      tint: '#364e32',
    },
    {
      kind: 'leaves',
      line: [road(248.22, -9.93), road(259.24, -10.17)],
      height: 2.29,
      depth: 1.1,
      tint: '#486333',
    },
    {
      kind: 'privet',
      line: [road(265.17, -9.92), road(273.61, -10.08)],
      height: 2.65,
      depth: 1.08,
      tint: '#3d5837',
    },
    {
      kind: 'leaves',
      line: [road(279.13, -10.34), road(288.72, -10.53)],
      height: 2.72,
      depth: 1.51,
      tint: '#586e39',
    },
    {
      kind: 'privet',
      line: [road(295.26, -10.41), road(308.88, -10.73)],
      height: 2.41,
      depth: 1.35,
      tint: '#536637',
    },
    {
      kind: 'leaves',
      line: [road(290.16, 9.59), road(296.03, 9.31)],
      height: 2.35,
      depth: 1.45,
      tint: '#37572d',
    },
    {
      kind: 'privet',
      line: [road(301.06, 9.26), road(315.72, 9.13)],
      height: 2.31,
      depth: 1.48,
      tint: '#41582e',
    },
    {
      kind: 'leaves',
      // Stop at the west edge of the service drive w212722078.
      line: [road(181.12, 10.9), road(181.62, 13.77)],
      height: 1.37,
      depth: 1.32,
      tint: '#4e6637',
    },
  ],
  shrubs: [
    [...road(106.85, 11.33), 3.94, '#475f35'],
    [...road(115.69, 11.22), 3.21, '#4c6533'],
    [...road(118.9, 11.33), 3.48, '#526831'],
    [...road(130.21, 11.83), 2.93, '#627643'],
    [...road(136.5, 10.62), 3.23, '#475c35'],
    [...road(144.74, 10.71), 3.94, '#6d8431'],
    [...road(146.22, 9.78), 1.23, '#657341'],
    [...road(147.42, 9.72), 1.37, '#778253'],
    [...road(149.47, 10.23), 1.58, '#698155'],
    [...road(157.85, 10.58), 4.13, '#6b852e'],
    [...road(160.15, 10.17), 2.33, '#718042'],
    [...road(182.66, 11.74), 2.34, '#4b6631'],
    [...road(216.34, -10.95), 2.87, '#4e6d38'],
    [...road(219.67, -10.63), 2.57, '#5c7032'],
    [...road(236.26, -11.65), 2.62, '#415433'],
    [...road(246.43, 11.37), 2.47, '#546c3a'],
    [...road(257.23, -11.08), 3.16, '#5c7334'],
    [...road(267.06, 11.74), 3.17, '#44572e'],
    [...road(272.44, -11.69), 3.42, '#49633d'],
    [...road(278.96, 11.85), 3.39, '#48612f'],
    [...road(280.63, -11.25), 3.69, '#526e37'],
    [...road(284.16, -11.72), 4.35, '#425c30'],
    [...road(288.06, -11.48), 3.13, '#547338'],
    [...road(291.69, 10.88), 3.18, '#537244'],
    [...road(296.78, -10.97), 3.45, '#658242'],
    [...road(304.42, 10.15), 2.54, '#657d4c'],
    [...road(320.77, -11.61), 2.37, '#506535'],
    [...road(334.77, -11.39), 3.72, '#526b3e'],
  ],
  bins: [
    [...road(277.81, -9.44), yaw + 0.66, '#313a38'],
    [...road(288.44, 8.71), yaw - 0.81, '#2d3c35'],
  ],
}
type Guard = NonNullable<PlacePlan['solids']>[number]
const edge = guards(gardens)
export { gardens }

// Estimates from John Sutton's January and May 2025 views and
// the larger returns on EA composite TL4555. Gaps follow the drives.
const planting = [
  [119.43, -11.92, 13.64, 10.04],
  [134.64, -13.17, 15.17, 12.89],
  [137.18, 12.44, 5.21, 4.79],
  [146.53, -13.61, 13.16, 11.87],
  [153.22, -14.34, 11.53, 10.35],
  [163.34, 14.78, 10.25, 7.21],
  [188.79, 11.04, 11.6, 8.15],
  [194.6, -12.56, 8.71, 6.63],
  [199.83, 12.32, 9.85, 7.63],
  [211.37, -12.91, 15.97, 10.42],
  [222.71, 10.92, 10.45, 9.14],
  [240.27, -13.69, 11.26, 8.57],
  [240.29, 12.27, 13.54, 10.42],
  [249.88, -12.43, 11.14, 10.75],
  [256.19, 12.49, 14.46, 12.57],
  [258.28, -13.39, 13.52, 11.55],
  [265.18, 12.26, 9.65, 9.98],
  [270.08, -12.34, 14.12, 12.07],
  [281.14, -13.35, 12.44, 11.77],
  [289.17, 12.93, 9.68, 9.32],
  [294.23, 11.38, 13.74, 11.47],
  [297.32, -12.76, 9.48, 8.11],
  [309.67, 12.37, 10.23, 8.53],
  [316.01, -13.32, 11.86, 9.73],
  [325.92, 10.68, 10.13, 7.67],
  [334.61, -14.07, 12.46, 8.28],
  [337.64, 12.34, 9.23, 6.94],
  [354.96, 10.99, 17.74, 12.19],
  [369.47, 12.35, 9.56, 7.15],
  [390.72, -12.78, 10.17, 7.3],
  [410.23, 11.92, 11.62, 8.53],
  [417.82, 12.04, 14.39, 9.77],
  [433.09, 15.24, 11.81, 10.72],
  [443.51, -12.42, 13.47, 9.84],
  [457.62, 12.58, 11.56, 10.19],
  [461.08, -12.26, 12.34, 9.72],
]

export default {
  bounds: [1544, 2367, 1693, 2734],
  trees: [
    ...planting.map(([s, e, h, d]): [number, number, number, number] => [...road(s, e), h, d]),
    // Use the willow form for the long, pale, drooping crown by the
    // east hedge in the May view. The exact species is uncertain.
    [...road(273.13, 11.08), 14.68, 12.02, 'Salix'],
  ],
  walls: [...edge.walls, ['shelter', [d, a, b, c], 0.07, 2.43]],
  solids: [
    ...edge.solids,
    ['two-miles', plot(stonePost, west, 0.54, 0.37), 0.91],
    ['bench', plot(bench, west, 2.2, 0.28), 0.66],
    ['litter', post(binSite, 0.52), 1.16],
    ...flags.map((at, i): Guard => ['stop-' + i, post(at), i ? 3.02 : 3.43]),
    ...markers.map((at, i): Guard => ['marker-' + i, post(at, 0.14), 0.96]),
    ...arrows.map((at, i): Guard => ['arrow-' + i, post(at, 0.29), 1.09]),
    ...lights.map((at, i): Guard => ['signal-' + i, post(at), 4]),
    ...lamps.map(([s, e], i): Guard => ['lamp-' + i, post(road(s, e), 0.15), 8.78]),
    ...plates.map(([at, face], i): Guard => ['plate-' + i, plot(at, face, 1.17, 0.1), 0.97]),
    ...cabinets.map(([at, w, d, h], i): Guard => ['case-' + i, plot(at, west, w, d), h]),
  ],
} satisfies PlacePlan
