import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, plot, type Yard } from '../../yardPlan'

// The three walks run in front of the houses. The measured hanging
// tiles, porches and individual entrance paths are in streets/w4047749.
const one: Vec2[] = [
  [1235.7, -2022.4],
  [1240.1, -2025.9],
]
const six: Vec2[] = [
  [1208.3, -2056.7],
  [1212.6, -2060],
]
const eleven: Vec2[] = [
  [1188.9, -2071.1],
  [1193.3, -2074.6],
]
const fifteen: Vec2[] = [
  [1206.6, -2085.2],
  [1211, -2088.7],
]
export const at = (u: number, d: number) => offset(fifteen, u, -d)
export const yaw = Math.atan2(3.5, 4.4)
export const screen = at(3.933, -5.099)
export const bed = at(0.602, -4.796)
export const benchAt = at(6.848, -2.421)

// The garages on both sides of w877217176 face the turning head.
// Continue the hardstanding to each door, stopping behind the walk.
const lane: Vec2[] = [
  [1212.2, -2037.3],
  [1231.5, -2052.5],
]
const court = (along: number, across: number) => offset(lane, along, across)
const aprons = [
  court(4.519, -3.935),
  court(18.742, -3.795),
  court(24.175, -4.082),
  court(29.429, -3.919),
  court(29.44, -2.554),
  court(29.409, 3.164),
  court(29.633, 3.696),
  court(24.499, 3.71),
  court(20.231, 3.641),
  court(9.276, 3.577),
  court(4.942, 3.597),
  court(3.763, 2.247),
  court(3.771, -2.196),
]

function walk(line: Vec2[], start: number, end: number, depth: number) {
  return {
    ring: [
      offset(line, start, depth),
      offset(line, end, depth),
      offset(line, end, depth + 1.621),
      offset(line, start, depth + 1.621),
    ],
    finish: 'asphalt:#948b80',
    y: -0.027,
  }
}

export const yard = {
  paving: [
    { ring: aprons, finish: 'aggregate:#998f84', y: -0.028 },
    walk(one, -6.023, 28.425, 5.883),
    walk(six, -6.988, 27.508, 5.908),
    walk(eleven, -1.477, 34.065, 5.429),
    {
      ring: [at(3.327, -5.451), at(5.444, -5.441), at(5.361, -2.016), at(3.327, -2.114)],
      finish: 'aggregate:#9d8772',
      y: -0.031,
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [at(1.569, -5.307), at(1.547, -3.043)],
      height: 1.484,
      depth: 1.056,
      tint: '#536531',
    },
    {
      kind: 'hedge',
      line: [at(5.731, -5.401), at(5.756, -2.481)],
      height: 0.728,
      depth: 0.866,
      tint: '#435633',
    },
  ],
  shrubs: [
    [...at(-0.426, -3.761), 2.949, '#344825'],
    [...at(-0.797, -2.628), 2.177, '#3d5028'],
    [...at(0.542, -2.677), 1.426, '#35472c'],
    [...at(0.386, -4.824), 0.616, '#576e39'],
    [...at(3.779, -5.367), 0.652, '#694a39'],
    [...at(4.283, -5.379), 0.574, '#754c34'],
    [...offset(one, 23.221, 3.886), 1.971, '#4a642e'],
    [...offset(one, 24.114, 3.554), 1.203, '#7c8d54'],
    [...offset(one, 23.981, 4.417), 1.107, '#506e38'],
    [...offset(one, 5.07, 3.563), 1.31, '#3d5a31'],
    [...offset(one, 6.589, 2.832), 1.492, '#536c36'],
    [...offset(six, 11.623, 2.781), 1.247, '#486130'],
    [...offset(six, 10.033, 3.287), 1.64, '#5c703b'],
    [...offset(eleven, 6.402, 2.548), 1.273, '#5e743b'],
    [...offset(eleven, 12.214, 3.885), 1.651, '#60764a'],
  ],
  bins: [[...at(4.861, -4.663), yaw - 0.053, '#34623d']],
} satisfies Yard
const boundary = guards(yard)
export default {
  bounds: [1189, -2090, 1264, -2011],
  trees: [
    [...at(-1.584, -4.554), 8.842, 5.928],
    [...court(3.85, -4.213), 11.943, 9.377],
  ],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(yard),
    ['bench', plot(benchAt, yaw, 1.493, 0.551), 0.879],
    ['bed', plot(bed, yaw, 1.013, 0.936), 0.289],
    ['screen', plot(screen, yaw, 0.986, 0.105), 1.416],
  ],
} satisfies PlacePlan
