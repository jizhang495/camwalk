import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, parallel, post, type Quad, type Yard } from '../../yardPlan'

// Queen Edith's Way, west of the Dutch roundabout. The photographs at
// Geograph 4483196 and 767042 predate the junction work. Use measured
// crowns and hedge breaks in TL4555, December 2019. The paired yellow
// lines also appear on John Sutton's photographs from the same year,
// https://www.geograph.org.uk/photo/6056882 (11 February) and
// https://www.geograph.org.uk/photo/6336205 (4 December).
// Keep Alfred Close, the long south footway, north cycleway, w794652656,
// w308419369.2 and existing gateway n7432526258 unobstructed.
export const road: Vec2[] = [
  [1786.6, 2798.2],
  [1834.8, 2791.1],
  [1969.6, 2773.4],
  [2074.9, 2758.4],
]
const at = (s: number, r: number) => offset(road, s, r)
const runs = [
  [60.8, 68.44, -8.18, 1.72],
  [74.2, 81.5, -8.7, 1.39],
  [89.24, 96.32, -9.17, 1.95],
  [123.8, 135.57, -7.97, 2.54],
  [139.41, 148.87, -8.05, 2.69],
  [166.63, 180.68, -8.54, 1.91],
  [189.15, 194.9, -8.97, 1.56],
  [205.73, 221.19, -8.38, 2.22],
  [228.36, 235.25, -8.83, 2.29],
  [255.8, 275.82, -9.55, 1.96],
  [279.36, 286.12, -8.34, 1.68],
  [85.62, 98.22, 9.37, 1.56],
  [101.53, 115.81, 8.31, 1.98],
  [120.11, 125.47, 8.56, 1.87],
  [141.18, 149.47, 9.12, 1.73],
  [164.55, 174.9, 8.64, 1.67],
  [181.22, 191.98, 8.32, 1.83],
  [198.73, 204.47, 8.68, 1.15],
  [219.78, 227.38, 8.92, 1.95],
  [233.25, 242.47, 9.34, 1.61],
  [247.98, 254.43, 9.21, 2.02],
  [260.39, 268.31, 9.27, 1.29],
  [275.15, 284.46, 9.14, 1.45],
]
export const frontages: Yard = {
  // The Hollies view shows two levels of planting. Keep taller, loose
  // crowns behind the clipped hedge, leaving the wide drive breaks.
  shrubs: [
    [...at(140.35, -11.51), 3.72, '#576b3e'],
    [...at(143.11, -10.56), 3.07, '#62773b'],
    [...at(145.83, -13.16), 4.49, '#3d532e'],
    [...at(147.42, -9.98), 3.25, '#738038'],
    [...at(166.53, -10.83), 3.08, '#57662e'],
    [...at(168.67, -13.99), 3.68, '#607441'],
    [...at(171.84, -12.16), 3.34, '#475924'],
    [...at(174.68, -11.18), 3.81, '#394d26'],
    [...at(179.31, -9.53), 3.16, '#465b31'],
    [...at(190.24, -10.64), 3.71, '#495f31'],
    [...at(192.57, -9.62), 3.28, '#65742a'],
    [...at(193.69, -11.86), 4.19, '#3f512e'],
    [...at(237.85, 9.92), 3.44, '#4e6729'],
    [...at(241.22, 10.57), 2.77, '#576431'],
    [...at(258.05, 10.64), 3.87, '#394d2b'],
  ],
  edges: runs.map(([a, b, r, height], i) => ({
    kind: i % 3 ? 'hedge' : 'privet',
    line: parallel(road, a, b, r),
    height,
    depth: i % 2 ? 0.79 : 0.93,
    tint: ['#53612e', '#6a743d', '#475730', '#46572b'][i % 4],
  })),
}
export const posts = [
  [80.12, -7.31],
  [119.24, -7.32],
  [168.53, -7.38],
  [211.1, -7.23],
  [239.16, -6.58],
  [276.4, -6.81],
  [70.28, 6.95],
  [155.28, 7.26],
  [179.39, 6.45],
  [223.12, 6.84],
  [266.32, 6.97],
].map(([s, r]) => ({ point: at(s, r), yaw: r < 0 ? 0.14 : Math.PI + 0.14 }))
const tree = (
  s: number,
  v: number,
  h: number,
  d: number,
  g = 'Acer'
): [number, number, number, number, string] => [...at(s, v), h, d, g]
export default {
  bounds: [1790, 2749, 2076, 2802],
  ...guards(frontages),
  solids: [
    ...posts.map(({ point }, i): [string, Quad, number] => ['lamp-' + i, post(point, 0.17), 7.96]),
    ...bushes(frontages),
  ],
  trees: [
    tree(68.1, -11.4, 5.51, 5.2),
    tree(78.93, -8.18, 7.79, 5.52),
    tree(87.18, -11.9, 8.9, 6.8),
    tree(94.4, -10.62, 14.68, 10.45, 'Tilia'),
    tree(102.54, -9.93, 18.39, 12.64, 'Tilia'),
    tree(111.67, -9.39, 12.63, 9.76, 'Tilia'),
    tree(125.11, -11.08, 10.48, 5.72),
    tree(132.64, -8.75, 7.87, 5.78),
    tree(149.11, -17.58, 7.05, 5.62),
    tree(177.79, -11.13, 7.27, 5.93),
    tree(179.02, -14.9, 6.03, 4.67),
    tree(188.16, -10.91, 8.53, 6.45),
    tree(187.84, -16.23, 7.25, 5.21),
    tree(192.23, -19.88, 11.78, 7.45),
    tree(212.26, -11.37, 14.33, 10.61),
    tree(220.05, -10.57, 18.21, 10.47, 'Tilia'),
    tree(230.42, -10.45, 13.4, 8.23),
    tree(249.24, -9.48, 12.33, 8.41),
    tree(256.38, -9.64, 16.37, 12.37, 'Tilia'),
    tree(268.91, -11.54, 12.76, 10.41),
    tree(281.1, -10.22, 12.68, 9.87, 'Tilia'),
    tree(24.33, 10.13, 5.79, 4.41),
    tree(45.11, 12.95, 8.91, 6.38),
    tree(106.09, 10.71, 5.53, 5.35),
    tree(118.21, 12.96, 13.67, 10.68),
    tree(146.03, 12.31, 12.88, 9.37, 'Acer'),
    tree(166.21, 11.32, 18.21, 12.19, 'Tilia'),
    tree(188.05, 10.29, 10.83, 8.42),
    tree(199.25, 10.61, 11.69, 9.61),
    tree(228.06, 12.31, 14.89, 11.23),
    tree(243.76, 12.68, 6.06, 4.22),
    tree(252.61, 11.38, 12.36, 8.19),
    tree(259.12, 12.56, 13.24, 8.76, 'Betula'),
  ],
} satisfies PlacePlan
