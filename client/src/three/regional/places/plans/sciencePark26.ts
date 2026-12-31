import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres along the frontage of w33831194. Positive Z is the podium.
export const origin: Vec2 = [1840.2, -3029.1]
export const turn = Math.atan2(49.4, 18.3)
const c = Math.cos(turn),
  s = Math.sin(turn)
const map = ([x, z]: Vec2): Vec2 => [origin[0] + c * x + s * z, origin[1] - s * x + c * z]

// w1254005601–05. Keep both ends and the intermediate landing aligned.
// The ramps on w1254005606 have their own, shallower handrails.
export const steps: Vec2[] = [
  [47.58, 20.77],
  [44.87, 18.36],
  [43.56, 17.13],
  [42.13, 15.85],
]
export const rails: Vec2[][] = [
  [
    [48.28, 19.99],
    [42.83, 15.07],
  ],
  [
    [46.88, 21.55],
    [41.43, 16.63],
  ],
  [
    [46.13, 15.79],
    [49.11, 3.96],
  ],
  [
    [43.27, 2.88],
    [41.68, 13.45],
  ],
]
export const borders: Vec2[][] = [
  [
    [46.15, 22.18],
    [44.82, 25.8],
    [28.92, 23.63],
  ],
  [
    [41.03, 16.79],
    [29.19, 6.36],
  ],
  [
    [27.33, 11.4],
    [26.26, 21.74],
  ],
  [
    [20.96, 8.81],
    [19.77, 20.15],
  ],
]
export const lights: Vec2[] = [
  [21.33, 9.46],
  [20.58, 16.51],
  [27.52, 7.41],
  [26.75, 13.31],
  [29.99, 6.48],
  [40.45, 15.87],
  [49.09, 20.16],
]

type Wall = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [1813, -3106, 1881, -3040],
  walls: [
    ...rails.map((line, i): Wall => ['rail-' + i, line.map(map), 0.062, 1.03]),
    ...borders.map((line, i): Wall => ['wall-' + i, line.map(map), 0.157, 0.53]),
    ...lights.map(
      ([x, z], i): Wall => ['light-' + i, [map([x - 0.081, z]), map([x + 0.081, z])], 0.112, 0.916]
    ),
  ],
} satisfies PlacePlan
