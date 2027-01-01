import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, merge, parked, plot, type Yard } from '../../yardPlan'

// Two bays under nos. 31 and 33. The returns are visible from w8066464.
// The exact interior depths are not recorded. Both stop at private walls.
export const laneYaw = Math.atan2(-1, -8.6)
const lane = frameAt([569.2, -3431.9], laneYaw)
export const soffit = 2.378
function recess(origin: Vec2, left: number) {
  const frame = frameAt(origin, laneYaw)
  const right = left + 2.614
  const under = [frame(left, 0), frame(right, 0), frame(right, -4.793), frame(left, -4.793)]
  return {
    left,
    right,
    under,
    footprint: {
      corners: 4,
      cuts: [[2, 3, ...under[0], ...under[3], ...under[2], ...under[1]]],
      above: [[soffit, 9.81, under.flat()]] as [number, number, number[]][],
    },
  }
}
export const thirtyOne = recess([577.8, -3432.9], 5.724)
export const thirtyThree = recess([569.2, -3431.9], 0.319)
export const grahamRecesses = {
  w206839968: thirtyOne.footprint,
  w430553336: thirtyThree.footprint,
}
const forecourt: Yard = {
  paving: [
    {
      ring: [
        lane(-8.627, 2.17),
        lane(18.146, 2.137),
        lane(18.31, -7.934),
        lane(8.797, -7.937),
        lane(8.663, -0.007),
        lane(-8.627, -0.007),
      ],
      finish: 'herringbone:#998476',
      y: -0.019,
    },
    ...[thirtyOne, thirtyThree].map(({ under }) => ({ ring: under, finish: 'herringbone:#928075', y: -0.018 })),
  ],
  edges: [
    {
      kind: 'leaves',
      line: [lane(-8.514, 0.641), lane(-5.317, 0.638)],
      depth: 0.569,
      height: 0.931,
      tint: '#6c803c',
    },
    {
      kind: 'leaves',
      line: [lane(5.379, 0.639), lane(8.286, 0.654)],
      depth: 0.569,
      height: 0.903,
      tint: '#6d8338',
    },
  ],
  bins: [[...lane(1.012, -0.554), laneYaw, '#363e46']],
  cars: [parked(lane(10.354, -4.292), lane(10.354, 0), 3, 0.943)],
}

const angledYaw = Math.atan2(13.3, 10.3)
const splay = frameAt([603.4, -3404.6], angledYaw)
const cornerYaw = Math.atan2(19.5, -2.5)
const corner = frameAt([606.8, -3473.7], cornerYaw)
export const board = corner(17.411, 2.738)
const walk = (at: Frame, x: number, depth: number) => ({
  ring: [at(x - 0.889, 0), at(x + 0.889, 0), at(x + 0.889, depth), at(x - 0.889, depth)],
  finish: 'flags:#beaf96',
  y: -0.011,
})
export const railRuns = [
  [splay(-0.097, 0.922), splay(3.671, 2.425), splay(7.136, 2.69)],
  [splay(9.713, 2.718), splay(16.964, 2.992), splay(20.618, -0.67)],
]
const turns: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [corner(0.069, 2.249), corner(11.078, 2.249)],
      height: 1.278,
      depth: 0.744,
      tint: '#849336',
    },
    {
      kind: 'leaves',
      line: [corner(13.541, 2.249), corner(18.942, 2.249)],
      height: 1.25,
      depth: 0.678,
      tint: '#84933e',
    },
    {
      kind: 'hedge',
      line: [corner(19.084, 2.229), corner(20.403, 0.687), corner(20.631, -10.947)],
      height: 0.707,
      depth: 0.66,
      tint: '#77843c',
    },
  ],
  shrubs: [
    [...splay(2.01, 1.069), 0.866, '#54703b'],
    [...splay(2.814, 1.499), 0.794, '#60763c'],
    [...splay(4.082, 1.607), 0.81, '#62733d'],
    [...splay(4.906, 1.751), 0.877, '#627544'],
    [...splay(10.747, 2.018), 0.831, '#66814d'],
    [...splay(11.604, 2.034), 0.735, '#5e7242'],
    [...splay(16.041, 2.226), 0.79, '#586b34'],
    [...splay(16.897, 2.144), 0.733, '#637742'],
  ],
  paving: [
    walk(splay, 8.41, 2.81),
    walk(corner, 12.299, 3.463),
    {
      ring: [corner(-0.067, 2.626), corner(20.995, 2.644), corner(21.276, 5.007), corner(-0.109, 4.991)],
      finish: 'asphalt:#ac8376',
      y: -0.018,
    },
    {
      ring: [corner(21.073, 2.68), corner(23.944, 1.885), corner(23.793, -10.985), corner(21.073, -10.986)],
      finish: 'asphalt:#ac8376',
      y: -0.019,
    },
  ],
}

// At the busway the surveyed footway w206882130 is only 1.3–1.6 m
// from the houses. Keep the planting shallow and omit it at nos. 5–7.
function terrace(at: Frame, span: number): Yard {
  const parts = [
    [0.468, span / 4 - 0.986],
    [span / 4 + 0.988, (3 * span) / 4 - 0.985],
    [(3 * span) / 4 + 0.986, span - 0.16],
  ]
  return {
    paving: [walk(at, span / 4, 1.095), walk(at, (3 * span) / 4, 1.092)],
    edges: parts.map(([a, b], i) => ({
      kind: 'hedge',
      line: [at(a, 0.343), at(b, 0.338)],
      depth: 0.398,
      height: 1.295 + i * 0.027,
      tint: i === 1 ? '#536332' : '#596a36',
    })),
  }
}
export const garden = merge(
  forecourt,
  turns,
  terrace(frameAt([538.6, -3391.3], Math.atan2(3.1, 16.4)), 16.692),
  terrace(frameAt([565.3, -3396.5], Math.atan2(3, 16.5)), 16.77),
  terrace(frameAt([581.8, -3399.8], Math.atan2(3, 16.1)), 16.38)
)
const { walls, solids } = guards(garden)
for (const [i, line] of railRuns.entries()) walls.push(['rails-' + i, line, 0.075, 1.103])
walls.push(['name-board', [corner(16.582, 2.738), corner(18.24, 2.738)], 0.077, 0.923])
solids.push(['splay-stair', plot(splay(8.41, 0.358), angledYaw, 5.332, 0.716), 10.017])
for (const s of [-1, 1]) {
  solids.push(['splay-pier' + s, plot(splay(8.41 + s * 1.123, 1.644), angledYaw, 0.423, 0.429), 2.583])
  solids.push(['corner-pier' + s, plot(corner(12.299 + s * 1.123, 1.739), cornerYaw, 0.423, 0.429), 2.583])
}
export default {
  homes: [
    'w869928204',
    'w869928205',
    'w869928202',
    'w869928203',
    'w869928201',
    'w869928200',
    'w869928197',
    'w206839968',
    'w430553336',
    'w869928211',
  ],
  bounds: [536, -3500, 619, -3388],
  walls,
  solids,
} satisfies PlacePlan
