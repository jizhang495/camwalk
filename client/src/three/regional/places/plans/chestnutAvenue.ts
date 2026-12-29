import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Horse Chestnut Avenue, north-east from the Ridgeway along w4195891.
// Hugh Venables, 6 May 2022, geograph.org.uk/photo/7395660. Heights from
// EA 1 m first returns above terrain. Trunks and spreads are estimates
// within the two rows, clear of the grass walk w1234933086 on the east.
export const { at } = ruler([
  [-1549.5, -1490.6],
  [-1418.6, -1714.5],
])

type Tree = NonNullable<PlacePlan['trees']>[number]
function chestnut(s: number, right: number, height: number, spread: number): Tree {
  return [...at(s, right), height, spread, 'Aesculus']
}

// Split at the gaps in the scrub. Leave the crossing of the Ridgeway
// and the narrowest strip between the two paths free of brush.
export const scrub: NonNullable<PlacePlan['walls']> = [
  ['south', [at(10.8, 3.6), at(18.2, 3.4), at(28, 3.5)], 1.1, 2.25],
  ['near', [at(42.8, 4.15), at(48.8, 4), at(52.7, 3.56)], 1.25, 4.1],
  ['bend', [at(66.4, 3.32), at(71.4, 3.56)], 1, 3.9],
  ['middle', [at(78, 3.87), at(82.5, 4.1)], 1.5, 4],
  ['north', [at(88.6, 3.75), at(94, 4.1)], 1.52, 3.9],
  ['fork', [at(97, 3.35), at(110, 3.35)], 1, 1.96],
]

export default {
  bounds: [-1547, -1592, -1490, -1497],
  walls: [...scrub, ['pale', [at(34.35, 4.75), at(39.2, 4.48)], 2.7, 3.36]],
  trees: [
    // West row, interrupted by the paths at 163 and 259 m.
    chestnut(3.4, -7.2, 10.8, 9),
    chestnut(14.2, -6.3, 11.8, 10.2),
    chestnut(25.4, -4.4, 10, 9),
    chestnut(37.4, -7.6, 14.3, 13.6),
    chestnut(49, -7.1, 13.5, 11.5),
    chestnut(81.4, -4.2, 20.5, 18.4),
    chestnut(92, -7.8, 12.9, 9.2),
    chestnut(103.3, -3.7, 18.3, 14),
    chestnut(117.2, -3.3, 18.8, 15),
    chestnut(134.1, -5.7, 18.9, 16),
    chestnut(145.4, -3.9, 18.2, 14.8),
    chestnut(157, -5.6, 16.5, 13.3),
    chestnut(175.4, -4.6, 17, 14.5),
    chestnut(184.3, -5.5, 12.5, 11.5),
    chestnut(211.2, -4.5, 15.3, 10.8),
    chestnut(226.9, -4.8, 16.8, 12.3),
    chestnut(238, -5.5, 13.6, 11.6),
    // Meadow row. The first tall crown reaches over the grass walk.
    chestnut(48.9, 4.25, 17.4, 15.7),
    chestnut(69.6, 3.63, 17.6, 15.2),
    chestnut(77.1, 3.86, 18.1, 13.8),
    chestnut(91, 3.6, 18.2, 14.2),
    chestnut(123.3, 3.64, 5.8, 5.4),
    chestnut(134.5, 3.24, 18.3, 14.4),
    chestnut(147.9, 5, 10, 8),
    chestnut(169, 6, 20.5, 17.4),
    chestnut(180.1, 3.37, 19.7, 15),
    chestnut(197.6, 4.1, 16.5, 12.8),
    chestnut(208.8, 3.67, 17.2, 13),
    chestnut(235.7, 4.93, 11.5, 10.4),
    chestnut(246, 5, 8.3, 7),
    chestnut(259.4, 4.52, 11, 9.6),
  ],
} satisfies PlacePlan
