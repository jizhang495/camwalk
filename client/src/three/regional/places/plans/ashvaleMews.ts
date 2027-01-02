import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// D11 B081. Local origin at the shared downpipe between 17 and 15.
// +x heads towards Albemarle Way. +z runs out to w129263238.
const front = ruler([
  [313.3, -2832.6],
  [321.7, -2823.9],
])
const rear = ruler([
  [317.5, -2828.3],
  [321.7, -2823.9],
]).at
export const at = (x: number, z: number) => front.at(x + 6.01, z)
export const side = [at(6.09, 0.01), at(7.37, 0.02), at(7.36, 3.46)]
export const beds = [
  [at(-5.68, 2.69), at(-3.51, 2.75), at(-2.29, 2.84)],
  [at(0.12, 2.14), at(0.37, 3.29), at(2.97, 3.36)],
]

// Origin between no. 21 and no. 19, the next pair to the west.
const frontage = ruler([
  [304.3, -2843.4],
  [312.4, -2834.5],
])
export const west = (x: number, z: number) => frontage.at(x + 6.02, z)
export const beech = [west(0.15, 4.36), west(2.26, 4.49), west(3.72, 4.38)]
export default {
  homes: ['w430051591', 'w146483046', 'w430051636', 'w146483045'],
  bounds: [301, -2845, 324, -2819],
  solids: [
    ['extension', [rear(1.064, -6.819), rear(1.064, -10.161), rear(4.168, -10.161), rear(4.168, -6.819)], 2.79],
  ],
  walls: [
    ['beech', beech, 1.09, 2.37],
    ['conifer', [west(-2.19, 1.92), west(-2.19, 1.96)], 0.61, 2.73],
    ['side', side, 0.097, 1.68],
    ['privet', beds[0], 0.84, 0.94],
    ['rosemary', beds[1], 0.82, 0.76],
  ],
} satisfies PlacePlan
