import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, plot, post, type Yard } from '../../yardPlan'

// Hugh Venables, 13 October 2020, https://www.geograph.org.uk/photo/6655199.
// The shared cycle path passes between the utility strip and the bow fence.
// Keep the west and east gates on service way w31278728 clear at both ends.
export const fence: Vec2[] = [
  [3192.02, -952.53],
  [3249.5, -948.87],
]
export const board: Vec2 = [3212.91, -952.89]
export const mast: Vec2 = [3210.85, -946]
export const box: Vec2 = [3212.71, -945.86]
export const bins: Vec2[] = [
  [3227.3, -945.15],
  [3228.1, -945.06],
]
export const forecourt: Yard = {
  paving: [
    {
      ring: [
        [3191.38, -981.98],
        [3254.18, -977.74],
        [3252.7, -958.31],
        [3250.3, -949.02],
        [3191.92, -952.72],
        [3190.14, -962.9],
      ],
      finish: 'asphalt:#747173',
    },
    {
      ring: [
        [3202.86, -947.49],
        [3234.55, -945.69],
        [3234.99, -942.51],
        [3233.15, -941.31],
        [3203.72, -942.05],
        [3201.57, -942.97],
      ],
      finish: 'aggregate:#b09f8a',
    },
  ],
  cars: [
    parked([3199.45, -973.97], [3199.15, -970.03], 6),
    parked([3211.77, -974.11], [3211.62, -970.44], 2),
    parked([3214.32, -973.98], [3214.61, -977.78], 5),
    parked([3235.04, -972.52], [3235.47, -968.56], 1),
    parked([3242.72, -971.68], [3242.92, -975.38], 6),
    parked([3237.37, -953.68], [3237.15, -950.39], 1),
  ],
  shrubs: [
    [3196.27, -953.41, 1.39, '#637143'],
    [3208.77, -954.01, 1.54, '#465a35'],
    [3211.03, -953.21, 1.04, '#466132'],
    [3215.39, -952.1, 1.09, '#658043'],
    [3217.67, -952.66, 1.39, '#567238'],
    [3220.07, -952.1, 1.17, '#486033'],
    [3231.06, -951.86, 1.54, '#617638'],
    [3248.14, -949.98, 1.27, '#43532d'],
  ],
}

// N Chadwick, 5 October 2020, https://www.geograph.org.uk/photo/6891201.
// The median tapers sooner in the mapped carriageways. Keep the twin
// heads on its last full-width section and the filter beside the turn.
export const signals: [Vec2, number][] = [
  [[3303.9, -932.13], -1.716],
  [[3291.2, -925.26], -1.716],
  [[3305, -915.1], 1.47],
  [[3333.63, -925.07], 1.397],
  [[3324.48, -933.03], 2.731],
  [[3332.97, -933.53], 2.731],
]
export const lamps: [Vec2, number][] = [
  [[3215.16, -945.85], 0],
  [[3246.72, -943.51], 0],
  [[3274.55, -938.55], -0.15],
  [[3298.97, -935.41], -0.15],
  [[3290.84, -916.69], 3.04],
  [[3332, -908.77], 2.96],
  [[3339.08, -925.29], -0.17],
]
const { solids } = guards(forecourt)
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [3189, -983, 3355, -908],
  walls: [['front', fence, 0.064, 1.74]],
  solids: [
    ...solids,
    ...bushes(forecourt),
    ...bins.map((at, i): Solid => ['bin-' + i, post(at, 0.69), 1.25]),
    ['box', plot(box, -0.07, 1.47, 0.52), 1.46],
    ['mast', post(mast, 0.37), 12.5],
    ['directory', plot(board, -0.063, 1.55, 0.23), 5.16],
    ...lamps.map(([at], i): Solid => ['lamp-' + i, post(at, 0.18), i ? 10.2 : 12.28]),
    ...signals.map(([at], i): Solid => ['signal-' + i, post(at, 0.14), 3.95]),
  ],
  trees: [
    [3178.84, -953.4, 9.81, 6.37],
    [3184.22, -952.91, 9.94, 5.64],
    [3201.44, -944.32, 5.79, 3.87],
    [3200.46, -958.32, 7.98, 6.43],
    [3224.09, -945.52, 9.86, 8.73],
    [3232.11, -944.41, 11.41, 9.26],
    [3248.14, -943.52, 8.67, 5.83],
    [3265.48, -940.08, 11.52, 8.36],
    [3271.84, -938.87, 14.66, 9.81],
    [3284.27, -937.46, 11.68, 8.72],
    // The view through the junction shows a much denser backdrop by
    // the cemetery. Keep gaps for the Ditton turn and the service drive.
    [3296, -935.5, 10.42, 8.82],
    [3304.59, -934.26, 12.72, 10.74],
    [3315.86, -932.18, 13.38, 11.84],
    [3319.3, -940.5, 14.53, 9.64],
    [3338.6, -938.1, 13.79, 12.44],
    [3340.57, -927.42, 11.42, 10.12],
    [3345.28, -932.8, 17.73, 12.61],
    [3355.08, -929.12, 11.34, 10.49],
    [3359.14, -933.87, 14.03, 13.55],
    [3364.24, -927.68, 14.41, 12.93],
    [3372.51, -924.53, 12.72, 11.36],
    [3379.48, -921.44, 15.77, 12.63],
    [3388.57, -919.3, 13.2, 11.91],
    [3395.06, -915.73, 15.31, 12.42],
    [3328.49, -904.52, 8.43, 5.92],
    [3344.87, -905.12, 11.18, 9.45],
    [3354.45, -904.2, 8.27, 7.29],
    [3373.47, -900.4, 10.86, 9.82],
  ],
} satisfies PlacePlan
