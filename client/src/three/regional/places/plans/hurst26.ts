import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, thicketEnds, type Yard } from '../../yardPlan'

// The two free gables frame an open drive. Keep the broad left sweep
// for the side entrance and continue it to the gate at the back.
// https://www.rightmove.co.uk/house-prices/details/caa1a074-bd1e-4ed4-adfe-6ad8791abe57
export const yaw = Math.atan2(-6.1, 4.7)
export const at = frameAt([767.9, -1779.9], yaw)
const finish = 'herringbone:#e6d5c2'
const fore = [at(-6.318, 0.311), at(0.764, 0.627)]
const middle = [at(-3.088, 3.542), at(1.706, 3.81)]
export const yard: Yard = {
  paving: [
    { ring: [at(-6.525, -10.943), at(-1.866, -10.943), at(-1.866, -5.53), at(-6.405, -5.53)], finish },
    { ring: [at(-6.405, -5.53), at(-0.18, -5.53), fore[1], fore[0]], finish },
    { ring: [fore[0], fore[1], middle[1], middle[0]], finish },
    { ring: [middle[0], middle[1], at(2.984, 10.849), at(-0.414, 10.358)], finish },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at(-7.092, -10.53), at(-6.981, -0.17), at(-6.335, 2.128), at(-7.06, 8.283)],
      height: 2.113,
      depth: 1.112,
      tint: '#52632d',
    },
    { kind: 'board', line: [at(-2.017, -10.041), at(-0.031, -10.041)], height: 1.901, tint: '#737468' },
    {
      kind: 'leaves',
      line: [at(1.809, 0.127), at(2.354, 0.143)],
      height: 2.282,
      sprays: 8.3,
      depth: 0.746,
      tint: '#7f9133',
    },
    {
      kind: 'leaves',
      line: [at(6.819, 0.053), at(7.413, 0.067)],
      height: 2.196,
      sprays: 7.9,
      depth: 0.727,
      tint: '#617527',
    },
    // The narrow upright shrub hugs the side of the window bay.
    // Keep the paving between it and the side entrance clear.
    {
      kind: 'leaves',
      line: [at(1.066, -1.841), at(1.078, -1.193)],
      height: 1.162,
      depth: 0.296,
      tint: '#596f32',
    },
  ],
  shrubs: [
    [...at(-5.657, -10.352), 0.781, '#806539'],
    [...at(-3.289, -10.476), 0.611, '#667a42'],
    [...at(-0.125, -4.79), 0.691, '#647f36'],
    [...at(0.22, -4.159), 0.94, '#637c39'],
    [...at(0.458, -3.507), 0.563, '#919544'],
    [...at(1.132, -0.589), 0.512, '#697a37'],
    [...at(-5.934, 2.454), 0.761, '#89a24a'],
    [...at(-5.9, 3.225), 0.734, '#778b38'],
    [...at(4.828, 0.351), 0.506, '#94a64a'],
    [...at(5.339, 0.228), 0.463, '#758846'],
  ],
}
const { walls } = guards(yard)
export default {
  bounds: [755, -1794, 777, -1770],
  walls,
  solids: [...bushes(yard), ...thicketEnds(yard)],
  trees: [[764.99, -1771.83, 3.81, 3.627]],
} satisfies PlacePlan
