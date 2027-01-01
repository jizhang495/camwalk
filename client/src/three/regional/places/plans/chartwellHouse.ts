import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// At No 622 local +X follows the brickwork west. Positive Z faces out
// towards Newmarket Road. Preserve the mapped cycleway w169994347.
// https://coulson.co.uk/project/chartwell-house-cambridge/
export const yaw = Math.atan2(0.2, -10.6)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (u: number, z: number): Vec2 => [2998.3 + c * u + s * z, -919.1 - s * u + c * z]
export const porch = { l: 14.875, r: 18.561, z: 3.34, start: 0.4, width: 2.26 }
const { l, r, z, start, width } = porch
const arm = start + 0.194,
  right = l + start + width - 0.194

// The foreground hedge and brick rails sit inside the cycleway edge.
// Leave the two flat entrances and the salon door clear.
export const yard: Yard = {
  edges: [
    { kind: 'privet', line: [at(-1.17, 2.93), at(5.361, 2.93)], depth: 0.876, height: 1.281, tint: '#8baa67' },
    {
      kind: 'privet',
      line: [at(-3.224, 0.44), at(-3.224, 2.917), at(-5.628, 2.917)],
      depth: 1.01,
      height: 1.42,
      tint: '#9aaa5d',
    },
    {
      kind: 'privet',
      line: [at(18.932, 3.11), at(23.333, 2.79)],
      depth: 0.791,
      height: 1.244,
      tint: '#77995f',
    },
    { kind: 'rails', line: [at(23.806, 2.807), at(27.243, 2.807)], height: 1.242, tint: 'gault:#b08b64' },
    { kind: 'rails', line: [at(27.753, 0.859), at(27.753, 2.899)], height: 1.302, tint: 'gault:#c39564' },
  ],
  shrubs: [
    [...at(7.331, 2.412), 0.857, '#614f39'],
    [...at(8.147, 2.214), 0.951, '#706340'],
    [...at(9.133, 2.247), 0.816, '#746039'],
    [...at(21.173, 1.641), 1.027, '#475730'],
    [...at(23.114, 1.772), 0.904, '#436431'],
  ],
}
export default {
  bounds: [2966, -927, 3005, -903],
  walls: guards(yard).walls,
  solids: [
    ...bushes(yard),
    ['porch-left', plot(at(l + arm / 2, (2.525 + z) / 2), yaw, arm, z - 2.275), 4.42],
    ['porch-right', plot(at((r + right) / 2, (2.525 + z) / 2), yaw, r - right, z - 2.275), 4.42],
  ],
  trees: [
    [...at(4.487, 1.237), 5.17, 2.971],
    [...at(9.554, 1.175), 4.417, 2.36],
  ],
} satisfies PlacePlan
