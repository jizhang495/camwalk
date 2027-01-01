import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Milne Gardens w906215727. Local metres along Gildenhowe from the west
// corner of No. 17 and then towards Milne Avenue. The Eddington Edition
// photograph and the later view from Gildenhowe place the two slides
// and the white wall in the angle of w906215729. Keep the walk clear.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWCD-Eddington-Edition_Summer-2024_UPDATED.pdf#page=2
// https://www.onthemarket.com/details/20988386/
// Locations and dimensions estimated. Allow about 2 m either way at
// the tower, 4 m at the wall. The swings are recorded but off camera.
export const yaw = 0.89421
export const at = ([s, v]: Vec2): Vec2 => [
  -2052.1 + 0.626135 * s - 0.779715 * v,
  -2044.8 - 0.779715 * s - 0.626135 * v,
]

// Openings towards the Gildenhowe footway and the west return of the path.
export const rails: Vec2[][] = [
  [
    [-9.94, 31.72],
    [-7.05, 28.95],
    [-6.38, 27.42],
    [-5.94, 27.42],
  ],
  [
    [-3.99, 27.14],
    [4.65, 26.8],
    [8.9, 30.48],
    [14.8, 36.73],
    [14.8, 41.66],
    [13.92, 42.87],
    [-14.15, 42.87],
    [-16, 40.21],
    [-16, 37.43],
    [-11.63, 33.32],
  ],
]
export const wall: Vec2[] = [
  [7.1, 31.35],
  [7.1, 29.43],
  [5.2, 27.95],
  [4.48, 27.61],
]
export const tower: Vec2 = [1.36, 34.35]
export const beam: Vec2 = [-4.6, 40.2]
export const seat: Vec2 = [12.61, 39.87]
export const seesaw: Vec2 = [-2.26, 29.92]
export const bumps: [Vec2, number, number, string][] = [
  [[3.33, 29.94], 1.12, 0.37, 'aggregate:#e2a53d'],
  [[-3.04, 27.84], 1.04, 0.44, 'aggregate:#da8065'],
]
const ground = (p: Vec2, w: number, d: number) => plot(at(p), yaw, w, d)
const solids: NonNullable<PlacePlan['solids']> = [
  ['tower', ground([1.5, 34.35], 1.33, 1.7), 3.49],
  ['bridge', plot(at([2.36, 35.28]), yaw + 0.68, 1.71, 0.87), 2.02],
  ['deck', ground([3.21, 35.8], 1.01, 1.84), 3.13],
  ['ramp', ground([4.35, 35.75], 1.53, 0.76), 1.95],
  ['chute', plot(at([2.14, 33.44]), yaw + 0.83, 0.61, 1.67), 1.28],
  ['slide', ground([5.98, 30.39], 2.3, 0.63), 1.57],
  ['seat', ground(seat, 1.82, 0.64), 0.9],
  ['rocker', ground(seesaw, 0.48, 1.54), 0.84],
]
for (const s of [-1, 1]) {
  const [x, v] = beam
  solids.push(
    ['frame' + s, ground([x + s * 2.3, v], 0.18, 2.16), 2.47],
    ['swing' + s, ground([x + s * 1.02, v], 0.39, 0.39), 0.78]
  )
}
bumps.forEach(([p, r, h], i) => solids.push(['bump' + i, ground(p, r, r), h]))

// Saplings along the green in the July 2024 photograph. Tree heights,
// genera and the extent of the planting behind the wall are estimates.
const stems: [number, number, number, number][] = [
  // A long clear stem beside the seesaw frames the orange roof.
  [-7.83, 34.18, 6.68, 1.98],
  [-13.82, 40.14, 4.1, 2.4],
  [-11.4, 44.5, 6.2, 3.4],
  [-4.2, 44.74, 6.6, 3.91],
  [1.42, 44.41, 5.9, 3.4],
  [6.86, 44.57, 5.7, 3.47],
  [12.9, 44.84, 5.8, 3.64],
  [17.82, 44.76, 5.4, 3.4],
  [17.51, 40.74, 4.4, 2.6],
  [20.35, 34.22, 4.3, 2.46],
  [17.39, 31.61, 5.2, 3.19],
  [15.32, 28.9, 6.1, 3.4],
  [16.81, 21.34, 5.67, 3.15],
  [11.18, 21.4, 5.61, 3.42],
  [5.24, 21.23, 5.66, 3.41],
  [-1.13, 21.52, 6.15, 3.9],
]
export default {
  bounds: [-2095, -2083, -2069, -2055],
  solids,
  walls: [
    ['climbing', wall.map(at), 0.27, 3.09],
    ...rails.map((row, i): NonNullable<PlacePlan['walls']>[number] => ['rail' + i, row.map(at), 0.08, 0.95]),
  ],
  trees: stems.map(([x, v, h, d]) => [...at([x, v]), h, d]),
} satisfies PlacePlan
