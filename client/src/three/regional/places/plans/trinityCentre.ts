import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres from the left end of the colonnade, along w36539925 edge 14.
// The lawn is in front (+z), the lake to the left (-x).
export const origin: Vec2 = [1944.3, -3126.5]
export const turn = Math.atan2(16, 19.8)
const c = Math.cos(turn),
  s = Math.sin(turn)
const map = ([x, z]: Vec2): Vec2 => [origin[0] + c * x + s * z, origin[1] - s * x + c * z]

// Outside of w1320103049. Leave the corner by the boardwalk w1320103050
// clear. The escape stair is on the building side of the existing path.
export const rail: Vec2[] = [
  [-34.43, -19.86],
  [-36.53, -15.25],
  [-37.48, -10.1],
  [-37.35, -5.49],
  [-36.61, -0.52],
  [-32.66, -1.58],
]
export const stair: Vec2 = [-31.81, -19.28]
export const lamp: Vec2 = [33.7, -0.94]
export const marker: Vec2 = [28.76, 2.01]
export const lights: Vec2[] = [
  [39.45, 8.29],
  [31.69, 4.83],
]

type Solid = NonNullable<PlacePlan['solids']>[number]
function post(name: string, [x, z]: Vec2, r: number, height: number): Solid {
  return [name, [map([x - r, z - r]), map([x + r, z - r]), map([x + r, z + r]), map([x - r, z + r])], height]
}

export default {
  bounds: [1896, -3164, 1985, -3075],
  walls: [
    ['terrace', rail.map(map), 0.07, 1.12],
    [
      'marker',
      [map([marker[0] - 0.307, marker[1] + 0.397]), map([marker[0] + 0.307, marker[1] - 0.397])],
      0.07,
      1.614,
    ],
  ],
  solids: [
    post('stair', stair, 0.92, 4.05),
    post('lamp', lamp, 0.06, 4.98),
    ...lights.map((p, i) => post('light-' + i, p, 0.09, 0.88)),
  ],
  // Estimated woodland edges on either side of r1810252, from the
  // lakeside view and the 2022 surface. Keep away from the boardwalk.
  trees: [
    [...map([-32.98, -28.44]), 12.4, 11.2],
    [...map([-37.42, -30.59]), 10.3, 8.9],
    [...map([-44.3, -25.23]), 8.7, 8.3],
    [...map([-26.3, 11.4]), 6.2, 6.1],
    [...map([-21.9, 10.1]), 7.8, 7.4],
    // The taller returns behind the service drive, w373425470.
    [...map([-10.14, -47.35]), 10.7, 7.2],
    [...map([-0.49, -41.86]), 11.8, 7.7],
    [...map([2.52, -44.76]), 12.43, 7.2],
    [...map([14.17, -36.32]), 8.91, 6.8],
  ],
} satisfies PlacePlan
