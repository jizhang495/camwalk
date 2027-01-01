import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

// At no. 2 the white door cuts across the corner. The covered space
// alongside ends before the rear wall, as do all four bays at no. 26.
export const pink = frameAt([20.8, -3151.2], Math.atan2(-0.7, 12.5))
export const coach = frameAt([33.8, -3128.7], Math.atan2(12.1, -1.1))
export const clearance = 2.358
export const port = [pink(3.463, 0.483), pink(6.378, 0.483), pink(6.378, -5.349), pink(3.463, -5.349)]
export const corner = [pink(-0.033, -1.327), pink(0, 0), pink(1.367, 0)]
export const porch: Vec2[] = [
  corner[0],
  corner[2],
  pink(3.036, 0),
  pink(3.036, 0.483),
  port[0],
  port[3],
  port[2],
  port[1],
  pink(6.803, 0.483),
  pink(6.803, 0),
  [33.3, -3150.5],
  [35, -3158.4],
  [28.6, -3160],
  [27.8, -3156.7],
  [21, -3157.3],
]
export const bays = [
  [0.301, 2.486],
  [2.943, 5.077],
  [7.069, 9.245],
  [9.697, 11.832],
].map(([a, b]) => [coach(a, 0), coach(b, 0), coach(b, -5.783), coach(a, -5.783)])
export const piers: Vec2[] = [
  [33.8, -3128.7],
  ...bays.flatMap(([a, b, c, d]) => [a, d, c, b]),
  [32.7, -3140.8],
  [26, -3140.2],
  [27.1, -3128.1],
]
// The collision registry checks the original map ring before substituting
// the ground-level outline with the carport recesses.
function carport(corners: number, ring: Vec2[], covered: Vec2[][], high: number) {
  return {
    corners,
    ring: ring.flat(),
    above: covered.map((area): [number, number, number[]] => [clearance, high, area.flat()]),
  }
}
export const orchardButtercupPassages = {
  w262226518: carport(6, porch, [port, corner], 7.513),
  w262600691: carport(4, piers, bays, 7.142),
}
export const rails = [
  [pink(-0.127, -1.5), pink(-1.112, -1.567), pink(-1.171, -5.977)],
  [pink(7.411, 0.048), pink(7.441, 1.651), pink(12.441, 1.628), pink(12.437, -0.017)],
  [coach(5.251, 0.046), coach(5.256, 1.192)],
  [coach(6.912, 0.055), coach(6.911, 1.193)],
]
export const garden: Yard = {
  paving: [
    {
      ring: [
        [12.485, -3156.471],
        [20.751, -3156.811],
        corner[0],
        corner[2],
        [33.3, -3150.5],
        [41.087, -3150.536],
        [42.049, -3141.237],
        [15.467, -3141.479],
      ],
      finish: 'herringbone:#b58366',
      y: -0.018,
    },
    {
      ring: [coach(-0.171, 0), coach(12.283, 0), coach(12.159, 11.685), coach(-0.123, 11.681)],
      finish: 'herringbone:#a77961',
      y: -0.017,
    },
    ...[port, ...bays].map((ring) => ({ ring, finish: 'castConcrete:#b4a78d', y: -0.013 })),
    { ring: corner, finish: 'herringbone:#ac8067', y: -0.014 },
    {
      ring: [coach(5.266, 0), coach(6.883, 0), coach(6.888, 1.213), coach(5.255, 1.215)],
      finish: 'flags:#ba987c',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [pink(-0.734, -1.811), pink(-0.709, -5.701)],
      depth: 0.769,
      height: 0.896,
      tint: '#5d612d',
    },
    {
      kind: 'leaves',
      line: [pink(7.833, 1.131), pink(12.086, 1.131)],
      depth: 0.889,
      height: 0.872,
      tint: '#606631',
    },
  ],
  shrubs: [
    [...pink(-0.627, -2.184), 0.72, '#675f3a'],
    [...pink(-0.796, -3.612), 0.613, '#8d5235'],
    [...pink(11.24, 0.568), 0.622, '#76833b'],
  ],
  cars: [parked(coach(1.396, -3.033), coach(1.396, -1.449), 3, 0.905)],
}
const { walls, solids } = guards(garden)
for (const [i, p] of rails.entries()) walls.push(['rail-' + i, p, 0.057, 1.024])
export default {
  homes: ['w262226518', 'w262600691'],
  bounds: [12, -3159, 46, -3128],
  walls,
  solids,
} satisfies PlacePlan
