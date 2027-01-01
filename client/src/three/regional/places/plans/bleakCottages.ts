import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// B752. From the front left corner of No. 193, facing the road. The paths
// reach the back of the footway with the drive between the two plots clear.
// https://www.geograph.org.uk/photo/6916737
// https://www.geograph.org.uk/photo/7913576
const at = frameAt([1955.7, 1783.8], -Math.atan2(2.4, 9.4))
const flags = 'flags:#b9afa0'
export const garden: Yard = {
  paving: [
    { ring: [at(-13.44, 5.57), at(-11.87, 5.57), at(-11.87, 12.21), at(-13.44, 12.21)], finish: flags },
    { ring: [at(0.54, -0.04), at(2.24, -0.04), at(2.24, 12.06), at(0.54, 12.06)], finish: flags },
  ],
  edges: [
    { kind: 'wall', line: [at(-17.51, 11.46), at(-13.57, 11.41)], height: 0.72, tint: 'gault:#c7b391' },
    { kind: 'hedge', line: [at(-17.44, 10.89), at(-13.73, 10.84)], height: 1.04, depth: 0.78, tint: '#4c6029' },
    { kind: 'hedge', line: [at(-11.58, 11.07), at(-7.75, 11.02)], height: 1.34, depth: 0.86, tint: '#536630' },
    {
      kind: 'hedge',
      line: [at(-0.03, 0.05), at(-0.03, 10.94), at(0.48, 10.94)],
      height: 1.31,
      depth: 0.71,
      tint: '#405a2b',
    },
    { kind: 'hedge', line: [at(2.38, 10.91), at(10.45, 10.79)], height: 1.4, depth: 0.84, tint: '#455e2d' },
    { kind: 'privet', line: [at(7.98, 1.39), at(9.61, 1.39)], height: 1.43, tint: '#506a31' },
  ],
  shrubs: [
    [...at(-9.62, 6.96), 1.37, '#567242'],
    [...at(3.21, 1.72), 0.78, '#718245'],
    [...at(5.16, 8.73), 1.71, '#627b40'],
    [...at(7.41, 9.23), 2.04, '#507039'],
    [...at(9.75, 6.59), 1.5, '#678744'],
    [...at(10.17, 8.93), 1.98, '#4f783e'],
    [...at(12.44, 8.54), 1.82, '#6c7643'],
    [...at(17.82, 7.82), 1.83, '#5c6830'],
    [...at(18.57, 4.47), 2.06, '#50632a'],
    [...at(23.38, 8.87), 0.84, '#5c7333'],
    [...at(24.32, 9.47), 0.61, '#4f7628'],
    [...at(30.47, 8.12), 1.04, '#658640'],
  ],
}
const boundary = guards(garden)
export default {
  homes: ['w171768709'],
  bounds: [1934, 1782, 1985, 1803],
  trees: [
    [...at(-15.85, 9.17), 6.53, 4.26],
    [...at(8.96, 8.65), 4.37, 4.73],
  ],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(garden),
    ['bay', [at(3.57, -0.03), at(7.24, -0.03), at(6.31, 0.85), at(4.5, 0.85)], 7.07],
  ],
} satisfies PlacePlan
