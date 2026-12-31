import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, type Quad } from '../../yardPlan'

// Cledara Abbey Stadium, w3752661. The three public approaches end at
// closed turnstiles. Follow the outer edges of the four mapped stands
// and avoid the service aisles, the brook and the public cycleway.
// https://cdn.cambridgeunited.com/sites/default/files/2026-08/Search%20Policy.pdf#page=1
// https://www.geograph.org.uk/photo/7658822
export const gates: Vec2[][] = [
  [
    [2476.5, -966.6],
    [2470.54, -967.59],
    [2465.04, -954.82],
    [2448.33, -862.89],
  ],
  [
    [2448.33, -862.89],
    [2442.74, -832.13],
  ],
  [
    [2442.74, -832.13],
    [2548.27, -815.35],
    [2549.9, -847.8],
  ],
  [
    [2564.5, -936.5],
    [2568.06, -959.63],
    [2545.7, -962.9],
  ],
  [
    [2505.7, -969.2],
    [2499.32, -969.56],
  ],
]

// Four 37 m pylons close to the pitch corners. Positions fitted to the
// 2022 and 2023 public views, not surveyed. The map omits the towers.
export const towers: Vec2[] = [
  [2557, -944.4],
  [2476.8, -960.5],
  [2535.1, -834.6],
  [2454.1, -847.9],
]
export const lamp: Vec2 = [2400.91, -848.56]
export const markers: Vec2[] = [
  [2397.43, -846.3],
  [2402.23, -848.94],
]
const junction: Vec2[] = [
  [2408.9, -849.6],
  [2411.4, -847.2],
]
// w495004439 runs centreline to centreline. Only dress the flight
// between the edge of FP12 and the fork for the sloping approach.
export const path = [offset(junction, 2.24, 0), offset(junction, 4.22, 0)]
export const handrails = [
  [offset(junction, 1.75, -1.33), offset(junction, 4.48, -1.33)],
  [offset(junction, 2.32, 1.33), offset(junction, 3.44, 1.33)],
]

// The two walks meet a line of trees along Coldham's Brook. Positions
// and spreads are estimates from the 1 m EA canopy and the public views.
// Keep trunks off the banks, parking bays and both bridge approaches.
// The photographs do not identify individual species.
const trees: NonNullable<PlacePlan['trees']> = [
  [2478.2, -985.8, 8.3, 4.2],
  [2481, -992, 7.1, 4.2],
  [2484, -1000, 13.4, 8.2],
  [2486.4, -1006.3, 12.1, 7.2],
  [2490, -1015.7, 14.7, 9.4],
  [2495.3, -1024.3, 9.1, 5.4],
  [2494.7, -1039.3, 7.5, 4.6],
  [2427.8, -893.5, 8.7, 5.3],
  [2434.1, -891.1, 12.9, 7.2],
  [2425, -878, 6.6, 5.7],
  [2413, -831, 6.2, 5.4],
  [2414.8, -828.7, 5.7, 4.7],
]

// Use the western part of w204165100 for the row of parked cars.
// Leave the service lane w204165101 and the lounge entrance clear.
export const west: Vec2[] = [
  [2502.1, -1039.96],
  [2486.7, -996.08],
]
export const cars = [
  ...[2, 3, 1, 4, 6, 0].map((colour, i) => {
    const s = 19.5 + i * 3.08
    return parked(offset(west, s, -3.7), offset(west, s, -7.2), colour, 0.94 + 0.025 * (i % 3))
  }),
  ...[4, 2, 1].map((colour, i) => {
    const s = 31.82 + i * 3.08
    return parked(offset(west, s, -10.05), offset(west, s, -13.6), colour, 0.95)
  }),
]
export const forecourtRail: Vec2[] = [
  [2520.37, -1034],
  [2515.1, -1035.06],
]
export const apron: Vec2[] = [
  [2502.1, -1039.96],
  [2531.45, -1035.21],
  [2535.9, -1026],
  [2527.2, -1029],
  [2516.2, -998.1],
  [2524.9, -995],
  [2545.7, -962.9],
  [2505.7, -969.2],
  [2499.32, -969.56],
  [2502.9, -990.5],
  [2483.6, -993.8],
]

type Wall = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [2391, -1041, 2569, -815],
  trees,
  walls: [
    ...gates.map((line, i): Wall => ['perimeter-' + i, line, 0.19, 2.6]),
    ...handrails.map((line, i): Wall => ['steps-' + i, line, 0.068, 0.91]),
    ['forecourt', forecourtRail, 0.113, 1.08],
  ],
  solids: [
    ...towers.map((p, i): [string, Quad, number] => ['mast-' + i, plot(p, 0, 3.37, 3.37), 37]),
    ...guards({ cars }).solids,
    ...markers.map((p, i): [string, Quad, number] => ['marker-' + i, plot(p, 0, 0.18, 0.18), 1.05]),
    ['lamp', plot(lamp, 0, 0.162, 0.162), 6.06],
  ],
} satisfies PlacePlan
