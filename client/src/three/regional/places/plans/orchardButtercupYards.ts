import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// Doors, ridge and eaves for the short attached stores and the larger
// courts. The rear garages face the clear space behind the row.
// The default alignment puts the ridge parallel to the front.
export const ranges: Record<string, [front: number, bays: number, eave: number, ridge: number, turn: boolean]> =
  {
    w262226513: [2, 2, 2.488, 4.161, false],
    w262226514: [3, 3, 2.493, 4.121, false],
    w262226515: [3, 4, 2.512, 4.216, false],
    w262226516: [3, 4, 2.496, 4.267, false],
    w262234089: [1, 1, 2.419, 3.179, true],
    w262234090: [3, 2, 2.463, 4.192, false],
    w262234091: [3, 1, 2.375, 3.342, true],
    w262234092: [2, 1, 2.386, 3.322, true],
    w262600689: [3, 2, 2.414, 3.972, false],
  }
export const garden: Yard = {
  paving: [
    {
      ring: [
        [-4.4, -3186.2],
        [2.4, -3177.5],
        [-1.837, -3174.013],
        [-8.65, -3182.832],
      ],
      finish: 'herringbone:#ad8162',
      y: -0.018,
    },
    {
      ring: [
        [11.9, -3169.3],
        [18.4, -3160.4],
        [13.339, -3156.348],
        [7.126, -3167.467],
      ],
      finish: 'herringbone:#a9795e',
      y: -0.019,
    },
    {
      ring: [
        [2.4, -3177.5],
        [11.9, -3169.3],
        [8.197, -3165.819],
        [-0.558, -3174.578],
      ],
      finish: 'herringbone:#ab815d',
      y: -0.017,
    },
    {
      ring: [
        [-15.2, -3187.3],
        [-13.6, -3194.1],
        [-21.297, -3195.936],
        [-22.932, -3186.154],
      ],
      finish: 'herringbone:#9e7856',
      y: -0.019,
    },
    {
      ring: [
        [-8.6, -3207.6],
        [-1.1, -3204.4],
        [-3.546, -3198.829],
        [-11.057, -3201.994],
      ],
      finish: 'herringbone:#a4785d',
      y: -0.018,
    },
    {
      ring: [
        [-20.5, -3169],
        [-24.1, -3169.5],
        [-23.449, -3174.911],
        [-19.638, -3174.158],
      ],
      finish: 'flags:#9c8770',
      y: -0.017,
    },
    {
      ring: [
        [-16.5, -3159.4],
        [-14.3, -3156.6],
        [-18.67, -3153.327],
        [-20.782, -3156.037],
      ],
      finish: 'aggregate:#a88c72',
      y: -0.018,
    },
    {
      ring: [
        [-10.4, -3151.9],
        [-7.1, -3147.7],
        [-12.221, -3143.88],
        [-15.339, -3147.817],
      ],
      finish: 'aggregate:#ac8f78',
      y: -0.019,
    },
    {
      ring: [
        [-9.9, -3143.8],
        [-7.3, -3145.6],
        [-10.368, -3150.171],
        [-13.068, -3148.505],
      ],
      finish: 'aggregate:#a5826a',
      y: -0.018,
    },
    {
      ring: [
        [20.3, -3139.7],
        [20.9, -3134],
        [17.937, -3133.694],
        [17.348, -3139.451],
      ],
      finish: 'herringbone:#af7d61',
      y: -0.018,
    },
  ],
  // Against the exposed end in the no. 1 view.
  bins: [
    [12.197, -3170.182, 3.836, '#31513e'],
    [12.792, -3170.586, 3.81, '#4c613e'],
    [13.477, -3171.105, 3.829, '#385448'],
  ],
  cars: [parked([9.513, -3166.466], [10.255, -3165.557], 4, 0.944)],
}
const { walls, solids } = guards(garden)
export default {
  homes: Object.keys(ranges),
  bounds: [-27, -3211, 24, -3131],
  walls,
  solids,
} satisfies PlacePlan
