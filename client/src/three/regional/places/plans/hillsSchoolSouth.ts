import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D06 B784-07. The south pair has open gravel drives crossing a
// wide verge. Leave the independent cycleway w566807935 intact.
export const panel = frameAt([1622.4, 2632.3], Math.atan2(13.4, -3.5))
export const white = frameAt([1649.6, 2704.5], Math.atan2(14.7, -6))
export const gardens = [
  [panel(-3.281, 0.903), panel(-3.127, 11.672), panel(2.737, 11.397)],
  [panel(15.171, 4.521), panel(15.439, 9.137), panel(13.719, 9.519)],
  [white(-0.771, 1.84), white(-0.747, 13.126), white(7.267, 13.527)],
]
export const extension = 15.149
export const bayFront = 1.189
export const garageCentre = 18.309
export const garageFront = 4.52
export const garageDepth = 6.054
export const half = 1.348
export default {
  homes: ['w172138977', 'w172138986'],
  bounds: [1617, 2613, 1664, 2706],
  walls: [
    ['west-screen', gardens[0], 1.229, 3.285],
    ['east-screen', gardens[1], 1.221, 2.193],
    ['evergreen', gardens[2], 0.867, 2.443],
  ],
  solids: [
    [
      'utility',
      [panel(13.72, -0.224), panel(extension, -0.224), panel(extension, -4.519), panel(13.72, -4.519)],
      3.334,
    ],
    [
      'gable',
      [white(1.243, -0.054), white(1.243, bayFront), white(10.851, bayFront), white(10.851, -0.054)],
      5.064,
    ],
    [
      'garage',
      [
        white(garageCentre - half, garageFront - garageDepth),
        white(garageCentre - half, garageFront),
        white(garageCentre + half, garageFront),
        white(garageCentre + half, garageFront - garageDepth),
      ],
      2.835,
    ],
  ],
} satisfies PlacePlan
