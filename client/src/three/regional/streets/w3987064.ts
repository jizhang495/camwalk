import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Stone Terrace: 1 to 6 of about 1880, and 7 and 8, built between 1891 and 1901. All stand
// on the north side behind small front gardens. Left is west.
//
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019:
// eaves, ridges, chimneys and the rooms behind the houses. No photograph was found. So
// brick, paint, doors, windows and garden walls are estimates. The kerbs are in
// ../places/plans/narrowPetersfield.ts.
const white = 'render:#eeece4'
const brown = 'gault:#a59572',
  sooty = 'gault:#82725a'

/** Rooms behind the left and right half: depth of the high part, then how far the low one reaches. */
const back = (left: [two: number, to: number], right: [two: number, to: number]): HomeOptions['outrigger'] => {
  const part = (side: 'left' | 'right', [two, to]: [number, number]) =>
    to ? [{ side, two, one: Math.max(0, to - two) }] : []
  return [...part('left', left), ...part('right', right)]
}
const boards = (deep: number): HomeOptions['yard'] => ({ deep, kind: 'fence', high: 1.7, gate: 'none' })
const row = {
  type: 'lintelRow',
  wall: brown,
  sides: brown,
  lintel: white,
  gutter: '#26282a',
  panes: [2, 1],
  sill: '#e6e2d6',
  stackRows: 1,
  pots: 5,
  garden: 'wall',
  divider: 'wall',
  gardenWall: 'gault:#a08d68',
} satisfies Partial<HomeRow>

export default {
  tarmac: true,
  posts: [
    [0, -1, 12.6, 'pole'],
    [0, -1, 26.5, 'lamp'],
  ],
  parking: [
    [0, 8.5, -1.95, 4],
    [0, 16.4, -1.95, 6],
    [0, 30.6, -1.95, 2],
  ],
  homes: [
    {
      ...row,
      edge: 3,
      eaves: 5.6,
      ridge: 7.2,
      depth: 6.2,
      door: 0.7,
      heads: [2.4, 5.05],
      tall: [1.6, 1.45],
      lower: [[0.68, 0.98, 1]],
      upperWindows: [[0.62, 0.98, 1]],
      yard: boards(21),
      homes: [
        [
          'w37798354',
          'RLRLRL',
          {
            each: {
              0: { paint: '#23304f', stack: 'none', garden: 'hedge', outrigger: back([0, 0], [0, 2.4]) },
              1: { paint: '#8a2f2b', stack: 'right', outrigger: back([3.4, 4.6], [3.4, 6]) },
              2: {
                paint: '#e4e2da',
                stack: 'none',
                coat: 'painted:#ece8dc',
                outrigger: back([0, 2.4], [0, 0]),
              },
              3: { paint: '#28443a', stack: 'right', garden: 'privet', outrigger: back([2.6, 4], [2.6, 4]) },
              4: { paint: '#5c6f7d', stack: 'none', wall: sooty, outrigger: back([0, 0], [2.8, 2.8]) },
              5: { paint: '#1d1f22', stack: 'right', loft: ['box'], outrigger: back([2.8, 4.8], [2.8, 4.8]) },
            },
          },
        ],
      ],
    },
    // 7 and 8 share one wing in the middle.
    {
      ...row,
      type: 'lintelRow',
      edge: 7,
      eaves: 5.8,
      ridge: 7.2,
      depth: 6.9,
      door: 0.75,
      heads: [2.45, 5.25],
      tall: [1.7, 1.55],
      rear: [4.8, 5.9, 'shed'],
      outrigger: false,
      yard: boards(16),
      homes: [
        [
          'w134440049',
          'RL',
          {
            each: {
              0: { paint: '#5d2430', stack: 'left' },
              1: { paint: '#33506b', stack: 'right', garden: 'hedge' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
