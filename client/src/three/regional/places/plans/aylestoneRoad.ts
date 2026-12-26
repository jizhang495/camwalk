import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { feet, slantedGardens, until, type Slanted } from '../../slantedGardens'
import { bushesOf } from '../../terraceYards'
import { guards, merge, offset, parked, type Yard } from '../../yardPlan'

// The east end of Aylestone Road: the ground before The Studio and the garages, as in
// https://www.geograph.org.uk/photo/6025514 (13 December 2015), and the back gardens
// of 1 to 13 across the road.
//
// The birches, the evergreen, the big trees behind 13 and the foot of the gardens are
// measured on the Environment Agency 1 m height survey of 11 December 2019.
// Estimates: fences, sheds, paths and shrubs of the gardens, and which car stands there.

/** Mapped line of the road between De Freville Avenue and Belvoir Road. */
export const axis: Vec2[] = [
  [953.5, -967.5],
  [1058.6, -955.7],
]
/** Metres from the corner of De Freville Avenue, then to the south of the line. */
const at = (s: number, r: number) => offset(axis, s, r)
export const kerb = 2.95
/** Yellow lines along the south side. */
export const lines: Vec2 = [47, 95]
/** Worn earth where cars stand in front of the garages, with grass around it. */
export const earth: Vec2[][] = [
  [at(57.2, 5.5), at(68.4, 5.5), at(67.6, 9.6), at(58.4, 9.8)],
  [at(70.6, 5.5), at(75.4, 5.5), at(75, 11), at(71.2, 11)],
]
export const tufts: [s: number, r: number][] = [
  [55.4, 6],
  [59.8, 9.9],
  [63.2, 10],
  [66, 9.9],
  [68.6, 6.2],
  [68.8, 8.6],
  [69.2, 10.4],
  [75.4, 6.2],
]

const row: Slanted['lines'] = until(
  [
    [1018.8, -967.9],
    [1024.1, -967.4],
    [1029.2, -966.7],
    [1033.9, -966.1],
    [1038.7, -965.5],
  ],
  [0.135, -0.99],
  [
    [1017, -986.8],
    [1045, -985.2],
  ]
)
const short: Slanted['lines'] = until(
  [
    [1038.7, -965.5],
    [1043.7, -964.8],
    [1051.8, -963.7],
  ],
  [0.135, -0.99],
  [
    [1035, -982.4],
    [1060, -981],
  ]
)
const green = '#3f6b4c',
  blue = '#2f4a78',
  dark = '#33363a'
const rest: Yard = {
  edges: [
    { kind: 'board', line: feet(row), height: 1.75, tint: '#7d6c56' },
    { kind: 'board', line: feet(short), height: 1.7, tint: '#8a7558' },
    // Garden of 13.
    {
      kind: 'board',
      line: [
        [1000.9, -974.4],
        [999.6, -986.6],
        [1021.3, -986.7],
      ],
      height: 1.75,
      tint: '#86755d',
    },
  ],
  sheds: [
    {
      at: [1003, -983.6],
      yaw: Math.PI / 2,
      size: [2.6, 2, 1.9, 2.3],
      walls: 'matte:#746049',
      roof: 'matte:#55585a',
    },
  ],
  shrubs: [
    [1006.4, -985.2, 1.2, '#5d7f45'],
    [1009.2, -985.3, 1, '#7f9061'],
    [1013.6, -985.4, 1.3, '#4f7038'],
    [1017.8, -985.4, 1, '#b5788c'],
    // Bushes at the end of the garages.
    [...at(77.4, 7.2), 1.7, '#5f7f3d'],
    [...at(76.9, 9.3), 1.5, '#4f7038'],
  ],
  cars: [parked(at(73, 8.2), at(72.6, 14), 6), parked(at(62.2, 8.1), at(67, 8.9), 3, 0.96)],
  bins: [
    [...at(55.3, 9.6), Math.PI - 0.11, dark],
    [...at(56, 9.7), Math.PI - 0.05, dark],
    [...at(56.7, 9.65), Math.PI - 0.16, blue],
    [...at(57.4, 9.7), Math.PI - 0.1, blue],
    [...at(58.2, 9.6), Math.PI - 0.02, green],
  ],
}
export const yard = merge(
  slantedGardens({ lines: row, rears: [10.8, 10.8, 10.8, 10.8], seed: 5, deep: 2, thin: 2 }),
  slantedGardens({ lines: short, rears: [10.8, 10.8], seed: 8, skip: [0], deep: 2, thin: 2 }),
  rest
)
const { walls, solids } = guards(yard)

export default {
  bounds: [998, -988, 1056, -947],
  trees: [
    [1013.4, -936.2, 11.2, 5.4, 'Betula'],
    [1007.7, -938.3, 8.8, 4, 'Betula'],
    [996.2, -957, 8.7, 6.4, 'Quercus'],
    [1010.2, -1007, 21.7, 13],
    [1009.6, -994.6, 9.6, 8.6],
    [1002.2, -1023.6, 16.1, 10.5],
  ],
  walls,
  solids: [...solids, ...bushesOf(rest.shrubs ?? [])],
} satisfies PlacePlan
