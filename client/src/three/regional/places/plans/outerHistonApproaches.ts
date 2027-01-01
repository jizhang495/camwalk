import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, plot, post, thicketEnds, type Yard } from '../../yardPlan'

// December 2026 OSM. Three stops have a shelter, seat, departure display
// and tactile paving, the fourth is pole only. Only Brownlow inbound has
// a bin. Fit the waiting areas inside the cycle bypasses, clear of the
// mapped links to the walks. Exact cabin sizes and post offsets estimated.
// https://content.govdelivery.com/accounts/UKGCP/bulletins/2e5d99b
// https://bustimes.org/stations/050GAR381385
// https://bustimes.org/stops/0500CCITY007 and /0500CCITY015
const turn = Math.PI / 2
type Stand = [x: number, z: number, yaw: number]
type Stop = { id: string; flag: Stand; cabin?: [x: number, z: number, yaw: number, depth: number] }
export const stops: Stop[] = [
  { id: 'n533791422', flag: [-381.46, -2635.3, 0], cabin: [-380.52, -2630.72, -turn, 1.06] },
  { id: 'n533791426', flag: [-394.61, -2595.7, Math.PI] },
  {
    id: 'n533790844',
    flag: [-376.71, -2273.2, Math.PI - 0.084],
    cabin: [-377.61, -2282.72, turn + 0.084, 0.83],
  },
  { id: 'n533790851', flag: [-366.11, -2245.6, -0.084], cabin: [-365.61, -2244.65, -turn + 0.084, 0.82] },
]
export const binAt: Vec2 = [-381.34, -2637.19]
export const signals: Stand[] = [
  [-380.24, -2677.09, Math.PI],
  [-395.46, -2682.56, 0],
]
export const limit: Vec2 = [-409.12, -2835.2]
export const gilbert: Vec2 = [-352.91, -2111.76]
export const lamps: Stand[] = [
  [-397.9, -2866, -turn],
  [-393.07, -2832, -turn],
  [-388.83, -2800, -turn],
  [-384.26, -2769, -turn],
  [-379.99, -2738, -turn],
  [-377.74, -2706, -turn],
  [-377.85, -2674, -turn],
  [-374.95, -2641, -turn],
  [-382, -2311, turn],
  [-380.47, -2287, turn],
  [-374.46, -2229, turn],
  [-371, -2191, turn],
  [-369.14, -2153, turn],
  [-368.8, -2114, turn],
  [-369.11, -2076, turn],
]

// Hugh Venables, 2017. Retain the brick wall and timber garden boundary.
// The new islands and the mapped crossing have replaced the former stops.
// https://www.geograph.org.uk/photo/5470874
// N Chadwick's views from Gilbert Close, Brownlow and Blackhall.
// https://www.geograph.org.uk/photo/5223124
// https://www.geograph.org.uk/photo/5339773
// https://www.geograph.org.uk/photo/5223115
export const borders: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [
        [-398.09, -2898.63],
        [-394.89, -2851.9],
        [-390.83, -2823.2],
        [-387.27, -2797.9],
      ],
      height: 2.19,
      depth: 1.29,
      tint: '#57723f',
    },
    {
      kind: 'leaves',
      line: [
        [-418.7, -2884],
        [-416.87, -2856.21],
        [-415.37, -2848.39],
      ],
      height: 2.61,
      depth: 1.2,
      tint: '#556b38',
    },
    {
      kind: 'hedge',
      line: [
        [-411.3, -2810],
        [-406.1, -2784.9],
        [-403.52, -2764],
      ],
      height: 1.61,
      tint: '#516439',
    },
    {
      kind: 'privet',
      line: [
        [-398.74, -2732.3],
        [-396.67, -2716.4],
      ],
      height: 1.77,
      tint: '#5d7444',
    },
    {
      kind: 'leaves',
      line: [
        [-396.44, -2707.5],
        [-396.84, -2683],
        [-395.97, -2663],
        [-397.12, -2649.52],
      ],
      height: 1.86,
      depth: 0.92,
      tint: '#537241',
    },
    {
      kind: 'palings',
      line: [
        [-398.13, -2646.17],
        [-398.95, -2643.48],
        [-404.04, -2643.46],
      ],
      height: 1.19,
      tint: '#9e8b71',
    },
    {
      kind: 'hedge',
      line: [
        [-376.71, -2672.87],
        [-376.69, -2650.3],
      ],
      height: 1.8,
      tint: '#557336',
    },
    {
      kind: 'wall',
      line: [
        [-384.45, -2272.41],
        [-383.33, -2258.65],
        [-381.4, -2243.5],
        [-379.23, -2223.2],
      ],
      height: 1.93,
      tint: 'brick:#956553',
      coping: 'brick:#805644',
    },
    {
      kind: 'board',
      line: [
        [-360.41, -2264.87],
        [-359.79, -2253.37],
        [-358.42, -2245.22],
      ],
      height: 1.67,
      tint: '#897b67',
    },
    {
      kind: 'wall',
      line: [
        [-378.9, -2218.37],
        [-376.98, -2202.7],
        [-373.49, -2170.2],
        [-373.39, -2162.27],
      ],
      height: 1.96,
      tint: 'brick:#a07a57',
      coping: 'brick:#785744',
    },
    {
      kind: 'leaves',
      line: [
        [-373.17, -2159.79],
        [-372.97, -2135.11],
        [-373.58, -2127.91],
      ],
      height: 1.73,
      tint: '#566840',
    },
    {
      kind: 'leaves',
      line: [
        [-353.42, -2108.08],
        [-354.11, -2106.4],
        [-354.45, -2096.52],
      ],
      height: 1.95,
      depth: 0.92,
      tint: '#446131',
    },
    {
      kind: 'board',
      line: [
        [-353.31, -2084.72],
        [-350.59, -2084.86],
      ],
      height: 1.69,
      tint: '#745b46',
    },
    {
      kind: 'privet',
      line: [
        [-354.32, -2076.82],
        [-354.67, -2063.43],
        [-355.21, -2051.1],
      ],
      height: 1.65,
      tint: '#54713d',
    },
  ],
  shrubs: [
    [-393.12, -2841, 2.7, '#527034'],
    [-392.21, -2836, 2.84, '#607b42'],
    [-390.36, -2822.44, 2.62, '#4f6f43'],
    [-407.37, -2790, 2.04, '#517039'],
    [-405.77, -2777, 1.83, '#577537'],
    [-398.21, -2652.4, 2.47, '#62833d'],
    [-397.69, -2648.84, 2.96, '#607c3f'],
    [-400.8, -2644.31, 1.71, '#466343'],
    [-359.63, -2267.08, 2.02, '#4c6b39'],
    [-357.77, -2242.65, 2.39, '#62753a'],
    [-358.94, -2237.3, 1.74, '#547338'],
    [-356.55, -2236.24, 1.44, '#617244'],
    [-353.27, -2096.22, 2.23, '#5a7333'],
    [-352.15, -2083.9, 1.18, '#5c7939'],
  ],
}
const { walls, solids } = guards(borders)
const ways = [
  'w4679010',
  'w997290745',
  'w51772501',
  'w993329362',
  'w993329352',
  'w1556409907',
  'w993329353',
  'w44143179',
  'w993329349',
  'w993329350',
  'w993329358',
]

export default {
  bounds: [-422, -2901, -349, -2050],
  ways,
  unraised: ways,
  mouths: { w4076128: 1.65, w4076156: 1.65, w136504613: 3.92, w4076002: 1.5 },
  walls: [
    ...walls,
    ...stops.flatMap(({ id, cabin }): NonNullable<PlacePlan['walls']> => {
      if (!cabin) return []
      const [x, z, yaw, d] = cabin
      const [a, b, c, e] = plot([x, z], yaw, 3.11, d - 0.1)
      return [[id, [e, a, b, c], 0.07, 2.29]]
    }),
  ],
  solids: [
    ...solids,
    ...bushes(borders),
    ...thicketEnds(borders),
    ['bin', post(binAt, 0.43), 1.11],
    ['plate', plot(gilbert, Math.PI, 1.3, 0.07), 1],
    ...[...lamps, ...signals, ...stops.map((s) => s.flag), limit].map(
      ([x, z], i): NonNullable<PlacePlan['solids']>[number] => ['post-' + i, post([x, z], 0.15), 3]
    ),
    ...stops.flatMap(({ id, cabin }): NonNullable<PlacePlan['solids']> => {
      if (!cabin) return []
      const [x, z, yaw, d] = cabin
      const u = -0.25,
        v = -d / 2 + 0.28
      return [
        [
          id + '-seat',
          plot(
            [x + u * Math.cos(yaw) + v * Math.sin(yaw), z - u * Math.sin(yaw) + v * Math.cos(yaw)],
            yaw,
            2.21,
            0.3
          ),
          0.57,
        ],
      ]
    }),
  ],
  // Estimated from the tree lines visible on the approaches and the
  // 2022 EA surface. The old Carisbrooke trees cannot stand on the
  // new cycle tracks. Keep trunks in the surviving strips of grass.
  trees: [
    [-419.09, -2901, 14.41, 12.09],
    [-417.8, -2886, 9.16, 8.91],
    [-419.05, -2870, 8.46, 9.82],
    [-417.23, -2853, 7.76, 8.3],
    [-398.8, -2903, 9.35, 8.96],
    [-396.18, -2887, 9.21, 10.76],
    [-394.98, -2874, 10.84, 9.73],
    [-393.51, -2859, 9.05, 9.4],
    [-390.63, -2846, 10.78, 12.04],
    [-389, -2832.45, 9.64, 10.83],
    [-387.75, -2819.61, 10.27, 10.66],
    [-384.86, -2809.5, 9.11, 9.76],
    [-412.13, -2822.86, 10.93, 9.84, 'Betula'],
    [-411.17, -2801.41, 8.76, 8.14],
    [-408.01, -2784.75, 8.52, 7.64],
    [-404.02, -2762.64, 7.31, 7.84],
    [-401.91, -2744.86, 8.28, 8.39],
    [-400.12, -2717.61, 10.91, 10.7],
    [-398.87, -2698.62, 8.52, 8.1],
    [-397.46, -2689.43, 9.53, 8.98],
    [-398.95, -2673.2, 7.64, 8.21],
    [-398.76, -2655.16, 9.34, 9.69],
    [-400.89, -2647.66, 9.25, 7.5],
    [-380.96, -2787.66, 7.56, 7.3],
    [-379.76, -2763.36, 6.84, 7.13],
    [-378.99, -2752.21, 10.35, 9.42],
    [-377.76, -2730.55, 6.63, 6.17],
    [-376.21, -2698.72, 8.72, 8.93],
    [-375.08, -2693.64, 7.59, 7.41],
    [-374.16, -2674.26, 8.08, 7.66],
    [-373.35, -2664.41, 7.52, 7.69],
    [-370.49, -2642.44, 11.56, 10.84],
    [-384.78, -2301.89, 7.6, 7.19],
    [-385.63, -2278.2, 6.94, 7.39],
    [-384.27, -2251.46, 8.67, 8.22],
    [-376.32, -2238.74, 7.72, 7.16],
    [-375.58, -2225.91, 8.58, 8.02],
    [-364.54, -2284.63, 6.52, 6.84],
    [-361.47, -2267.78, 7.9, 7.65],
    [-356.48, -2251.56, 7.52, 6.1],
    [-355.34, -2241.03, 8.22, 7.82],
    [-352.83, -2225.64, 6.07, 6.82],
    [-373.52, -2208.3, 8.06, 8.57],
    [-371.17, -2188.62, 10.98, 10.23],
    [-369.36, -2173, 8.63, 7.98],
    [-368.91, -2161, 6.8, 6.9],
    [-368.41, -2141.36, 7.97, 7.29],
    [-368.27, -2129.34, 7.8, 7.48],
    [-371.93, -2119.42, 8.56, 8.31],
    [-368.81, -2103.58, 8.64, 8.93],
    [-369.48, -2089.77, 8.72, 8.2],
    [-370.29, -2077.84, 8.44, 8.32],
    [-371.44, -2064.16, 7.91, 7.85],
    [-372.38, -2048.66, 7.18, 7.35],
    [-350.78, -2103.61, 8.8, 8.29],
    [-353.01, -2098.1, 7.9, 7.89],
    [-351.02, -2110.1, 7.11, 7.14],
    [-353.04, -2064.9, 8.21, 7.87],
  ],
} satisfies PlacePlan
