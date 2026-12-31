import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// From the south end of w48205171 edge 1. +Z looks towards w4013827.
export const origin: Vec2 = [2000.4, -3097.3]
export const turn = Math.atan2(29.4, -24.2)
const c = Math.cos(turn),
  s = Math.sin(turn)
const point = (x: number, z: number): Vec2 => [origin[0] + c * x + s * z, origin[1] - s * x + c * z]

export const lamp: Vec2 = [13.21, 6.04]
export const plant = [
  { x: 37.84, z: -0.29, w: 1.84, d: 1.56, h: 1.11 },
  { x: 39.02, z: -4.38, w: 1.8, d: 4.93, h: 1.7 },
]
type Solid = NonNullable<PlacePlan['solids']>[number]
function solid(name: string, x: number, z: number, w: number, d: number, h: number): Solid {
  const a = w / 2,
    b = d / 2
  return [name, [point(x - a, z - b), point(x + a, z - b), point(x + a, z + b), point(x - a, z + b)], h]
}

export default {
  bounds: [1961, -3132, 2004, -3085],
  solids: [
    solid('lamp', ...lamp, 0.13, 0.13, 4.1),
    ...plant.map(({ x, z, w, d, h }, i) => solid('plant-' + i, x, z, w, d, h)),
  ],
  // Estimated crown beside the cardio room, EA TL4560 1 m, 2022.
  trees: [[...point(26.61, -18.01), 3.66, 3.21]],
} satisfies PlacePlan
