import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'

// The EA returns locate all three roofs about 3 m south-east of
// the map. Follow their measured valleys around both recessed courts.
// Local +Z looks from the front gables down the lane.
export const origin: Vec2 = [-1861.857, 2469.439]
export const yaw = -0.170307
// The side doors meet the lane 11.59 m above the river datum.
export const base = 11.589
export const width = 19.56,
  depth = 8.386,
  half = 3.023
export const at = frameAt(origin, yaw)
export const setback = depth / 2 - half
const wing = 2 * half
export const symondsWalls = {
  w179316408: {
    corners: 12,
    ring: [
      at(0, 0),
      at(wing, 0),
      at(wing, -setback),
      at(width - wing, -setback),
      at(width - wing, 0),
      at(width, 0),
      at(width, -depth),
      at(width - wing, -depth),
      at(width - wing, setback - depth),
      at(wing, setback - depth),
      at(wing, -depth),
      at(0, -depth),
    ].flat(),
  },
}

// Only the in-plot gravel. It tucks into the unkerbed turning end,
// stopping short of the lawn to the right of No. 2.
export const drive = [
  at(-4.115, -6.76),
  at(0.021, -6.718),
  at(0.023, 0.267),
  at(1.227, 1.078),
  at(5.612, 1.227),
  at(8.742, 1.724),
  at(10.431, 3.219),
  at(10.432, 5.666),
  at(7.612, 5.922),
  at(5.683, 6.918),
  at(3.594, 7.674),
  at(0.365, 9.617),
  at(-0.267, 10.847),
  at(-0.235, 1.871),
  at(-4.13, 1.859),
]

export const gate = at(-2.071, -6.733)
export const line = [at(19.498, -24.208), at(21.033, -12.319)]
export const pots = [
  at(0.411, 0.595),
  at(0.563, 1.227),
  at(1.087, 1.517),
  at(1.777, 1.344),
  at(12.407, -0.797),
  at(12.744, -0.691),
  at(13.138, -0.813),
]
// Adjoining garage bays are one roof in the survey. The garden
// photograph identifies the small north window and west doors.
export const garage = { centre: at(20.382, 29.058), wide: 5.976, long: 7.14, high: 4.127 }
export const yard: Yard = {
  bins: [
    [...at(16.692, 26.985), yaw - Math.PI / 2, '#294769'],
    [...at(16.107, 27.534), yaw - 1.702, '#40563a'],
    [...at(16.681, 28.068), yaw - 1.478, '#47604a'],
  ],
  // Low lapped timber bin store beside the middle door in the 2026 cover.
  sheds: [
    {
      at: at(10.039, 4.353),
      yaw: yaw - Math.PI / 2,
      size: [1.639, 0.771, 1.35, 1.35],
      walls: 'matte:#775242',
      roof: 'metal:#4a5043',
      door: '#684532',
    },
  ],
  paving: [
    {
      ring: [at(10.382, -1.12), at(13.42, -1.12), at(13.364, 0.623), at(11.263, 3.31), at(10.49, 3.253)],
      finish: 'soil:#55402e',
      y: 0.022,
    },
    {
      ring: [at(9.181, -1.21), at(10.401, -1.21), at(10.395, 3.262), at(9.151, 3.319)],
      finish: 'herringbone:#9e7f69',
      y: 0.021,
    },
    {
      ring: [at(19.53, -5.467), at(20.902, -5.451), at(20.873, 1.682), at(19.57, 1.75)],
      finish: 'stone:#ab967b',
      y: 0.012,
    },
    {
      ring: [at(-0.332, -8.34), at(5.158, -8.34), at(5.158, -12.919), at(-0.332, -12.919)],
      finish: 'stone:#998777',
      y: 0.013,
    },
    {
      ring: [at(13.842, -8.34), at(18.829, -8.34), at(18.805, -9.942), at(13.783, -9.942)],
      finish: 'stone:#a6947b',
      y: 0.018,
    },
  ],
  edges: [
    {
      kind: 'board',
      line: [at(22.56, -31.477), at(22.456, -8.261), at(22.743, 14.202)],
      height: 1.538,
      tint: '#7c684f',
    },
    {
      kind: 'palings',
      line: [at(13.427, -8.325), at(13.401, -15.573), at(13.023, -31.485)],
      height: 1.561,
      tint: '#827658',
    },
    {
      kind: 'hedge',
      line: [at(5.922, -8.636), at(5.899, -15.483)],
      height: 0.764,
      tint: '#627339',
      depth: 0.679,
    },
    { kind: 'board', line: [at(-4.179, -6.733), at(-4.167, 1.54)], height: 1.85, tint: '#979284' },
    {
      kind: 'hedge',
      line: [at(-4.459, 1.592), at(-4.635, 11.71), at(-4.153, 24.634)],
      height: 1.997,
      depth: 1.021,
      tint: '#3b5527',
    },
    {
      kind: 'privet',
      line: [at(8.042, 5.494), at(3.478, 7.492), at(2.97, 11.522)],
      height: 1.197,
      tint: '#416131',
      depth: 0.719,
    },
  ],
  shrubs: [
    [...at(18.478, 24.52), 1.083, '#4a6126'],
    [...at(19.762, 24.733), 0.701, '#607b31'],
    [...at(1.04, 0.587), 0.799, '#496225'],
    [...at(1.975, 0.722), 0.72, '#40602c'],
    [...at(2.696, 0.68), 0.573, '#4f7034'],
    [...at(3.664, 0.72), 0.81, '#364f27'],
    [...at(4.52, 0.712), 1.004, '#40602d'],
    [...at(5.514, 0.718), 0.882, '#3a592a'],
    [...at(6.61, 0.583), 1.413, '#465b26'],
    [...at(7.417, 0.563), 0.774, '#52673b'],
    [...at(8.454, 0.379), 0.835, '#4a5c26'],
    [...at(8.454, 3.84), 1.694, '#3f5f2f'],
    [...at(8.09, 5.524), 1.611, '#445e26'],
    [...at(14.326, 0.68), 0.675, '#667434'],
    [...at(15.316, 0.721), 0.832, '#476a2d'],
    [...at(17.193, 0.302), 0.783, '#5e6924'],
    [...at(17.94, 4.768), 2.431, '#82934d'],
    [...at(18.413, 5.19), 1.507, '#7b9255'],
    [...at(12.643, 9.661), 0.821, '#466b2f'],
    [...at(13.648, 10.557), 0.779, '#537636'],
    [...at(14.271, 10.131), 0.568, '#76823d'],
    [...at(16.521, 11.275), 0.825, '#707d36'],
    [...at(17.528, 10.432), 0.857, '#516832'],
    [...at(18.147, 10.711), 0.668, '#62712b'],
    [...at(11.145, 2.448), 0.586, '#5c7135'],
    [...at(21.955, 1.022), 2.162, '#455328'],
    [...at(21.971, -2.931), 2.131, '#3b5020'],
    [...at(21.81, 3.306), 1.817, '#3d5b2d'],
    [...at(21.713, 5.833), 1.483, '#446932'],
    [...at(21.541, 8.438), 1.762, '#406133'],
    [...at(13.961, -10.731), 1.967, '#435b24'],
    [...at(21.372, -11.113), 1.477, '#3e5a25'],
    [...at(21.501, -15.412), 1.865, '#426228'],
    [...at(21.008, -19.84), 1.601, '#5d6e2b'],
    [...at(21.408, -22.016), 1.392, '#536b2a'],
    [...at(21.585, -26.018), 1.778, '#4e6128'],
  ],
}
const boundary = guards(yard)
export default {
  homes: ['w179316408'],
  bounds: [-1874, 2437, -1832, 2507],
  ways: ['w4159762'],
  unraised: ['w4159762'],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(yard),
    ['garage', plot(garage.centre, yaw, garage.wide, garage.long), garage.high],
    ['lattice', plot(gate, yaw, 4.16, 0.133), 2.024],
    ...line.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['line-' + i, post(p, 0.079), 2.221]),
    ...pots.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'pot-' + i,
      post(p, i < 4 ? 0.389 : 0.306),
      i < 4 ? 0.38 : 0.697,
    ]),
  ],
  trees: [
    [...at(17.476, 22.651), 4.973, 4.944],
    [...at(20.385, 22.033), 4.363, 4.168],
    [...at(-7.862, -1.43), 13.599, 7.381],
    [...at(-5.219, 3.411), 10.241, 5.827],
    [...at(-5.721, 7.396), 11.566, 5.915],
    [...at(-4.78, 14.699), 8.208, 4.582],
    [...at(-4.24, 19.291), 5.936, 3.832],
    [...at(1.279, 14.298), 5.343, 3.918],
    [...at(9.788, 12.851), 6.364, 4.993],
    [...at(10.604, 1.833), 4.951, 4.402],
    [...at(21.314, 8.741), 7.256, 7.264],
    [...at(22.062, 1.229), 6.772, 6.319],
    [...at(21.968, -4.796), 6.271, 5.37],
    [...at(22.133, -14.663), 8.925, 7.236],
    [...at(21.659, -24.223), 6.109, 4.853],
  ],
} satisfies PlacePlan
