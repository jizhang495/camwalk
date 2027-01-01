import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Salt Hill occupies a separate plot south of the Bridle Way paddocks.
// Its entrance is in the re-entrant corner between the two wings.
export const yaw = Math.atan2(4.5, -13.5)
export const at = frameAt([-2146.9, 2601.7], yaw)

// The open carport is west of the house. The other mapped roof, to the
// east, belongs to the much lower detached store.
export const postLines = [0.44, -4.378]
export const back: Vec2[] = [at(39.28, 0.58), at(39.28, -4.588)]
export const court: Vec2[] = [
  at(14.238, 0.182),
  at(14.402, 1.341),
  at(17.838, 3.614),
  at(25.414, 5.143),
  at(33.279, 5.652),
]
export const box: Vec2[] = [at(15.464, -4.152), at(18.936, -4.075), at(23.416, -4.12)]
export const returnHedge: Vec2[] = [at(25.972, -5.012), at(26.693, -10.443), at(26.503, -15.276)]

// Keep the gravel lane open from its bend, past both field fences and
// into the court. Probe the boundary positions in the field polygons
// w171928035 and w171928068 against the mapped line of w179425621.
const len = Math.hypot(26.9, 44.1)
export const drive = (t: number, r: number): Vec2 => [
  -2158.7 + (-26.9 * t - 44.1 * r) / len,
  2537.1 + (44.1 * t - 26.9 * r) / len,
]
export const wire: Vec2[] = [drive(3.05, -2.681), drive(42.993, -2.681), [-2135.8, 2592.9]]
export const rail: Vec2[] = [drive(6.602, 2.184), drive(43.871, 2.407), [-2192.209, 2575.219]]
export const pole = drive(40.032, 2.546)
export const nearPole = drive(6.965, 2.671)

export default {
  bounds: [-2193, 2540, -2135, 2622],
  homes: ['w179425609', 'w365390678'],
  ways: ['w179425621'],
  walls: [
    ['netting', wire, 0.093, 1.152],
    ['pasture', rail, 0.124, 1.322],
    ['court', court, 1.011, 1.384],
    ['box', box, 1.224, 2.104],
    ['return', returnHedge, 1.417, 1.734],
    ['carport', back, 0.262, 2.417],
  ],
  solids: [
    ['pole', plot(pole, 0, 0.211, 0.211), 6.141],
    ['supply', plot(nearPole, 0, 0.211, 0.211), 6.141],
    ['glasshouse', plot(at(21.369, -17.403), yaw, 2.794, 0.606), 2.133],
    ['north-pier', plot(at(34.07, postLines[0]), yaw, 0.537, 0.586), 2.417],
    ['south-pier', plot(at(34.07, postLines[1]), yaw, 0.537, 0.586), 2.417],
  ],
  trees: [
    [...at(11.67, -18.156), 10.926, 8.916, 'Fagus'],
    [...at(45.704, 7.823), 9.01, 6.972, 'Fagus'],
    [...at(42.147, -0.506), 9.112, 6.831, 'Fagus'],
    [...at(14.68, 8.82), 6.13, 4.128, 'Betula'],
  ],
} satisfies PlacePlan
