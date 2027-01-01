import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, type Yard } from '../../yardPlan'

// The five pairs from east to west. +X faces Stulpfield Road, +Z faces
// the street. Use the front lines of the old outlines for measurements.
const burnt = frameAt([-1728.8, 2574.8], Math.atan2(2.5, -11.6))
export const gable = frameAt([-1750, 2570.3], Math.atan2(2.1, -8.5))
const white = frameAt([-1773.1, 2564.7], Math.atan2(5.1, -21.4))
const brick = frameAt([-1800.8, 2557.2], Math.atan2(2.3, -15.8))
const corner = frameAt([-1826.1, 2547.8], Math.atan2(3, -15.4))

// Drive openings and high hedge beside the pale end pair. The 2017
// photograph shows planting in front of the hoods and an open lawn.
// https://www.geograph.org.uk/photo/5571211
export const clipped = [
  {
    kind: 'hedge',
    line: [corner(-3.0, 2.676), corner(-0.18, 2.831), corner(3.818, 2.874)],
    height: 2.486,
    depth: 1.514,
    tint: '#748042',
  },
  {
    kind: 'hedge',
    line: [white(9.239, 7.614), white(12.752, 7.866), white(14.88, 7.826)],
    height: 0.874,
    depth: 0.925,
    tint: '#6b863f',
  },
  {
    kind: 'hedge',
    line: [gable(-0.338, 8.343), gable(3.159, 8.542), gable(7.437, 8.326)],
    height: 1.228,
    depth: 1.031,
    tint: '#64844d',
  },
] satisfies NonNullable<Yard['edges']>

export const gardens = {
  paving: [
    {
      ring: [corner(-6.427, -4.735), corner(-3.982, -4.735), corner(-3.762, 9.847), corner(-6.79, 9.584)],
      finish: 'asphalt:#716e68',
    },
    {
      ring: [corner(4.421, -2.459), corner(5.536, -2.451), corner(5.21, 10.822), corner(4.093, 10.674)],
      finish: 'stone:#a09a88',
    },
    {
      ring: [corner(6.187, -2.488), corner(7.389, -2.454), corner(7.527, 11.001), corner(6.318, 10.922)],
      finish: 'stone:#aaa599',
    },
    {
      ring: [corner(17.108, -8.757), corner(18.219, -8.701), corner(18.191, 11.971), corner(17.091, 11.879)],
      finish: 'stone:#888170',
    },
    {
      ring: [brick(15.104, -4.156), brick(17.957, -4.178), brick(18.078, 14.601), brick(14.822, 14.173)],
      finish: 'asphalt:#837f78',
    },
    {
      ring: [brick(6.574, -2.504), brick(7.762, -2.484), brick(7.618, 13.197), brick(6.39, 13.012)],
      finish: 'stone:#a59a83',
    },
    {
      ring: [brick(8.862, -2.496), brick(9.933, -2.504), brick(10.09, 13.534), brick(8.939, 13.361)],
      finish: 'stone:#948e82',
    },
    {
      ring: [white(-0.769, -2.56), white(0.514, -2.419), white(0.473, 12.951), white(-0.814, 13.021)],
      finish: 'flags:#998f7e',
    },
    {
      ring: [white(15.712, -2.364), white(16.985, -2.395), white(17.108, 12.421), white(15.762, 12.512)],
      finish: 'flags:#a59e90',
    },
    {
      ring: [
        gable(-4.631, -8.269),
        gable(-1.356, -8.286),
        gable(-1.279, 4.035),
        gable(-1.074, 7.89),
        gable(-0.839, 14.12),
        gable(-4.464, 14.329),
      ],
      finish: 'asphalt:#706b63',
    },
    {
      ring: [
        gable(-1.348, -0.458),
        gable(5.601, -0.546),
        gable(5.601, -2.345),
        gable(6.81, -2.345),
        gable(6.807, 0.659),
        gable(-1.369, 0.591),
      ],
      finish: 'flags:#a2947d',
    },
    {
      ring: [gable(9.966, -0.81), gable(11.213, -0.866), gable(9.963, 13.539), gable(8.572, 13.545)],
      finish: 'stone:#9b9287',
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [corner(18.665, -8.804), corner(18.672, 7.876)],
      height: 1.228,
      depth: 0.616,
      tint: '#748f4d',
    },
    {
      kind: 'board',
      line: [brick(14.893, 7.889), brick(13.652, 7.818), brick(10.541, 7.424)],
      height: 1.599,
      tint: '#78604e',
    },
    {
      kind: 'hedge',
      line: [brick(-1.301, 7.495), brick(3.608, 7.947), brick(5.612, 8.026)],
      height: 1.093,
      tint: '#63753e',
    },
    {
      kind: 'board',
      line: [brick(-6.287, -8.79), brick(-6.229, 3.256)],
      height: 1.478,
      tint: '#775f47',
    },
    {
      kind: 'hedge',
      line: [white(9.279, -2.377), white(9.226, 7.436)],
      height: 1.113,
      tint: '#708943',
    },
    {
      kind: 'hedge',
      line: [white(-4.432, -3.583), white(-4.12, 6.945)],
      height: 1.865,
      tint: '#425534',
    },
    // Keep the corner posts back from the corrected Burnt Close footway.
    // https://www.geograph.org.uk/photo/6835263
    {
      kind: 'board',
      line: [burnt(-6.601, -5.637), burnt(-6.457, 8.72), burnt(-4.951, 8.759)],
      height: 1.459,
      tint: '#746956',
    },
    {
      kind: 'hedge',
      line: [burnt(-6.001, -0.876), burnt(-5.984, 7.981), burnt(-2.974, 7.994)],
      height: 1.879,
      depth: 0.842,
      tint: '#709139',
    },
    // The rendered gable is almost hidden behind ivy and a self-seeded
    // tree. The pickets to its right are still clear of the house path.
    // https://www.geograph.org.uk/photo/6835262
    {
      kind: 'palings',
      line: [gable(10.704, 8.329), gable(14.628, 8.073)],
      height: 0.902,
      tint: '#8b8066',
    },
    {
      kind: 'hedge',
      line: [gable(18.19, -3.568), gable(18.246, 7.703)],
      height: 1.72,
      tint: '#394b2e',
    },
  ],
  shrubs: [
    // A dense screen rises above the board on the Burnt Close side.
    // Keep the trunks inside the garden and clear of both footways.
    [...burnt(-5.174, 6.982), 3.338, '#557239'],
    [...burnt(-4.671, 6.413), 3.674, '#688345'],
    [...burnt(-4.928, 4.347), 4.171, '#6c7839'],
    [...burnt(-4.365, 2.986), 3.454, '#57682e'],
    [...corner(-7.418, 3.286), 1.849, '#547036'],
    [...corner(-2.987, 3.502), 1.437, '#627732'],
    [...corner(1.863, 3.847), 0.641, '#637838'],
    [...corner(3.134, 3.205), 2.193, '#6b803f'],
    [...corner(5.807, 3.384), 0.765, '#9d9953'],
    [...corner(7.868, -0.113), 1.482, '#618034'],
    [...corner(8.493, 3.477), 1.085, '#94a441'],
    [...corner(12.609, 4.365), 1.427, '#869a4a'],
    [...corner(10.175, 5.096), 0.935, '#849839'],
    [...corner(9.771, 5.98), 0.624, '#b6bf70'],
    [...corner(11.067, 6.184), 0.893, '#6a8a36'],
    [...corner(13.674, 6.781), 1.173, '#83974e'],
    [...corner(15.151, 7.354), 0.871, '#828e40'],
    [...brick(4.632, 5.94), 2.275, '#556a35'],
    [...brick(11.167, 4.47), 1.576, '#77804c'],
    [...white(14.346, 8.374), 1.534, '#637339'],
    [...white(8.755, 3.61), 1.077, '#596a34'],
    [...white(6.26, 2.492), 1.424, '#687a3f'],
    // Irregular low planting skirts the privet down to the verge.
    [...gable(-0.256, 8.93), 1.01, '#566b3b'],
    [...gable(0.481, 9.191), 0.731, '#657f3d'],
    [...gable(1.648, 8.928), 0.708, '#597134'],
    [...gable(3.341, 9.107), 0.624, '#74793e'],
    [...gable(4.159, 9.28), 0.563, '#997f51'],
    [...gable(6.113, 9.038), 0.636, '#758442'],
    [...gable(7.286, 8.867), 0.84, '#657536'],
    [...gable(11.324, 8.379), 1.842, '#829046'],
    [...gable(0.741, 4.377), 3.528, '#59753c'],
    [...gable(1.314, 2.527), 3.87, '#5a7537'],
    [...gable(3.341, 2.238), 3.218, '#81933c'],
    [...gable(6.125, 3.564), 3.138, '#637235'],
    [...gable(4.59, 6.626), 1.949, '#59743d'],
    [...gable(11.482, 7.317), 2.802, '#bcca83'],
    [...gable(13.652, 6.676), 2.389, '#adbd80'],
    [...gable(15.332, 5.289), 3.433, '#475c2c'],
  ],
  cars: [parked(gable(-2.929, 5.018), gable(-2.862, 1.154), 3, 0.976)],
} satisfies Yard
const boundary = guards({ ...gardens, edges: [...gardens.edges, ...clipped] })

// Both short islands are on segment 12 of w4159701. Leave over 1.4 m
// clear behind even the wide stop. See Geograph 6835262 and 6835263.
export const kerbYaw = Math.atan2(-7.2, 38.8)
const kerb = frameAt([-1752.4, 2550.9], kerbYaw)
// The timber pole stands back in the grass by the Burnt Close hedge.
// David Howard, 2 May 2021, https://www.geograph.org.uk/photo/6835263.
// The two service drops terminate at the outer eaves of the hipped pair.
export const pole = { at: kerb(30.94, 7.95), height: 7.99, ends: [burnt(-1.814, -2.857), burnt(10.021, -2.9)] }
export const stops = [
  { at: kerb(1.006, 3.294), width: 0.319, depth: 0.192, height: 0.143 },
  { at: kerb(2.643, 3.255), width: 0.256, depth: 0.189, height: 0.264 },
  { at: kerb(3.837, 3.271), width: 0.268, depth: 0.201, height: 0.232 },
  { at: kerb(25.188, 3.282), width: 0.202, depth: 0.196, height: 0.284 },
  { at: kerb(26.442, 3.291), width: 0.174, depth: 0.176, height: 0.205 },
]
export default {
  bounds: [-1847, 2532, -1720, 2583],
  trees: [
    [...brick(14.47, 10.989), 9.571, 6.003],
    [...corner(-7.092, 3.312), 5.927, 5.592],
    [...gable(4.469, 3.766), 6.146, 5.85],
    [...gable(-5.806, 0.148), 7.96, 5.582],
    [...burnt(-4.218, 5.916), 5.427, 5.463],
    [-1724.715, 2580.707, 10.652, 4.336],
  ],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(gardens),
    ['pole', plot(pole.at, kerbYaw, 0.3, 0.3), pole.height],
    ...stops.map(({ at, width, depth, height }, i): NonNullable<PlacePlan['solids']>[number] => [
      'stop-' + i,
      plot(at, kerbYaw, width, depth),
      height + 0.087,
    ]),
  ],
} satisfies PlacePlan
