import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Quad, type Yard } from '../../yardPlan'

// The walls of the consulting rooms run along edge 7 and then out
// to Hurst Park Avenue. Measure the forecourt from the recessed wall.
export const yaw = Math.atan2(-8.1, 6.5)
export const at = frameAt([851.1, -1672.5], yaw)
export const posts = [
  at(7.56, 1.47),
  at(7.3, 3.54),
  at(7.1, 5.61),
  at(6.48, 10.13),
  at(7.94, 10.16),
  at(9.4, 10.15),
]
export const stands = [10.98, 12.37, 13.8].map((u) => at(u, 9.61))
export const yard: Yard = {
  edges: [
    { kind: 'board', line: [at(-1.71, 0.32), at(-1.71, 10.56)], height: 1.71, tint: '#866540' },
    {
      kind: 'wall',
      line: [at(16.93, 6.23), at(16.93, 11.07)],
      height: 1.91,
      tint: 'brick:#97725a',
      coping: 'brick:#7d5942',
    },
  ],
  shrubs: [
    [...at(5.28, 1.31), 1.79, '#838638'],
    [...at(5.73, 1.16), 1.18, '#adb15f'],
    [...at(15.24, 8.57), 0.73, '#495923'],
    [...at(15.92, 8.68), 0.85, '#657536'],
    [...at(16.45, 9.29), 0.64, '#8a8a42'],
    [...at(10.28, 8.17), 0.36, '#969135'],
  ],
}
const { walls } = guards(yard)
export default {
  homes: ['w45827327'],
  bounds: [840, -1674, 858, -1652],
  walls,
  solids: [
    ...bushes(yard),
    ...posts.map((p, i): [string, Quad, number] => ['bollard-' + i, post(p, 0.16), 0.87]),
    ...stands.map((p, i): [string, Quad, number] => ['stand-' + i, plot(p, yaw, 0.072, 0.762), 0.81]),
  ],
} satisfies PlacePlan
