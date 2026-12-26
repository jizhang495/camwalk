import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Same axes as the ranges and the entrance canopy of w169855821.
// U runs along Coronation Street and V towards the rear playground.
export const at = (u: number, v: number): Vec2 => [
  640.005 + 0.966667 * u + 0.256037 * v,
  833.958 - 0.256037 * u + 0.966667 * v,
]

// OSM w4040900, 18 May 2026. Keep the fence on the school side of
// the passage w4040797 and the return of Russell Court w4040796.
// Follow the pitch w524334207 around the art block to the east.
// https://www.openstreetmap.org/way/4040900
const west = at(-28.33, 58.1),
  east = at(38.24, -26.61)
const walls: NonNullable<PlacePlan['walls']> = [
  [
    'passage',
    [
      at(6.25, -13.81),
      at(6.25, -21.3),
      at(7.76, -23.15),
      // Set the corner in where the end wall of w151072494 narrows the passage.
      at(-23.9, -23.45),
      at(-24.4, -15.4),
      at(-26.55, -0.74),
      at(-27.32, 23.9),
      at(-27.1, 31),
      at(-27.75, 46.9),
      west,
    ],
    0.1,
    1.72,
  ],
  ['entrance', [at(13.4, -13.81), at(13.4, -21.21), at(11.55, -23.1), at(16.98, -23.03), east], 0.1, 1.72],
  [
    'boards',
    [
      east,
      at(41.41, -3.72),
      at(52.26, -5.55),
      at(54.2, 22.9),
      at(26.48, 24.58),
      at(25.4, 36.4),
      at(22.9, 61.8),
      west,
    ],
    0.1,
    1.78,
  ],
]

// The two steel supports are drawn by the school block.
const solids: NonNullable<PlacePlan['solids']> = [7.2, 10.4].map((u, i) => [
  'canopy-' + i,
  [at(u - 0.045, -14.995), at(u + 0.045, -14.995), at(u + 0.045, -14.905), at(u - 0.045, -14.905)],
  2.45,
])

export default {
  bounds: [609, 798, 699, 898],
  walls,
  solids,
} satisfies PlacePlan
