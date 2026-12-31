import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The front chord of w36539929. Negative Z points towards the lake.
// The café entrance and stepped terrace face the middle of w24368897.
export const origin: Vec2 = [1963, -3273.9]
export const turn = Math.atan2(60.4, 23.5)
const c = Math.cos(turn),
  s = Math.sin(turn)
const map = ([x, z]: Vec2): Vec2 => [origin[0] + c * x + s * z, origin[1] - s * x + c * z]

export const start: Vec2 = [13.93, -46.85]
export const spin = Math.acos(0.225)
export const shelter = ([x, z]: Vec2): Vec2 =>
  map([start[0] + x * Math.cos(spin) + z * Math.sin(spin), start[1] - x * Math.sin(spin) + z * Math.cos(spin)])
export const tables: Vec2[] = [
  [1.22, 2.135],
  [3.83, 2.148],
  [6.594, 1.814],
]
export const terrace: Vec2 = [21.41, -30.38],
  bin: Vec2 = [13.986, -45.747]
export const posts: Vec2[] = [
  [0, 0],
  [2.62, 0],
  [5.44, 0],
  [8.04, 0],
  [4.18, 4.46],
  [0, 4.46],
]
export const arc: Vec2[] = Array.from({ length: 13 }, (_, i) => {
  const a = (i * Math.PI) / 12
  return [8.04 + 1.42 * Math.sin(a), 1.42 * (1 - Math.cos(a))]
})
export const rails: Vec2[][] = [
  [
    [28.94, -31.46],
    [29.05, -34.21],
  ],
  [
    [31.13, -31.49],
    [31.27, -34.24],
  ],
  [
    [40.82, -30.43],
    [40.98, -33.19],
  ],
]
export const lights: Vec2[] = [
  [12.18, -28.38],
  [18.82, -30.65],
  [26.26, -30.86],
  [37.97, -30.71],
  [46.06, -29.66],
]
type Solid = NonNullable<PlacePlan['solids']>[number]
function obstacle(label: string, [x, z]: Vec2, a: number, b: number, h: number, toMap = shelter): Solid {
  return [
    label,
    [toMap([x - a, z - b]), toMap([x + a, z - b]), toMap([x + a, z + b]), toMap([x - a, z + b])],
    h,
  ]
}
export default {
  bounds: [1915, -3346, 1968, -3281],
  walls: [
    ['lake-rail', arc.map(shelter), 0.042, 1.06],
    ['screen', [shelter([0, 4.46]), shelter([4.18, 4.46])], 0.171, 2.51],
    ...rails.map((line, i): NonNullable<PlacePlan['walls']>[number] => [
      'stair-' + i,
      line.map(map),
      0.049,
      0.978,
    ]),
  ],
  solids: [
    obstacle('terrace', terrace, 1.227, 0.854, 0.749, map),
    obstacle('bin', bin, 0.226, 0.226, 0.917, map),
    ...tables.map((p, i) => obstacle('seat-' + i, p, 0.854, 1.227, 0.749)),
    ...posts.map((p, i) => obstacle('post-' + i, p, 0.071, 0.071, 2.58)),
    ...lights.map((p, i) => obstacle('light-' + i, p, 0.077, 0.077, 0.915, map)),
  ],
  // Estimated crowns at the breaks in the mapped woodland and on the
  // opposite bank of w24369036. Keep the path and pavilion clear.
  trees: [
    [...map([-14.8, -34.78]), 8.4, 7.74],
    [...map([15.78, -72.38]), 9.15, 7.27],
    [...map([61.71, -54.56]), 8.11, 6.53],
    [...map([78.3, -21.39]), 6.52, 6.77],
    [...map([53.99, -35.2]), 8.19, 7.21],
    [...map([93.8, -12.08]), 10.409, 9.41],
    [...map([49.136, -42.112]), 9.881, 8.64],
    [...map([109.33, -26.7]), 10.985, 9.63],
  ],
} satisfies PlacePlan
