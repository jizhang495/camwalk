import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// Frontage axes, left to right as seen from each road. Positive depth
// points out into the garden. The near and far pairs are not parallel.
export const entryYaw = Math.atan2(14.1, 3)
const entry = frameAt([-1867.6, 2552.3], entryYaw)
export const bendYaw = Math.atan2(17, 4.1)
const bend = frameAt([-1870.1, 2619], bendYaw)
const coton = frameAt([-1889.7, 2528.4], Math.atan2(2.6, -16.8))
const close = frameAt([-1920.1, 2569.4], Math.atan2(-7.3, 50.7))

// N Chadwick, 12 March 2016, Geograph 5005671 and 5005672. The low
// frontage hedge turns west as a much taller screen along Coton Road.
// Leave space for each path. The lamp stands separately at the kerb.
export const trimmed = [
  {
    kind: 'hedge',
    line: [entry(-4.176, 9.929), entry(-0.678, 10.032)],
    height: 0.869,
    depth: 0.734,
    tint: '#4e6731',
  },
  {
    kind: 'hedge',
    line: [entry(1.196, 10.092), entry(5.257, 10.112), entry(7.983, 10.092)],
    height: 0.939,
    depth: 0.715,
    tint: '#586c32',
  },
  {
    kind: 'hedge',
    line: [entry(9.594, 10.146), entry(13.502, 10.178)],
    height: 0.837,
    depth: 0.72,
    tint: '#51682e',
  },
  {
    kind: 'hedge',
    line: [entry(15.296, 10.162), entry(20.997, 10.248), entry(22.917, 10.276)],
    height: 0.763,
    depth: 0.736,
    tint: '#607135',
  },
  {
    kind: 'hedge',
    line: [
      entry(22.753, 10.282),
      entry(24.127, 8.827),
      entry(27.216, 0.187),
      entry(28.511, -8.965),
      entry(29.402, -14.135),
    ],
    height: 1.665,
    depth: 1.177,
    tint: '#4a6637',
  },
  {
    kind: 'hedge',
    line: [entry(-17.229, 8.808), entry(-9.252, 9.271), entry(-4.173, 9.597)],
    height: 1.984,
    depth: 1.162,
    tint: '#405c2c',
  },
  {
    kind: 'hedge',
    line: [coton(-3.843, 12.638), coton(-1.352, 13.089)],
    height: 1.392,
    depth: 0.855,
    tint: '#566e38',
  },
  {
    kind: 'hedge',
    line: [coton(0.443, 13.309), coton(6.311, 14.509), coton(11.355, 15.286)],
    height: 1.539,
    depth: 1.15,
    tint: '#516b36',
  },
  {
    kind: 'hedge',
    line: [coton(5.483, 1.012), coton(5.94, 9.915), coton(6.175, 14.293)],
    height: 1.682,
    depth: 0.933,
    tint: '#57723a',
  },
  {
    kind: 'hedge',
    line: [close(4.516, 5.17), close(6.218, 5.142), close(7.803, 5.21)],
    height: 0.728,
    depth: 0.84,
    tint: '#59733b',
  },
] satisfies NonNullable<Yard['edges']>

function apron(at: Frame, left: number, right: number, from: number, to: number, finish = 'stone:#a09582') {
  const ring: Vec2[] = [at(left, from), at(right, from), at(right, to), at(left, to)]
  return { ring, finish }
}

// Keep both garage aprons, the small concrete paths and the narrow
// break in the paling at the western end of Widnall Close. Nos. 2 and
// 6 Stulpfield Road have very different amounts of lawn at the front.
export const gardens = {
  paving: [
    apron(entry, -0.23, 0.861, 2.185, 11.198),
    apron(entry, 8.41, 9.414, 2.173, 11.302, 'stone:#a89b80'),
    apron(entry, 9.41, 14.258, 2.19, 3.159, 'stone:#9d927b'),
    apron(entry, 13.671, 15.074, 1.266, 11.392, 'stone:#9b947e'),
    apron(bend, 3.053, 4.028, 0.541, 10.207),
    apron(bend, 13.456, 14.335, 0.546, 5.308, 'stone:#96856b'),
    apron(coton, -1.014, 0.145, -2.663, 14.549),
    apron(coton, 12.054, 13.277, -1.718, 16.947, 'stone:#918675'),
    apron(coton, 15.436, 18.456, -2.926, 18.046, 'asphalt:#77736e'),
    apron(close, 0.168, 3.712, 1.727, 6.649, 'stone:#948e80'),
    apron(close, 8.211, 9.281, 2.567, 6.527),
    apron(close, 13.148, 20.235, 2.741, 7.214, 'asphalt:#797670'),
    apron(close, 24.802, 26.317, 3.025, 7.419),
    apron(close, 32.689, 33.987, 3.22, 7.665),
    apron(close, 37.881, 46.071, 1.572, 8.266, 'stone:#98866c'),
    apron(close, 49.185, 50.947, 1.765, 8.656, 'stone:#948875'),
  ],
  edges: [
    {
      kind: 'board',
      line: [entry(14.207, 1.356), entry(14.421, 2.003), entry(17.983, 2.016)],
      height: 1.836,
      tint: '#a08b66',
    },
    { kind: 'palings', line: [entry(4.827, 2.863), entry(4.772, 9.793)], height: 0.87, tint: '#876d51' },
    { kind: 'board', line: [bend(17.425, 0.147), bend(19.474, 0.211)], height: 1.68, tint: '#84765e' },
    { kind: 'board', line: [bend(17.44, -4.333), bend(20.033, -4.742)], height: 1.529, tint: '#836846' },
    {
      kind: 'palings',
      line: [close(4.253, 2.73), close(4.28, 5.671), close(7.874, 5.806)],
      height: 0.728,
      tint: '#5d4939',
    },
    {
      kind: 'palings',
      line: [close(9.623, 5.793), close(12.612, 5.98), close(12.649, 2.871)],
      height: 0.715,
      tint: '#594433',
    },
    { kind: 'board', line: [close(46.076, 2.172), close(46.127, 7.472)], height: 1.545, tint: '#7a5840' },
  ],
  shrubs: [
    [...entry(5.266, 3.514), 0.818, '#87694a'],
    [...entry(12.214, 3.414), 1.142, '#819036'],
    [...entry(18.339, 3.778), 2.169, '#4e6c2c'],
    [...entry(19.133, 4.781), 1.892, '#5b7134'],
    [...entry(17.912, 4.77), 1.838, '#54823f'],
    [...entry(21.139, 8.177), 1.388, '#5c7a39'],
    [...entry(23.625, 6.524), 1.934, '#608138'],
    [...entry(-9.191, 7.898), 2.238, '#4e6933'],
    [...bend(11.34, 1.299), 0.555, '#8a7d56'],
    [...bend(12.513, 1.296), 0.641, '#737534'],
    [...coton(-5.002, -6.614), 3.657, '#40592d'],
    [...coton(-4.327, -5.393), 2.344, '#4c6231'],
    [...coton(-3.986, 0.241), 1.706, '#677538'],
    [...coton(0.935, 6.975), 1.263, '#678243'],
    [...close(6.807, 4.11), 0.873, '#887338'],
    [...close(10.161, 4.291), 0.864, '#844d32'],
    [...close(48.228, 3.357), 1.369, '#74743d'],
    [...close(52.219, 3.57), 0.971, '#9b9e76'],
    [...close(53.574, 3.711), 1.668, '#65773a'],
  ],
} satisfies Yard

export const plates = [
  { at: entry(20.448, 10.721), yaw: entryYaw, name: 'STULPFIELD ROAD', wide: 1.226 },
  { at: bend(22.935, -0.183), yaw: bendYaw, name: 'WIDNALL CLOSE', wide: 1.171 },
]
// Both pipes stand on the outer corners, with none between the doors.
export const pipes = [entry(-2.017, 2.333), entry(11.568, 2.368)]
export const cabinet = entry(7.195, 10.607)
export const handrail = bend(14.411, 2.067)
export const lattice = entry(16.202, 2.016)
const boundary = guards({ ...gardens, edges: [...gardens.edges, ...trimmed] })
export const lane: Vec2[] = [
  [-1846.3, 2526.4],
  [-1849.7, 2542.5],
  [-1855.6, 2566.8],
]
export default {
  bounds: [-1922, 2507, -1844, 2619],
  trees: [[...coton(-5.216, -6.316), 6.106, 4.183]],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(gardens),
    ...plates.map(({ at, yaw, wide }, i): NonNullable<PlacePlan['solids']>[number] => [
      'plate-' + i,
      plot(at, yaw, wide, 0.079),
      0.737,
    ]),
    ['cabinet', plot(cabinet, entryYaw, 0.186, 0.223), 1.057],
    ['rail', plot(handrail, bendYaw, 0.054, 1.197), 0.91],
  ],
} satisfies PlacePlan
