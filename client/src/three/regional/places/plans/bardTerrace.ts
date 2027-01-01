import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Survey frame on the south-east wall of 191. The strips beside the
// pool stop short of w53042882, preserving the mapped bridge and landing.
export const research = [2150.5, 0, -3469, Math.atan2(32.6, 26.6)] as const
const c = Math.cos(research[3]),
  s = Math.sin(research[3])
const map = (x: number, z: number): Vec2 => [research[0] + x * c + z * s, research[2] - x * s + z * c]
export const poolSide = [
  [-4.34, -0.07, -25.574],
  [-4.693, -30.368, -111.44],
]
type Wall = NonNullable<PlacePlan['walls']>[number]
type Solid = NonNullable<PlacePlan['solids']>[number]
function area(name: string, x: number, a: number, z: number, b: number, h: number): Solid {
  return [name, [map(x, z), map(a, z), map(a, b), map(x, b)], h]
}
export const posts = Array.from({ length: 12 }, (_, i) => 42.404 + 3.413 * i)
export default {
  bounds: [2054, -3543, 2214, -3449],
  trees: [
    [...map(34.54, 9.71), 4.469, 3.768, 'Acer'],
    [...map(63.62, 5.961), 4.893, 4.175, 'Acer'],
    [...map(81.763, 2.427), 4.188, 3.716, 'Acer'],
    [...map(-15.3, 19.45), 8.741, 8.188, 'Acer'],
    [...map(-20.608, -39.422), 5.428, 4.903, 'Acer'],
    [...map(-17.07, -48.912), 7.957, 5.934, 'Acer'],
    [...map(-19.274, -58.643), 6.526, 5.533, 'Acer'],
    [...map(-18.079, -71.674), 6.817, 5.944, 'Acer'],
    [...map(-18.23, -85.12), 6.829, 5.196, 'Acer'],
    [...map(-19.42, -97.621), 5.352, 5.113, 'Acer'],
    [...map(-18.514, -106.43), 6.043, 5.816, 'Acer'],
  ],
  solids: [
    area('dining', 6.528, 28.364, 0, 5.446, 0.473),
    area('landing', -1.711, -0.004, -26.097, -29.847, 1.104),
    area('west-step', 44.812, 46.519, -15.612, -13.696, 1.104),
    area('east-step', 76.113, 77.82, -15.612, -13.696, 1.104),
    ...poolSide.map(([x, z, b], i) => area('apron-' + i, x, 0.009, z, b, 1.104)),
  ],
  walls: posts.map(
    (x, i): Wall => ['yard-' + i, [map(x - 0.061, -1.176), map(x + 0.061, -1.176)], 0.119, 0.893]
  ),
} satisfies PlacePlan
