import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, type Yard } from '../../yardPlan'

// 81 High Street. Front steps, box bushes, clipped hedge and a clear drive
// to the later carport. The wall and its gap align with the portico axis.
// https://www.rightmove.co.uk/house-prices/details/2c8986eb-d523-4ff1-8e7c-82d35ab6e9fa
const line: Vec2[] = [
  [1518.3, -1528.7],
  [1528.1, -1534.2],
]
const at = (u: number, z: number) => offset(line, u, z)
const brick = 'gault:#907960'
export const garden: Yard = {
  paving: [
    { ring: [at(4.94, 1.79), at(6.3, 1.79), at(6.3, 5.86), at(4.94, 5.86)], finish: 'flags:#ac9f8a' },
    { ring: [at(11.24, -3.22), at(19.14, -3.18), at(19.14, 7.04), at(11.24, 6.19)], finish: 'asphalt:#c5aa82' },
  ],
  edges: [
    { kind: 'wall', line: [at(-0.09, 5.59), at(4.9, 5.59)], height: 0.9, tint: brick },
    { kind: 'wall', line: [at(6.34, 5.59), at(11.24, 5.59)], height: 0.9, tint: brick },
    { kind: 'hedge', line: [at(0, 5.16), at(4.77, 5.16)], height: 1.98, depth: 0.78, tint: '#556035' },
    { kind: 'hedge', line: [at(6.47, 5.16), at(11.28, 5.16)], height: 1.98, depth: 0.78, tint: '#5a6437' },
    { kind: 'rails', line: [at(11.24, 5.59), at(11.24, 1.31)], height: 1.39, tint: brick },
  ],
  shrubs: [
    [...at(4.63, 2.4), 0.84, '#4a5427'],
    [...at(6.61, 2.4), 0.81, '#4d5d2b'],
  ],
}
export default {
  homes: ['w108259577'],
  bounds: [1518, -1542, 1540, -1522],
  // Low garden tree visible above the wall. EA first returns approach 5 m.
  trees: [[...at(2.7, 3.25), 5.28, 4.84]],
  ...guards(garden),
} satisfies PlacePlan
