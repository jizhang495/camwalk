import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Front chord of 25 Cambridge Science Park. Keep the pedestrian route
// behind X005 open, including the turn towards the cycleway.
export const origin: Vec2 = [1947.7, -2999.4]
export const turn = Math.atan2(35.4, -68.2)
const c = Math.cos(turn),
  s = Math.sin(turn)
const map = ([x, z]: Vec2): Vec2 => [origin[0] + c * x + s * z, origin[1] - s * x + c * z]
export const marker: Vec2[] = [
  [34.68, 24.21],
  [44.56, 24.21],
]
export const sides: Vec2[][] = [
  [
    [0.65, 19.54],
    [32.78, 19.56],
  ],
  [
    [47.08, 19.64],
    [55.4, 19.71],
    [55.4, 16.7],
    [62.79, 16.7],
    [62.79, 19.78],
    [76.4, 19.83],
  ],
]
export const rails: Vec2[][] = [
  [
    [32.78, 19.56],
    [32.78, 21.19],
    [32.28, 24.18],
  ],
  [
    [47.08, 19.64],
    [47.08, 21.47],
    [47.42, 24.26],
  ],
]
export const posts: Vec2[] = [
  [33.91, 1.88],
  [44.24, 1.87],
  [56.14, 1.88],
]
type Edge = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [1879, -3056, 1957, -2999],
  walls: [
    ['monument', marker.map(map), 0.414, 2.42],
    ...sides.map((line, i): Edge => ['retaining-' + i, line.map(map), 0.19, 2.23]),
    ...rails.map((line, i): Edge => ['rail-' + i, line.map(map), 0.049, 1.05]),
    ...posts.map(([x, z], i): Edge => ['bollard-' + i, [map([x - 0.06, z]), map([x + 0.06, z])], 0.125, 0.907]),
  ],
} satisfies PlacePlan
