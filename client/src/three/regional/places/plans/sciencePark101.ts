import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// West elevation from the mapped north-west corner. The TL4560 return
// and the two oblique views extend the north wall beyond the outline.
export const oneZeroOne = [2166.4, 0, -3190.6, Math.atan2(-49.9, -1.3)] as const
const c = Math.cos(oneZeroOne[3]),
  s = Math.sin(oneZeroOne[3])
function map(x: number, z: number): Vec2 {
  return [oneZeroOne[0] + x * c + z * s, oneZeroOne[2] - x * s + z * c]
}
const strip = (l: number, r: number, b: number, f: number) =>
  plot(map((l + r) / 2, (b + f) / 2), oneZeroOne[3], r - l, f - b)

export const gateColumns: Vec2[] = [
  [-1.43, -1.32],
  [-4.16, -7.25],
  [-4.16, -16.47],
  [-4.16, -25.69],
]
export const lamps = [-33.82, -28.325]
export const bollardX = -4.014
export const intercom: Vec2 = [-3.591, -32.611]
export const totem = [-6.543, 4.932, -0.539] as const

export default {
  bounds: [2161, -3201, 2223, -3140],
  solids: [
    ['office', strip(-4.64, 0.272, -55.423, -35.85), 12.776],
    ['atrium', strip(-2.03, 0.22, -35.85, -6.21), 12.776],
    ['door', strip(-3.21, -2.01, -32.785, -29.965), 2.71],
    ['directory', plot(map(totem[0], totem[1]), oneZeroOne[3] + totem[2], 0.636, 0.229), 3.391],
    ...gateColumns.map(([x, z], i): [string, Quad, number] => ['pier-' + i, post(map(x, z), 0.416), 12.786]),
    ['intercom', post(map(...intercom), 0.165), 1.142],
    ...lamps.map((z, i): [string, Quad, number] => ['bollard-' + i, post(map(bollardX, z), 0.135), 1.087]),
  ],
  trees: [
    [...map(4.774, 1.676), 10.674, 5.581, 'Pinus'],
    [...map(11.947, 0.924), 11.134, 8.53, 'Acer'],
    [...map(35.694, 0.981), 10.159, 7.131, 'Acer'],
  ],
} satisfies PlacePlan
