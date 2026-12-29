import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, post, type Yard } from '../../yardPlan'

// w3811741 from Hills Road, in metres towards Rock Road and then south.
// John Sutton, 20 January 2025, https://www.geograph.org.uk/photo/7961395
// The two trees on the north side correspond to returns of 9–11 m in
// the EA 1 m survey. Estimate stems behind the walk and crowns in leaf.
export const axis: Vec2[] = [
  [1422.9, 2072.8],
  [1520.1, 2035.5],
]
export const at = (u: number, d: number) => offset(axis, u, d)
export const yaw = Math.atan2(37.3, 97.2)
export const notices = [at(18.7, 5.08), at(18, -4.68)]
export const lamp = at(26.93, -3.21)

// Leave the corner clear of w566807934 and retain the drive between
// the timber runs at w172152134. The church hedge follows w1095709048.
export const gardens: Yard = {
  edges: [
    {
      kind: 'hedge',
      line: [at(15.9, 6.81), at(24.3, 6.9), at(33, 7.22)],
      height: 1.64,
      depth: 0.84,
      tint: '#52693c',
    },
    { kind: 'hedge', line: [at(14.1, -5.69), at(18.31, -5.43)], height: 1.26, tint: '#4c683b' },
    { kind: 'palings', line: [at(19.1, -5.13), at(21.27, -5.04)], height: 1.07, tint: '#897e6a' },
    { kind: 'palings', line: [at(24.83, -4.88), at(35.1, -4.95)], height: 1.08, tint: '#796e60' },
    { kind: 'hedge', line: [at(25.14, -5.45), at(34.74, -5.62)], height: 2.02, tint: '#455d39' },
  ],
  bins: [[...at(18.71, -4.91), yaw, '#3e5133']],
  paving: [
    {
      ring: [at(21.01, -4.41), at(24.72, -4.41), at(24.65, -7.16), at(21.36, -7.16)],
      finish: 'aggregate:#d0b995',
    },
    { ring: [at(15.68, 4.41), at(33.21, 4.41), at(33.21, 7.31), at(15.68, 6.9)], finish: 'asphalt:#928a7c' },
  ],
}
const { walls, solids } = guards(gardens)
export default {
  bounds: [1431, 2052, 1468, 2075],
  walls,
  trees: [
    [...at(13.36, -5.98), 10.2, 5.9],
    [...at(24.36, -4.95), 11.8, 5.7],
  ],
  solids: [
    ...solids,
    ['south-limit', post(notices[0], 0.085), 3.47],
    ['north-limit', post(notices[1], 0.085), 3.47],
    ['lamp', post(lamp, 0.16), 5.79],
  ],
} satisfies PlacePlan
