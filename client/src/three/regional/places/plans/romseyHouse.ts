import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, type Yard } from '../../yardPlan'
import { thick } from './millcroftCourt'

// The garden of Romsey House, 274 Mill Road, between the Salisbury Club and Coleridge Road, and
// the hedge beside the Labour Club across that road.
//
// Seen:
// - boards and a wall under ivy beside the club:
//   https://www.geograph.org.uk/photo/6927574 (3 October 2020)
// - close boards at the back of the pavement of Coleridge Road under a tall hedge, and the hedge
//   on the other side: https://www.geograph.org.uk/photo/8175992 (21 October 2025)
// The conservation text for Mill Road names granite setts at the gate, a boundary fence, trees
// and a hedge. Measured on the Environment Agency 1 m height survey of 11 December 2019: the line
// of the hedge, the gap for the gate, and the two large trees before the house.
// Estimates: heights of wall and boards, the gravel, the beds and the sizes of the trees which
// the map has and the survey hardly shows.

/** Coleridge Road from Mill Road to its bend and on to the flats. */
const road: Vec2[] = [
  [2098.3, 759.3],
  [2096.9, 798.1],
  [2094.4, 810],
]
/** Metres from Mill Road and to the right, which is the west side. */
const on = (s: number, r: number) => offset(road, s, r)

const ivy = '#55703a',
  laurel = '#4f6b38',
  timber = '#7c6d59'

export const yard: Yard = {
  paving: [
    // Granite setts from the pavement through the gate.
    {
      ring: [
        [2068.5, 761.9],
        [2072.8, 762],
        [2072.8, 767.6],
        [2068.5, 767.6],
      ],
      finish: 'setts:#aaa69c',
    },
    // Gravel along the drive and before the east side of the house.
    {
      ring: [
        [2068.8, 767.6],
        [2072.5, 767.6],
        [2072.6, 783],
        [2074.6, 787],
        [2073, 799.6],
        [2065.2, 798.6],
        [2067.3, 785.2],
        [2068.2, 783],
      ],
      finish: 'aggregate:#cdb892',
    },
    // Before the low part of the house.
    {
      ring: [
        [2047.4, 781.6],
        [2067.3, 784.6],
        [2067.3, 785.4],
        [2047, 782.4],
      ],
      finish: 'flags:#b9b1a1',
    },
  ],
  edges: [
    {
      kind: 'board',
      line: [
        [2047.5, 766.8],
        [2050.2, 766.7],
      ],
      height: 1.95,
      tint: '#4c3b31',
    },
    {
      kind: 'wall',
      line: [
        [2050.3, 766.6],
        [2068.1, 765.7],
      ],
      height: 1.35,
      tint: 'gault:#9c8b64',
      coping: 'gault:#8b7a56',
    },
    {
      kind: 'leaves',
      line: [
        [2068, 766.8],
        [2050.4, 767.7],
      ],
      height: 3.1,
      tint: ivy,
      depth: 1.5,
    },
    {
      kind: 'leaves',
      line: [
        [2091.2, 777.4],
        [2087.3, 772.6],
        [2082.4, 768.6],
        [2073.6, 766.9],
      ],
      height: 2.3,
      tint: laurel,
      depth: 1.2,
    },
    {
      kind: 'board',
      line: [
        [2073.2, 765.9],
        [2082.9, 767.5],
        [2088.2, 771.8],
        [2092.4, 777],
        on(24, 4.75),
        on(38.4, 4.75),
        on(50.4, 4.75),
      ],
      height: 1.45,
      tint: timber,
    },
    {
      kind: 'leaves',
      line: [on(50, 5.8), on(38.4, 5.85), on(19.4, 5.9)],
      height: 2.9,
      tint: laurel,
      depth: 1.5,
    },
    // The hedge which hides the west side of the Labour Club.
    { kind: 'leaves', line: [on(24, -6.2), on(38, -6.2)], height: 3.6, tint: ivy, depth: 1.4 },
  ],
  shrubs: [
    [2056.4, 769.6, 1.6, '#5d7f45'],
    [2061.2, 772.8, 1.2, '#b5788c'],
    [2053.2, 774.4, 1.3, '#7f9061'],
    [2076.2, 769.8, 1.4, '#6f8a45'],
    [2080.8, 772.6, 1.1, '#5d7f45'],
    [2077.8, 792.4, 1.2, '#4f7038'],
    [2076.6, 800.8, 1.3, '#5d7f45'],
    [2063.6, 803.4, 1.1, '#8c9a55'],
    [2087.6, 795.4, 1.2, '#6f8a45'],
    [2069, 806.4, 1.4, '#5d7f45'],
  ],
}
const plan = guards(yard)

export default {
  bounds: [2047, 761, 2105, 812],
  trees: [
    // Measured, with the trunk of the first moved off the drive.
    [2066, 779.4, 12, 7.4],
    [2076.6, 781.8, 13.7, 9],
    [2059.4, 779.4, 6.6, 4.8],
    [2057.6, 810.4, 10.7, 3.4],
    [2053.4, 812.6, 8.5, 5],
    [2072.4, 808.2, 4.8, 4.2],
    [2090, 804.4, 5.4, 4],
    // On the map, but small or bare in the survey.
    [2063.5, 770.5, 6.2, 4.4],
    [2085.2, 772.7, 5.2, 3.6],
    [2090.4, 775.9, 5.4, 3.6],
    [2085.3, 779.7, 4.8, 3.4],
    [2081.6, 790.1, 5, 3.6],
    [2082.8, 799.5, 5, 3.6],
    [2082.6, 808.9, 9.4, 5.4],
  ],
  walls: plan.walls,
  solids: [...plan.solids, ...thick(yard)],
} satisfies PlacePlan
