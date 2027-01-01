import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// The high block wraps around the corner of Chariot Way and the path
// beside the busway. In the rear court the east service lane runs under
// the smaller red brick house on the way through to Sweetpea Way.
export const westYaw = Math.atan2(-25.2, 2.4)
export const southYaw = Math.atan2(2.6, 29.5)
const west = frameAt([85.4, -3164.1], westYaw)
const north = frameAt([90.3, -3178.9], Math.atan2(-4.7, -5.7))
const diagonal = frameAt([84.6, -3174.2], Math.atan2(-8.1, 0.8))
const firstBay = frameAt([99.9, -3130.6], Math.atan2(1, 8.5))
const east = frameAt([127.6, -3139.8], Math.atan2(14.9, -1.4))
const south = frameAt([108.4, -3131.6], southYaw)
const court = frameAt([95.2, -3139.7], Math.atan2(25.1, -2.4))
export const divider = [court(10.65, 6.141), court(10.691, 12.537)]
export const railing = [
  [north(-0.108, 1.742), north(7.621, 1.749), west(-8.82, 1.638), west(-0.083, 1.61)],
  [west(3.151, 1.631), west(12.469, 1.617)],
  [west(15.527, 1.64), west(36.221, 1.643), south(-21.399, 3.247), south(-11.789, 3.089)],
]
export const lamps = [west(13.344, 6.196), south(-8.867, 8.123), south(6.583, 8.658)]
export const garden: Yard = {
  paving: [
    {
      ring: [west(-6.92, 1.686), west(36.874, 1.616), west(37.218, 5.348), west(-8.971, 5.196)],
      finish: 'flags:#aa9b84',
      y: -0.016,
    },
    {
      ring: [west(-0.175, 0.01), west(3.189, 0), west(3.213, 2.323), west(-0.153, 2.268)],
      finish: 'herringbone:#bbab97',
      y: -0.015,
    },
    {
      ring: [west(12.351, -0.027), west(15.789, -0.028), west(15.825, 1.912), west(12.414, 1.901)],
      finish: 'herringbone:#baac95',
      y: -0.015,
    },
    {
      ring: [
        south(-20.162, 1.823),
        south(-8.441, 1.624),
        south(-8.423, -0.082),
        south(29.16, -0.18),
        south(29.148, 3.663),
        south(-20.356, 5.04),
      ],
      finish: 'asphalt:#9c8b74',
      y: -0.016,
    },
    {
      ring: [east(-0.087, -0.092), east(14.837, -0.172), east(16.968, 12.313), east(-0.279, 11.302)],
      finish: 'herringbone:#a09279',
      y: -0.015,
    },
    {
      ring: [west(-1.229, -7.461), west(28.429, -7.269), west(28.153, -20.326), west(-1.309, -20.784)],
      finish: 'asphalt:#857d76',
      y: -0.015,
    },
    {
      ring: [west(-0.693, -15.573), west(6.415, -15.337), west(6.616, -25.012), west(2.126, -24.837)],
      finish: 'herringbone:#ae9479',
      y: -0.017,
    },
    {
      ring: [south(-7.251, 8.071), south(6.029, 8.112), south(5.969, 13.075), south(-7.219, 12.733)],
      finish: 'herringbone:#d3c8aa',
      y: -0.015,
    },
    {
      ring: [court(10.528, 6.116), court(10.806, 6.121), court(10.839, 12.598), court(10.563, 12.601)],
      finish: 'aggregate:#aa9c8a',
      y: -0.011,
    },
    ...[6.6, 9.005, 11.411].flatMap((z) =>
      [6.607, 10.069, 11.27].map((x) => ({
        ring: [court(x, z), court(x + 0.335, z), court(x + 0.335, z + 0.074), court(x, z + 0.074)],
        finish: '#d3d2c9',
        y: -0.009,
      }))
    ),
  ],
  edges: [
    {
      kind: 'hedge',
      line: [west(15.449, 1.138), west(35.477, 1.224)],
      height: 1.12,
      depth: 0.653,
      tint: '#5e7430',
    },
    {
      kind: 'hedge',
      line: [south(-20.088, 2.855), south(-11.391, 2.748)],
      height: 1.118,
      depth: 0.628,
      tint: '#556a34',
    },
    {
      kind: 'hedge',
      line: [south(-8.148, 1.784), south(15.537, 1.79)],
      height: 1.135,
      depth: 0.636,
      tint: '#4b6128',
    },
    {
      kind: 'hedge',
      line: [south(18.672, 1.491), south(24.173, 1.493)],
      height: 1.113,
      depth: 0.62,
      tint: '#607733',
    },
    {
      kind: 'leaves',
      line: [south(-21.534, 7.275), south(-10.234, 6.992)],
      height: 1.962,
      depth: 1.306,
      tint: '#587335',
    },
    {
      kind: 'leaves',
      line: [south(-8.203, 6.727), south(4.898, 6.938), south(25.977, 7.639)],
      height: 1.943,
      depth: 1.332,
      tint: '#516d2d',
    },
    {
      kind: 'leaves',
      line: [east(12.736, 3.522), east(13.51, 6.163), east(14.612, 6.31)],
      height: 0.877,
      depth: 0.912,
      tint: '#687c3b',
    },
    {
      kind: 'leaves',
      line: [east(0.992, 8.293), east(2.167, 9.008), east(4.417, 8.977)],
      height: 0.912,
      depth: 0.831,
      tint: '#77664b',
    },
    {
      kind: 'leaves',
      line: [east(7.698, 1.783), east(10.588, 1.938), east(12.678, 2.879)],
      height: 0.788,
      depth: 1.095,
      tint: '#465a32',
    },
    {
      kind: 'leaves',
      line: [east(5.178, 7.634), east(7.788, 7.327), east(8.322, 6.233)],
      height: 0.531,
      depth: 0.9,
      tint: '#607451',
    },
  ],
  shrubs: [
    ...[0.789, 1.578, 2.473, 7.211, 8.45, 9.52, 10.834, 11.608, 12.615, 13.814].map(
      (x, j): [number, number, number, string] => [
        ...east(x, 1.062 + 0.823 * Math.sin(j * 1.727) ** 2),
        0.601 + (j % 3) * 0.142,
        ['#64723d', '#694d3a', '#657739', '#595d35', '#7b8139'][j % 5],
      ]
    ),
    ...[1.065, 2.334, 3.175, 4.356, 5.521].map((x, j): [number, number, number, string] => [
      ...east(x, 5.526 + j * 0.488),
      0.636 + j * 0.063,
      j % 2 ? '#806e47' : '#5c7538',
    ]),
    [...south(-10.822, 2.472), 0.838, '#5a7641'],
    [...south(17.998, 1.836), 0.886, '#5d703d'],
    [...east(8.454, 2.657), 0.708, '#677134'],
    [...east(11.504, 3.238), 0.975, '#364b26'],
    [...east(13.813, 3.416), 1.075, '#967338'],
    [...east(14.281, 2.178), 0.862, '#626c3f'],
    [...east(15.872, 3.91), 0.593, '#83753e'],
    [...east(7.513, 7.358), 1.139, '#80362c'],
    [...east(6.711, 6.459), 0.977, '#536533'],
    [...west(6.477, 0.646), 0.693, '#475f32'],
    [...west(4.794, 0.711), 0.636, '#576b3c'],
    [...west(8.623, 0.824), 0.711, '#61723e'],
  ],
  cars: [
    parked(west(23.839, -10.462), west(23.641, -13.914), 2, 0.972),
    parked(west(26.451, -10.479), west(26.507, -13.896), 4, 0.951),
    parked(west(4.788, -17.171), west(4.831, -13.586), 1, 0.932),
    parked(court(8.563, 7.844), court(10.171, 7.812), 3, 0.89),
  ],
}

// The shelter backs onto the hedge. The hoops and the rail at the rear
// are solid. Both pavements and the separate cycleway stay open.
export const standYaw = southYaw
export const standOrigin = south(-6.377, 8.198)
export const hoops = Array.from({ length: 12 }, (_, i) => 0.576 + i * 0.984)
const onRack = frameAt(standOrigin, standYaw)
const { walls, solids } = guards(garden)
// Steel legs supporting the square stacks, and the centre stays of
// the two bowed platforms. Leave the threshold between them open.
for (const [name, at, x, d] of [
  ['north', diagonal, 4.295, 0.971],
  ['west', firstBay, 6.218, 1.172],
  ['east', south, 3.711, 1.172],
] as const) {
  for (const s of [-1, 1]) solids.push([name + '-leg-' + s, post(at(x + s * 1.181, d), 0.073), 9.493])
}
solids.push(['bow-west', post(west(5.838, 1.077), 0.059), 6.681])
solids.push(['bow-east', post(east(10.659, 1.438), 0.059), 2.826])

for (const [i, line] of railing.entries()) walls.push(['rail-' + i, line, 0.064, 1.129])
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.129), i ? 5.758 : 6.526])
walls.push(['shelter', [standOrigin, onRack(12.003, 0)], 0.087, 2.476])
walls.push(['divider', divider, 0.082, 0.584])
for (const [i, x] of hoops.entries())
  solids.push(['cycle-' + i, plot(onRack(x, 1.255), standYaw, 0.057, 0.762), 0.804])

export default {
  homes: ['w262298758', 'w262298759', 'w262298760', 'w262427077', 'w886314985'],
  bounds: [79, -3181, 140, -3118],
  trees: [
    [...north(2.891, 4.118), 3.263, 1.729],
    [...west(18.416, 6.217), 6.429, 4.088],
    [...west(32.583, 6.087), 6.524, 4.383],
    [...south(-6.432, 2.042), 4.343, 2.362],
    [...south(25.569, 1.143), 4.738, 2.583],
  ],
  walls,
  solids,
} satisfies PlacePlan
