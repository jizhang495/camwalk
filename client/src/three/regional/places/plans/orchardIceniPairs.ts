import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

const bend = frameAt([-48.5, -3158.3], Math.atan2(5, 1))
const lane = frameAt([-85.7, -3171.1], Math.atan2(-4.4, -1.8))
export const rails = [
  [bend(-0.032, -1.973), bend(-0.018, 1.277), bend(2.631, 1.296)],
  [bend(4.121, 1.426), bend(6.061, 1.38)],
  [bend(7.579, 1.398), bend(10.384, 1.426), bend(10.355, 0.115)],
  [lane(-0.088, -1.559), lane(-0.066, 1.65), lane(2.836, 1.642)],
  [lane(4.274, 1.62), lane(5.339, 1.62)],
  [lane(6.789, 1.62), lane(12.417, 1.587)],
  [lane(13.882, 1.58), lane(14.469, 1.585), lane(14.448, 0.053)],
]
export const garden: Yard = {
  paving: [
    {
      ring: [bend(-3.634, -0.04), bend(10.482, -0.084), bend(10.536, 2.145), bend(-3.621, 1.799)],
      finish: 'herringbone:#ab805e',
      y: -0.017,
    },
    {
      ring: [lane(-1.548, -0.122), lane(15.874, -0.058), lane(15.856, 5.586), lane(-1.638, 5.867)],
      finish: 'pavement:#a89986',
      y: -0.017,
    },
    ...[3.401, 6.799].map((u) => ({
      ring: [bend(u - 0.655, 0.051), bend(u + 0.665, 0.014), bend(u + 0.649, 1.525), bend(u - 0.648, 1.525)],
      finish: 'flags:#b59f84',
      y: -0.012,
    })),
  ],
  edges: [
    {
      kind: 'board',
      line: [bend(0.05, -10.782), bend(0, -19.829), bend(10.151, -19.832), bend(10.233, -10.849)],
      height: 1.769,
      tint: '#775843',
    },
    { kind: 'board', line: [bend(5.18, -10.802), bend(5.162, -19.801)], height: 1.705, tint: '#6b5042' },
    { kind: 'wall', line: [bend(0.018, -1.902), bend(0.02, -10.839)], height: 1.767, tint: 'gault:#c59871' },
    {
      kind: 'board',
      line: [lane(-0.112, -9.967), lane(-0.051, -16.057), lane(14.493, -16.041), lane(14.261, -10.025)],
      height: 1.806,
      tint: '#87624b',
    },
    ...[4.689, 9.516].map((u) => ({
      kind: 'board' as const,
      line: [lane(u, -9.996), lane(u, -16.04)],
      height: 1.761,
      tint: '#7a604e',
    })),
    {
      kind: 'leaves',
      line: [bend(0.194, 0.596), bend(2.033, 0.641)],
      height: 1.072,
      depth: 0.758,
      tint: '#6b783d',
    },
    {
      kind: 'leaves',
      line: [bend(4.641, 0.581), bend(5.62, 0.561)],
      height: 1.341,
      depth: 0.695,
      tint: '#657132',
    },
    {
      kind: 'leaves',
      line: [bend(7.979, 0.622), bend(9.934, 0.605)],
      height: 0.941,
      depth: 0.951,
      tint: '#7f8c65',
    },
    ...[
      [0.201, 2.348],
      [7.416, 11.959],
    ].map(([a, b]) => ({
      kind: 'privet' as const,
      line: [lane(a, 0.985), lane(b, 0.986)],
      height: 0.729,
      depth: 0.686,
      tint: '#5d692b',
    })),
  ],
  shrubs: [
    [...bend(2.395, 0.381), 0.803, '#a6a925'],
    [...bend(4.861, 0.905), 0.931, '#8b4031'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, p] of rails.entries()) walls.push(['rail-' + i, p, 0.059, 1.042])
export default {
  homes: ['w192671079', 'w192671135', 'w262289385', 'w868757918', 'w868757919'],
  bounds: [-102, -3175, -40, -3145],
  walls,
  solids,
  trees: [
    [...lane(4.558, 3.324), 6.42, 3.312],
    [...lane(12.149, 3.221), 5.774, 3.201],
  ],
} satisfies PlacePlan
