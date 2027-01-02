import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Quad, type Yard } from '../../yardPlan'

// Fendon Road and Queen Edith's Way, opened in July 2020.
// https://www.cambridgeshire.gov.uk/residents/travel-roads-and-parking/transport-projects/cycling-pedestrian-improvements/fendon-road-and-queen-ediths-way-roundabout
// Each local X axis runs from the zebra towards the roundabout. The red ring
// crosses further in, especially on the east arm beside the driveway. Metres
// measured along the mapped arms from the four pedestrian crossing paths.
// w833579573, w834764701, w1292054826 and w1292054827 stay open.
export const arms = [
  { origin: [2150.41, 2727], yaw: -1.84724, half: 4, cycle: 4.27, track: 7.15 },
  { origin: [2171.37, 2745.1], yaw: -3.01237, half: 2.95, cycle: 9.34, track: 5.94 },
  { origin: [2129.65, 2770.01], yaw: 0.996, half: 4, cycle: 4.53, track: 7.38 },
  { origin: [2119.05, 2752.39], yaw: 0.13537, half: 4, cycle: 4.29, track: 6.37, inner: 7.11 },
].map(({ origin, yaw, half, cycle, track, inner }) => {
  const at = frameAt(origin as Vec2, yaw)
  const setback = half < 3 ? 0.96 : 0.385
  const beacons = [at(2.28, -half - setback), at(inner ?? 2.28, half + setback + 0.09)]
  return { at, yaw, half, cycle, track, beacons }
})

export const roundabout = ['w521543291', 'w4040906', 'w521543293', 'w521543292']
const junction = [...roundabout, 'w3986537', 'w3904050', 'w833581034', 'w833581036', 'w437192879']
const tracks = [
  'w832691534',
  'w832780893',
  'w835078947',
  'w832780895',
  'w1292054825',
  'w1292054824',
  'w832780896',
  'w835078946',
  'w832780898',
  'w834776085',
]

// The warning sign on the eastern verge and low white boundary of the flats
// in Geograph 7714533 and 8077624. Keep the forecourt opening at the north.
// Slim streetlights and the double head over the central bed.
export const columns: [at: Vec2, yaw: number][] = [
  [[2137.44, 2733.66], 0.28],
  [[2167.87, 2749.16], 3.04],
  [[2126.47, 2756.64], 1.48],
  [[2142.8, 2749.8], 1.45],
]
export const warning: Vec2 = [2167.08, 2686.79]
export const court: Yard = {
  paving: [
    {
      ring: [
        [2171.15, 2696.97],
        [2175.28, 2681.6],
        [2188.83, 2685.1],
        [2184.08, 2700.89],
      ],
      finish: 'herringbone:#a49c8e',
    },
    {
      ring: [
        [2171.92, 2697.08],
        [2168.54, 2709.73],
        [2165.91, 2708.87],
        [2169.86, 2696.49],
      ],
      finish: 'flags:#aaa9a1',
    },
  ],
  cars: [
    parked([2176.55, 2692.13], [2174.63, 2691.61], 3, 0.95),
    parked([2175.71, 2694.98], [2173.76, 2694.42], 0, 0.965),
  ],
  edges: [
    {
      kind: 'wall',
      line: [
        [2171.69, 2685.93],
        [2168.54, 2700.29],
      ],
      height: 0.51,
      depth: 0.27,
      tint: 'render:#e5e4dd',
      coping: 'stone:#aba697',
    },
    {
      kind: 'wall',
      line: [
        [2168.26, 2701.56],
        [2166.41, 2708.45],
      ],
      height: 0.51,
      depth: 0.27,
      tint: 'render:#e5e4dd',
      coping: 'stone:#aba697',
    },
    {
      kind: 'board',
      line: [
        [2162.28, 2728.79],
        [2163.06, 2732.88],
        [2166.28, 2735.24],
        [2179.33, 2733.46],
      ],
      height: 1.7,
      tint: '#837a70',
    },
    {
      kind: 'board',
      line: [
        [2118.17, 2741.31],
        [2120.45, 2740.8],
        [2124, 2735.19],
        [2127.06, 2732.15],
        [2131.95, 2728.39],
      ],
      height: 1.03,
      tint: '#8b8377',
    },
  ],
}
const features = guards(court)
export default {
  bounds: [2106, 2681, 2189, 2785],
  ways: [...junction, ...tracks, 'w833581035'],
  unraised: junction,
  homes: ['w172927800'],
  walls: features.walls,
  solids: [
    ...features.solids,
    ['warning', post(warning), 3.7],
    ...columns.map(([at], i): [string, Quad, number] => ['column-' + i, post(at, 0.17), 8.6]),
    ...arms.flatMap(({ beacons }, i) =>
      beacons.map((at, j): [string, Quad, number] => [`beacon-${i}-${j}`, post(at), 3.2])
    ),
  ],
  // TL4555 first returns, 11 December 2019. Short bare crowns estimated
  // from the 2023-25 photographs. Trunks centred in the measured verge,
  // keeping the footways and vehicle crossovers clear. Species estimated.
  trees: [
    [2154.19, 2693.32, 8.8, 5.98, 'Tilia'],
    [2158.43, 2679.97, 10, 6.8, 'Tilia'],
    [2164.93, 2659.52, 9.4, 6.39, 'Tilia'],
    [2171.34, 2638.87, 9, 6.12, 'Tilia'],
    [2174.4, 2628.83, 10, 6.8, 'Tilia'],
    [2179.51, 2612.09, 11.2, 7.62, 'Tilia'],
    [2193.81, 2565.22, 9.6, 6.53, 'Tilia'],
    [2197.61, 2552.79, 9, 6.12, 'Tilia'],
    [2183.04, 2640.35, 10.7, 7.28, 'Tilia'],
    [2191.21, 2613.57, 11.5, 7.82, 'Tilia'],
    [2204.34, 2570.53, 9.1, 6.19, 'Tilia'],
    [2211.05, 2548.53, 10.1, 6.87, 'Tilia'],
    [2206.69, 2523.59, 11.3, 7.68, 'Tilia'],
    [2209.41, 2515.01, 7.6, 5.17, 'Tilia'],
    [2214.84, 2497.85, 8.5, 5.78, 'Tilia'],
    [2220.57, 2479.74, 10.7, 7.28, 'Tilia'],
    [2225.1, 2465.44, 9.4, 6.39, 'Tilia'],
    [2230.23, 2449.23, 8.8, 5.98, 'Tilia'],
    [2235.36, 2433.02, 9.8, 6.66, 'Tilia'],
    [2240.19, 2417.77, 12.3, 8.36, 'Tilia'],
    [2215.66, 2533.77, 8, 5.44, 'Tilia'],
    [2221.39, 2515.66, 8.7, 5.92, 'Tilia'],
    [2225.61, 2502.31, 8.3, 5.64, 'Tilia'],
    [2230.75, 2486.1, 12.8, 8.7, 'Tilia'],
    [2236.18, 2468.94, 9.7, 6.6, 'Tilia'],
    [2241.91, 2450.83, 8.4, 5.71, 'Tilia'],
    [2247.04, 2434.62, 10.6, 7.21, 'Tilia'],
    [2252.48, 2417.46, 13.2, 8.98, 'Tilia'],
    [2250.32, 2383.61, 11.2, 7.62, 'Tilia'],
    [2260.41, 2390.62, 12.5, 8.5, 'Tilia'],
    [2164.69, 2697.16, 9.87, 8.4, 'Tilia'],
    [2172.88, 2731.12, 14.8, 13.6, 'Acer'],
    [2181.07, 2729.64, 11.7, 11.45, 'Acer'],
    [2109.78, 2724.05, 10.48, 7.52, 'Acer'],
    [2112.41, 2731.8, 9.83, 7.69, 'Acer'],
    [2117.39, 2736.21, 6.74, 6.8, 'Acer'],
    [2100.14, 2741.46, 7.57, 6.34, 'Acer'],
    [2108.53, 2769.2, 8.93, 7.45, 'Acer'],
    [2188.78, 2731.31, 11.46, 10.55, 'Tilia'],
    [2181.36, 2756.33, 12.54, 10.54, 'Tilia'],
    [2188.85, 2754.32, 12.41, 9.32, 'Acer'],
    [2134.35, 2724.6, 13.1, 12.8, 'Fraxinus'],
  ],
} satisfies PlacePlan
