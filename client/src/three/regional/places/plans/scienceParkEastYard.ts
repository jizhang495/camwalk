import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, post, type Quad, type Yard } from '../../yardPlan'

export const unit163 = [2216.9, 0, -3283.5, Math.atan2(-0.6, 20.2)] as const
export const carPark = [2187.3, 0, -3236.1, Math.atan2(-9.5, 47.3)] as const
const c = Math.cos(unit163[3]),
  s = Math.sin(unit163[3])
const map = (x: number, z: number): Vec2 => [unit163[0] + x * c + z * s, unit163[2] - x * s + z * c]

// Keep the west office windows clear as in the letting photographs.
// A few cars from the aerial remain in the outer row on w53024412.
export const yard: Yard = {
  cars: [
    parked(map(-1.649, -53.535), map(0.2, -53.535), 6, 0.977),
    parked(map(-1.629, -58.404), map(-7, -58.404), 2, 0.927),
    parked(map(-13.496, -63.261), map(-7, -63.261), 4, 0.946),
    parked(map(-13.523, -53.433), map(-7, -53.433), 3, 0.974),
    parked(map(-13.561, -18.909), map(-18, -18.909), 6, 0.928),
    parked(map(-13.541, -16.431), map(-7, -16.431), 1, 0.94),
  ],
  shrubs: [
    [...map(-1.677, -46.861), 2.413, '#566d36'],
    [...map(0.367, -46.639), 1.558, '#5c732f'],
    [...map(2.299, -46.132), 1.602, '#475c2d'],
    [...map(-1.724, -41.363), 0.883, '#8f764e'],
    [...map(-0.842, -41.474), 0.913, '#657a49'],
    [...map(1.064, -41.801), 1.389, '#526c3c'],
    [...map(2.611, -41.89), 1.718, '#435930'],
    [...map(15.756, -67.526), 1.071, '#5f7137'],
    [...map(17.058, -67.823), 1.676, '#486936'],
    [...map(18.371, -67.574), 1.181, '#789448'],
    [...map(19.935, -67.652), 1.524, '#435e32'],
  ],
  edges: [
    {
      kind: 'hedge',
      line: [map(23.576, -64.948), map(23.68, -53.716), map(23.104, -48.086)],
      height: 1.968,
      depth: 1.587,
      tint: '#4f7137',
    },
    {
      kind: 'hedge',
      line: [map(23.749, -42.242), map(24.643, -26.994), map(23.563, -1.169)],
      height: 1.632,
      depth: 1.837,
      tint: '#445e37',
    },
  ],
}

export const bollards = [-45.628, -42.115]
const obstacles = guards(yard)

// Estimated crown centres along the Milton Road screen, the service
// lane and the narrow strip north of the parking deck. Leave w4013853 open.
export default {
  bounds: [2181, -3359, 2254, -3229],
  trees: [
    [...map(26.422, -64.118), 12.79, 12.83, 'Acer'],
    [...map(29.018, -54.474), 15.723, 15.936, 'Acer'],
    [...map(27.016, -42.096), 14.376, 13.721, 'Acer'],
    [...map(30.785, -32.775), 16.816, 17.224, 'Quercus'],
    [...map(27.016, -23.986), 13.88, 12.621, 'Acer'],
    [...map(28.974, -14.138), 15.763, 16.382, 'Acer'],
    [...map(30.721, -3.886), 14.184, 14.117, 'Acer'],
    [...map(25.471, 6.129), 13.632, 11.523, 'Quercus'],
    [...map(15.421, 6.68), 13.745, 13.129, 'Acer'],
    [...map(6.352, 5.22), 14.029, 12.806, 'Acer'],
    [...map(-1.671, 5.027), 11.926, 10.051, 'Acer'],
    [...map(-9.309, 4.129), 10.242, 9.747, 'Betula'],
    [...map(-18.329, 4.283), 9.77, 7.316, 'Acer'],
    [...map(-27.338, 6.11), 9.723, 8.48, 'Acer'],
    [...map(-18.735, -16.867), 9.664, 8.385, 'Acer'],
    [...map(-18.444, -26.393), 10.061, 8.552, 'Acer'],
    [...map(-18.461, -36.662), 8.494, 7.374, 'Betula'],
    [...map(-18.755, -48.426), 10.738, 8.619, 'Acer'],
    [...map(-18.426, -58.436), 9.08, 7.488, 'Acer'],
    [...map(29.47, 34.227), 10.689, 9.734, 'Acer'],
  ],
  walls: obstacles.walls,
  solids: [
    ...obstacles.solids,
    ...bushes(yard),
    ...bollards.map((z, i): [string, Quad, number] => ['post-' + i, post(map(-3.355, z), 0.113), 0.91]),
  ],
} satisfies PlacePlan
