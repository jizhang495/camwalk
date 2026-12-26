import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Ivy Court, two rows of three houses on both sides of a paved court, of the same years as the
// estate beside it. No photograph of them was found.
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019: eaves,
// ridges and the wings behind each house.
// Estimated: brick, windows, doors, porches and fences, after the estate in w3987015.ts.
// ../places/sleafordEstate.ts draws the court.
const row = {
  type: 'leanPorch',
  eaves: 5.5,
  ridge: 8.2,
  ridgeAt: 5,
  depth: 9.3,
  wall: 'gault:#cfae72',
  lintel: 'brick:#a8573f',
  sill: '#9d5540',
  cover: 'slate:#64635f',
  hood: 'slate:#64635f',
  crest: '#4b4e51',
  trim: '#3b302b',
  gutter: '#40302c',
  frame: '#3a2b24',
  paint: '#3a2b24',
  heads: [2.32, 5],
  tall: [1.3, 1.15],
  lower: [[0.68, 1.5, 3]],
  rear: false,
  garden: 'open',
  drive: 'full',
  paving: 'block',
} satisfies Partial<HomeRow>
/** Lower wing behind a house, from its left end to its right one as seen from the court. */
const wing = (from: number, to: number): HomeRow['add'] => [
  {
    at: [from, to, 9.3, 13.9],
    wing: { eaves: 4.5, ridge: 6.1, roof: 'gable', walls: { rear: { lower: [[0.35, 1.5, 3]], door: 0.8, upper: [[0.5, 1.2, 2]] } } }, // prettier-ignore
  },
]

type Fences = NonNullable<HomeOptions['fences']>
/** Boards round a back garden: its left and right end behind the house, and how far it runs. */
const back = (wide: number, deep: number, first = false): Fences => {
  const far: Fences = [
    ['fence', [wide, 9.35], [wide, deep], 1.7],
    ['fence', [0, deep], [wide, deep], 1.7],
  ]
  return first ? [['fence', [0, 9.35], [0, deep], 1.7], ...far] : far
}

export default {
  homes: [
    {
      ...row,
      edge: 2,
      homes: [
        ['w48468233', 'L', { add: wing(0.1, 3.5), fences: back(4.7, 20.5, true) }],
        ['w48468232', 'L', { add: wing(0.1, 3.5), fences: back(4.6, 20.5) }],
        ['w48468231', 'L', { add: wing(1, 5.1), fences: back(5.2, 20.5) }],
      ],
    },
    {
      ...row,
      edge: 0,
      homes: [
        ['w48468235', 'R', { add: wing(0.7, 4.3), fences: back(5.2, 19, true) }],
        ['w48468236', 'R', { add: wing(0.1, 3.5), fences: back(4.6, 19) }],
        ['w48468237', 'R', { add: wing(1.2, 4.7), fences: back(4.8, 19) }],
      ],
    },
  ],
} satisfies StreetStudy
