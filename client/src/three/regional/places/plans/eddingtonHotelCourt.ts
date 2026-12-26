import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Frosts describe raised beds on the south and round tubs on the east.
// Sizes and positions are estimates between the paths and the structural
// grid. Keep the diagonal from the avenue to Ryle Yard clear.
// https://www.frostslandscapes.co.uk/case-studies/saco-hyatt-centric-hotel-cambridge
export const beds: Vec2[] = [
  [-2065.75, -1659.1],
  [-2060.2, -1661.7],
  [-2051.5, -1661.9],
  [-2047.8, -1658.4],
]
export const tubs: Vec2[] = [
  [-2032.8, -1719.1],
  [-2037.5, -1725.6],
  [-2032.7, -1730.5],
]

type Solid = NonNullable<PlacePlan['solids']>[number]
function planter([x, z]: Vec2, name: string, a: number, b: number): Solid {
  return [
    name,
    [
      [x - a, z - b],
      [x - a, z + b],
      [x + a, z + b],
      [x + a, z - b],
    ],
    0.56,
  ]
}

export default {
  bounds: [-2085, -1739, -2015, -1653],
  // The two closed ways are outlines of paving under the hotel.
  ways: ['w1064072685', 'w1064072686'],
  solids: [
    ...beds.map((p, i) => planter(p, 'bed-' + i, 1.08, 0.85)),
    ...tubs.flatMap((p, i) => [planter(p, 'tub-x-' + i, 0.83, 0.4), planter(p, 'tub-z-' + i, 0.4, 0.83)]),
  ],
} satisfies PlacePlan
