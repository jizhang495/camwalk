import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, merge, parked, plot, type Yard } from '../../yardPlan'

// Red cycle strips in Hugh Venables's view after the October 2021
// improvement works, https://www.geograph.org.uk/photo/7188249.
// The mapped walk comes as close as 5.3 m to the road axis on the west.
// Keep the riding surface inside it and drop the side street mouths.
export const lane = 1.65
const ways = ['w993329351', 'w997290746']

// Two gate piers and high hedges enclose the block-paved drive shown
// in https://www.geograph.org.uk/photo/2524722. Leave the centre clear
// to the recessed doorway. Positions and vehicles are approximate.
export const piers: Vec2[] = [
  [-369.06, -2352.61],
  [-368.71, -2345.62],
]
const cottage: Yard = {
  paving: [
    {
      ring: [
        [-369.94, -2352.63],
        [-369.07, -2352.63],
        [-368.74, -2345.59],
        [-369.34, -2345.56],
      ],
      finish: 'herringbone:#b9a493',
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [
        [-368.62, -2345.27],
        [-367.56, -2344.05],
        [-358.72, -2344.49],
        [-349.16, -2343.72],
      ],
      height: 4.38,
      depth: 0.95,
      tint: '#3b612b',
    },
    {
      kind: 'hedge',
      line: [
        [-368.98, -2352.94],
        [-367.91, -2354.03],
        [-356.96, -2354.54],
      ],
      height: 1.73,
      depth: 0.83,
      tint: '#4c6831',
    },
  ],
  shrubs: [
    [-367.49, -2352.79, 3.73, '#46652d'],
    [-365.89, -2353.33, 2.83, '#5a7a3c'],
    [-361.46, -2353.34, 1.87, '#495e2d'],
    [-368.03, -2345.15, 1.28, '#597236'],
    [-359.74, -2348.78, 0.79, '#6b843e'],
  ],
  cars: [
    parked([-362.26, -2350.67], [-358.34, -2350.93], 6, 0.95),
    parked([-357.56, -2345.86], [-353.05, -2345.72], 1, 0.89),
    parked([-364.36, -2345.5], [-360.93, -2345.68], 4, 0.96),
  ],
}

// Approximate positions from N Chadwick's views across Chancellors Walk
// and Gilbert Close in 2018. Fit the high return to the footpath round
// the corner. The gateway opens onto the side street.
// https://www.geograph.org.uk/photo/5795890
// https://www.geograph.org.uk/photo/5936239
export const bike: Vec2 = [-365.93, -2383.02]
export const lantern: Vec2 = [-330.45, -2194.98]
// Beyond the cycle strip and bus lane on the level section of Histon
// Road. The columns stand behind the separate walk where the verge
// narrows. Estimate the positions from the views at Aingers Lane and
// Chancellors Walk. Keep the pole at 313 behind its hedge.
// https://www.geograph.org.uk/photo/7188249
// https://www.geograph.org.uk/photo/5223118
type Support = { at: Vec2; yaw: number; height: number }
export const lamps: (Support & { side: -1 | 1 })[] = [
  { at: [-380.01, -2595.61], yaw: -1.596, height: 8.1, side: -1 },
  { at: [-381.27, -2553.57], yaw: -1.575, height: 8.15, side: -1 },
  { at: [-377.11, -2518.61], yaw: -1.553, height: 7.9, side: -1 },
  { at: [-380.91, -2483.74], yaw: -1.553, height: 7.92, side: -1 },
  { at: [-379.36, -2445.58], yaw: -1.523, height: 8.45, side: -1 },
  { at: [-373.96, -2404.88], yaw: -1.5, height: 8.24, side: -1 },
  { at: [-387.87, -2372.71], yaw: -1.5, height: 7.75, side: 1 },
]
export const poles: (Support & { homes: string[] })[] = [
  { at: [-395.7, -2547.73], yaw: -1.575, height: 8.2, homes: ['w176166327', 'w176165648', 'w176165649'] },
  {
    at: [-396.58, -2506.97],
    yaw: -1.553,
    height: 8.4,
    homes: ['w170089167', 'w176165643', 'w176165650', 'w176165644', 'w170089182', 'w176165645'],
  },
  { at: [-394.04, -2453.34], yaw: -1.523, height: 8.6, homes: ['w170089147', 'w176165647'] },
  { at: [-375.07, -2415.02], yaw: -1.5, height: 8.1, homes: ['w176175835', 'w176175839', 'w176175836'] },
]
const gardens: Yard = {
  edges: [
    {
      kind: 'hedge',
      line: [
        [-308.82, -2216.7],
        [-307.75, -2204.31],
        [-307.57, -2193.71],
      ],
      height: 1.91,
      depth: 1.16,
      tint: '#486132',
    },
    // The drive at 300 has been opened up on the north half. The bins
    // sit just behind the remaining low wall below the projecting gable.
    {
      kind: 'wall',
      line: [
        [-372.02, -2389.78],
        [-371.69, -2385.38],
      ],
      height: 0.52,
      tint: 'brick:#845744',
      coping: 'stone:#aba091',
    },
    {
      kind: 'wall',
      line: [
        [-396.8, -2546.1],
        [-397.2, -2552.65],
        [-398.05, -2552.73],
      ],
      height: 1.74,
      tint: 'brick:#9c695b',
      coping: 'stone:#62584f',
    },
    {
      kind: 'wall',
      line: [
        [-399.05, -2552.83],
        [-404.67, -2553.38],
      ],
      height: 1.74,
      tint: 'brick:#a86455',
      coping: 'stone:#685c50',
    },
    {
      kind: 'wall',
      line: [
        [-399.1, -2563.44],
        [-396.74, -2563.21],
        [-396.66, -2565.92],
      ],
      height: 0.84,
      tint: 'gault:#b39c7e',
      coping: 'stone:#71675c',
    },
    {
      kind: 'hedge',
      line: [
        [-379.14, -2532.1],
        [-379.81, -2512.5],
      ],
      height: 1.62,
      tint: '#455d36',
    },
    // Screen along the west walk, broken at the drive to 305.
    {
      kind: 'hedge',
      line: [
        [-389.77, -2372.31],
        [-389.2, -2383.1],
        [-390.1, -2394.05],
      ],
      height: 2.02,
      depth: 0.92,
      tint: '#495331',
    },
    {
      kind: 'hedge',
      line: [
        [-390.67, -2400.15],
        [-392, -2418.8],
      ],
      height: 1.69,
      depth: 0.86,
      tint: '#687346',
    },
    {
      kind: 'hedge',
      line: [
        [-358.19, -2215],
        [-357.35, -2197.8],
        [-356.57, -2187],
      ],
      height: 1.48,
      depth: 0.92,
      tint: '#507237',
    },
  ],
  paving: [
    // Fanned ends at w175730290 join the mapped walks either side
    // of the passage, clear of the party wall.
    {
      ring: [
        [-335.65, -2191.52],
        [-333.22, -2191.66],
        [-332.4, -2192.05],
        [-331.9, -2193.92],
        [-335.63, -2193.78],
      ],
      finish: 'asphalt:#aaa49c',
      y: 0.001,
    },
    {
      ring: [
        [-335.03, -2183.05],
        [-332.68, -2183.26],
        [-331.53, -2181.37],
        [-332.8, -2180.74],
        [-334.98, -2181.77],
      ],
      finish: 'asphalt:#aaa49c',
      y: 0.001,
    },
    {
      ring: [
        [-398.06, -2553.2],
        [-399.07, -2553.3],
        [-399.21, -2552.55],
        [-398.2, -2552.5],
      ],
      finish: 'flags:#c1b6a5',
    },
    {
      ring: [
        [-398.2, -2552.5],
        [-399.21, -2552.55],
        [-405, -2552.68],
        [-405.1, -2551.45],
        [-398.18, -2551.34],
      ],
      finish: 'aggregate:#baac9b',
    },
  ],
  shrubs: [
    [-397.69, -2551.99, 1.05, '#667542'],
    [-397.87, -2549.87, 1.67, '#688447'],
    [-399.98, -2545.52, 1.93, '#68854e'],
    [-395.16, -2551.18, 0.63, '#688246'],
    [-397.02, -2541.68, 2.33, '#7d9342'],
    [-379.05, -2529.56, 1.62, '#708341'],
    [-373.23, -2408.72, 1.33, '#627644'],
    [-369.38, -2388.6, 1.16, '#54623b'],
    [-347.91, -2190.83, 0.9, '#a8af43'],
    [-348.86, -2190.82, 0.78, '#7d9346'],
    [-349.64, -2190.59, 0.89, '#9cae49'],
    [-350.57, -2190.48, 0.85, '#667c3b'],
    [-342.8, -2191.18, 0.83, '#b9b345'],
    [-341.97, -2191.22, 0.78, '#a7b54d'],
    [-340.97, -2191.34, 0.81, '#7f8f39'],
    [-340.2, -2191.53, 0.74, '#bcb73c'],
    [-318.11, -2192.3, 0.82, '#77853c'],
  ],
  bins: [
    [-371.01, -2385.94, -1.62, '#21282d'],
    [-371.08, -2386.6, -1.62, '#324b75'],
    [-371.12, -2387.29, -1.62, '#284738'],
  ],
  cars: [
    parked([-371.08, -2410.13], [-367.53, -2410.36], 2),
    parked([-370.52, -2402.29], [-374.22, -2402.03], 6, 0.95),
    parked([-368.48, -2393.69], [-372.91, -2393.64], 3),
  ],
}

export const roadside = merge(gardens, cottage)
const { walls, solids } = guards(roadside)

export default {
  bounds: [-407, -2597, -306, -2180],
  ways,
  unraised: ways,
  mouths: { w4072398: lane, w4076125: lane, w4076111: lane, w4076110: lane },
  walls,
  solids: [
    ...solids,
    ...bushes(roadside),
    ['lamp', plot(lantern, 0, 0.17, 0.17), 4.87],
    ...[...lamps, ...poles].map(({ at, yaw, height }, i): NonNullable<PlacePlan['solids']>[number] => [
      'post-' + i,
      plot(at, yaw, 0.3, 0.3),
      height,
    ]),
    ...piers.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'pier-' + i,
      plot(p, 0.05, 0.42, 0.42),
      2.08,
    ]),
    ['cycle', plot(bike, 0.045, 0.38, 1.8), 1.12],
    ['gate', plot([-398.55, -2552.79], -0.096, 0.94, 0.06), 1.04],
  ],
  // Crown sizes and trunk positions estimated from the dated views
  // and the EA composite. Leave room for the mapped footways and the
  // Gilbert Close link through the flats.
  trees: [
    [-366.69, -2354.95, 6.82, 3.18, 'Cupressus'],
    [-360.2, -2343.28, 8.4, 5.6, 'Taxus'],
    [-366.92, -2343.1, 7.1, 4.3, 'Taxus'],
    [-381.53, -2560.37, 8.3, 5.3],
    [-378.12, -2550.22, 7.8, 5.9],
    [-379.03, -2532.65, 11.3, 11.2],
    [-377.98, -2523.1, 14.15, 13.3],
    [-379.12, -2512.5, 12.6, 11.8],
    [-379.34, -2495.13, 11.3, 10.9],
    [-398.92, -2543.17, 4.27, 3.82],
    [-397.89, -2507.83, 5.7, 4.2],
    [-397.38, -2497.5, 10.8, 9.2],
    [-396.66, -2486.12, 13.4, 11.4],
    [-395.12, -2459.46, 12.6, 10.2],
    [-394.9, -2421.14, 13.78, 8.1],
    [-391.48, -2397.87, 8.81, 6.45],
    [-390.95, -2383.46, 12.15, 9.8],
    [-390.36, -2376.72, 9.4, 7.9],
    [-376.72, -2474.03, 8.5, 5.8],
    [-375.48, -2451.28, 7.2, 5.2],
    [-343.05, -2207.26, 8.15, 9.6],
    [-332.55, -2210.91, 7.5, 8.4],
    [-313.64, -2205.49, 7.55, 8.3],
    [-350.67, -2218.76, 9.05, 9.42],
    [-303.98, -2201.11, 11.3, 12.1],
    [-306.27, -2210.54, 9.2, 10.3],
  ],
} satisfies PlacePlan
