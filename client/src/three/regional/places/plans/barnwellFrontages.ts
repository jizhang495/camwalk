import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, post, type Quad, type Yard } from '../../yardPlan'

// Newmarket Road from Papermills looking east. Match the existing 4 m
// half-width of w54202529 and keep the separate north cycleway and
// eastbound bus stop (abbeyRoadside). Distances run east, opposite the way.
export const ditton: Vec2[] = [
  [2571.2, -1033.1],
  [2624.1, -1016],
]
export const fields: Vec2[] = [
  [2624.1, -1016],
  [2716.7, -980.6],
]
export const alongFields = (m: number, r: number) => offset(fields, m, r)
export const angle = -Math.atan2(35.4, 92.6)
export const stop = offset(ditton, 28.65, 7.27)
export const bin = offset(ditton, 24.75, 7.04)
export const stopYaw = Math.PI - Math.atan2(17.1, 52.9)
export const stone = alongFields(65.08, 4.381)
export const pole = alongFields(65.18, 5.463)
export const button = 40.742
export const crossing: Vec2[] = [
  [2481.8, -1059.6],
  [2480.6, -1047.2],
]
export const dittonWalk: Vec2[] = [
  [2534.5, -1049.8],
  [2543.2, -1087.2],
]
export const refugeAngle = -Math.atan2(8.7, 37.2)

// The two ends of the narrow island leave a cut-through along the
// designated crossing w951297732. The other crossing has no island.
export const noses: [Vec2, number][] = [
  [offset(dittonWalk, 1.035, 0), refugeAngle],
  [offset(dittonWalk, 6.067, 0), refugeAngle + Math.PI],
]
export const signals: [Vec2, number][] = [
  [alongFields(button - 2, -4.38), angle - Math.PI / 2],
  [alongFields(button + 2, 4.38), angle + Math.PI / 2],
  [[2478.51, -1057.51], -1.786],
  [[2483.52, -1045.63], 1.352],
]
export const columns: [Vec2, number][] = [
  [[2467.834, -1063.386], -0.217],
  [[2518.891, -1050.163], -0.245],
  [[2564.47, -1029.81], 2.889],
  [offset(ditton, 37.4, 4.389), stopYaw],
  [alongFields(12.78, 4.42), Math.PI + angle],
  [alongFields(93.29, 4.43), Math.PI + angle],
]
// Public street name plate on the fence at the western foot of the lane.
export const lane: Vec2 = [2646.134, -995.484]
export const laneYaw = 1.515
export const seat: Vec2 = [2525.18, -1051.731]
export const seatYaw = -0.234
export const yard: Yard = {
  edges: [
    {
      kind: 'board',
      line: [
        [2667.296, -1017.07],
        [2664.827, -1010.308],
      ],
      height: 1.306,
      tint: '#a0927b',
    },
    {
      kind: 'hedge',
      line: [
        [2673.53, -1014.683],
        [2671.022, -1007.97],
      ],
      height: 1.272,
      tint: '#546033',
    },
    {
      kind: 'rails',
      line: [
        [2461.81, -1066.627],
        [2464.995, -1064.371],
        [2468.93, -1063.632],
      ],
      height: 0.995,
      tint: 'gault:#917d57',
    },
    {
      kind: 'wall',
      line: [
        [2473.527, -1066.13],
        [2472.898, -1063.212],
        [2482.469, -1061.641],
        [2493.542, -1059.493],
        [2502.717, -1058.623],
      ],
      height: 1.932,
      tint: 'gault:#a69571:#887b64:0.65',
      coping: 'gault:#9a8a67',
    },
    {
      kind: 'hedge',
      line: [
        [2474.172, -1067.704],
        [2475.794, -1065.389],
        [2480.963, -1064.227],
      ],
      height: 2.304,
      tint: '#46552d',
    },
  ],
  paving: [
    {
      ring: [
        [2661.317, -1019.322],
        [2673.467, -1014.82],
        [2670.695, -1007.173],
        [2658.363, -1011.483],
      ],
      finish: 'herringbone:#afaca5',
      y: -0.019,
    },
    {
      ring: [
        [2468.905, -1063.19],
        [2470.14, -1067.062],
        [2473.422, -1066.263],
        [2472.464, -1061.21],
        [2468.65, -1062.059],
      ],
      finish: 'aggregate:#b4a587',
      y: -0.021,
    },
    {
      ring: [
        [2482.142, -1061.89],
        [2503.541, -1058.695],
        [2526.455, -1053.278],
        [2529.928, -1067.32],
        [2535.105, -1066.407],
        [2532.225, -1054.148],
        [2530.347, -1048.137],
        [2529.494, -1048.048],
        [2482.019, -1056.964],
      ],
      finish: 'asphalt:#aaa399',
      y: -0.012,
    },
  ],
  cars: [
    parked([2661.938, -1014.781], [2660.946, -1012.136], 1, 0.903),
    parked([2471.234, -1064.505], [2472.11, -1067.109], 3, 0.824),
  ],
  bins: [
    [2665.684, -1014.475, -0.311, '#454847'],
    [2665.461, -1013.79, -0.33, '#2c4b6b'],
    [2665.228, -1013.112, -0.344, '#395738'],
    [2472.854, -1062.514, -0.21, '#3d6085'],
    [2473.549, -1062.41, -0.21, '#626460'],
  ],
  shrubs: [
    [2465.834, -1064.294, 0.723, '#6a773b'],
    [2467.796, -1063.91, 0.61, '#677035'],
    [2464.335, -1065.243, 0.9, '#4c5a30'],
    [2463.026, -1065.953, 1.635, '#607138'],
    [2468.241, -1063.852, 0.714, '#69703d'],
    [2645.161, -996.288, 1.488, '#43572e'],
    [2645.146, -994.771, 1.372, '#344823'],
  ],
}

const guardsAtHouse = guards(yard)
export default {
  bounds: [2458, -1069, 2712, -977],
  homes: ['w169740929', 'w430080443'],
  trees: [
    [2645.013, -995.43, 8.57, 5.19],
    [2460.535, -1068.843, 7.84, 5.23],
    [2461.277, -1065.462, 5.35, 4.678],
    // Distinct high returns in the EA survey west of the mill garden.
    [2484.186, -1071.528, 16.637, 9.349],
    [2485.579, -1079.425, 18.754, 11.047],
    [2480.617, -1080.207, 13.938, 7.054],
    [2497.096, -1063.895, 11.293, 7.712],
    [2498.342, -1070.24, 6.814, 5.496],
    [...alongFields(76.656, 7.521), 6.682, 4.356],
  ],
  walls: [
    ...guardsAtHouse.walls,
    [
      'pickets',
      [
        [2645.949, -994.579],
        [2646.05, -996.393],
      ],
      0.083,
      1.327,
    ],
  ],
  solids: [
    ...guardsAtHouse.solids,
    ...columns.map(([p], i): [string, Quad, number] => ['lamp-' + i, post(p, 0.18), 9.34]),
    ...noses.map(([p, yaw], i): [string, Quad, number] => ['bollard-' + i, plot(p, yaw, 0.34, 0.21), 1.1]),
    ...signals.map(([p], i): [string, Quad, number] => ['signal-' + i, post(p, 0.138), 3.7]),
    ['lane', plot(lane, laneYaw, 1.17, 0.081), 1.14],
    ['seat', plot(seat, seatYaw, 1.59, 0.546), 0.91],
    ['stone', plot(stone, angle, 0.399, 0.381), 0.861],
    ['post', post(pole, 0.221), 5.36],
    ['shelter', plot(stop, stopYaw, 4.066, 1.358), 2.356],
    ['bin', plot(bin, stopYaw, 0.553, 0.551), 1.206],
  ],
} satisfies PlacePlan
