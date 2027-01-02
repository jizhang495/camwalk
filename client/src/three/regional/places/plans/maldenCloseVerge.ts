import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, plot, post, type Yard } from '../../yardPlan'

// North side of Newmarket Road at Malden Close. N Chadwick, 5 October
// 2020, https://www.geograph.org.uk/photo/6891199. Use the timber and
// masonry now seen beyond the wide entrance in John Sutton's photograph
// of 13 September 2025, https://www.geograph.org.uk/photo/8147646.
export const board: Vec2 = [2965.16, -941.77]
export const boardYaw = -1.09
export const warning: Vec2 = [2992.13, -936.79]
export const piers: Vec2[] = [
  [2974.82, -940.96],
  [2981.21, -940.8],
  [2987.78, -940.66],
  [2991.42, -940.58],
]
export const pierBrick = 'gault:#aea17f:#7c735c:0.42'
const cap = 'stone:#ccc4aa'

export const garden: Yard = {
  paving: [
    // Level grass below the sapling opposite the Malden Close turn.
    // The kerbs drop on both sides of the road here.
    {
      ring: [
        [2970, -936.86],
        [2965.88, -936.96],
        [2965.93, -939.07],
        [2970.05, -938.97],
      ],
      y: -0.003,
      finish: 'grass:#b3c985',
    },
    // Client parking behind the clipped hedge at 617. The entrance
    // stays open, as does the separate drive up the west side.
    {
      ring: [
        [2955.76, -941.15],
        [2962.29, -940.85],
        [2962.74, -948.73],
        [2967.09, -948.44],
        [2970.35, -971.29],
        [2966.48, -971.78],
        [2966.86, -977.46],
        [2955.46, -979.94],
        [2954.18, -949.08],
        [2956.11, -948.96],
      ],
      finish: 'asphalt:#716e68',
    },
    // Lighter dressed strip between the grass verges.
    {
      ring: [
        [2955.75, -941.54],
        [2962.3, -941.23],
        [2962.51, -938.32],
        [2963.27, -937],
        [2954.46, -937.42],
        [2955.53, -938.73],
      ],
      y: 0.088,
      finish: 'aggregate:#ceba9d',
    },
    {
      ring: [
        [2974.81, -940.62],
        [2981.24, -940.48],
        [2984.13, -961.73],
        [2988.83, -961.42],
        [2989.61, -969.24],
        [2975.83, -970.85],
      ],
      finish: 'aggregate:#968c7b',
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [
        [2962.87, -948.1],
        [2962.65, -941.59],
        [2965.52, -941.52],
      ],
      tint: '#596a35',
      height: 0.91,
      depth: 0.68,
    },
    {
      kind: 'palings',
      line: [
        [2965.62, -941.18],
        [2974.67, -940.97],
      ],
      tint: '#837a6a',
      height: 1.12,
    },
    {
      kind: 'wall',
      line: [
        [2981.28, -940.81],
        [2991.46, -940.58],
      ],
      tint: pierBrick,
      coping: cap,
      height: 0.44,
    },
    {
      kind: 'privet',
      line: [
        [2996.66, -940.86],
        [2997.64, -947.24],
      ],
      height: 2.48,
      depth: 0.83,
      tint: '#536237',
    },
  ],
  shrubs: [
    [2964.6, -943.44, 1.63, '#395730'],
    [2966.63, -942.44, 1.37, '#475e32'],
    [2971.46, -941.89, 0.82, '#64824d'],
    [2973.23, -943.55, 2.89, '#48643e'],
    [2983.21, -943.62, 1.75, '#565d32'],
    [2985.18, -941.39, 0.77, '#7d884b'],
    [2986.14, -941.28, 0.74, '#57673d'],
    [2989.14, -941.16, 0.67, '#668048'],
  ],
  cars: [
    parked([2964.73, -954.27], [2964.42, -951.19], 6),
    parked([2965.19, -959.7], [2965.45, -962], 2),
    parked([2979.24, -945.28], [2979.09, -941.82], 1, 0.96),
    parked([2991.53, -945.34], [2991.02, -942.5], 3, 0.96),
  ],
}

const { solids, walls } = guards(garden)
export default {
  bounds: [2952, -980, 2999, -936],
  // The two mature crowns are across the road from the saplings in
  // September 2025. Trunks stand clear of the cycleway w169994347.
  trees: [
    [2966.38, -938.69, 3.72, 2.68, 'Tilia'],
    [3002.64, -936.93, 4.26, 3.07, 'Tilia'],
    [2974.61, -927.64, 8.39, 6.04, 'Tilia'],
    [3006.37, -926.97, 11.28, 8.12, 'Tilia'],
  ],
  walls,
  solids: [
    ...solids,
    ...bushes(garden),
    ['board', plot(board, boardYaw, 1.52, 0.11), 1.97],
    ['roundabout', post(warning), 3.06],
    ...piers.map((at, i): NonNullable<PlacePlan['solids']>[number] => ['pier-' + i, post(at, 0.38), 1.18]),
  ],
} satisfies PlacePlan
