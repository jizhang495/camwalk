import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Stone Street: 1 to 8 on the south side and 15B to 20 on the north side, plain brick rows
// of about 1880 on the pavement, and Ivy Villa of the 1890s in the yard behind 19.
// Facing the south side, left is east. Facing the north side, left is west. The old
// Malt & Hops and Bee Hive at the Ainsworth Street corner are models of their own.
//
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019:
// eaves, ridges, chimneys and the rooms behind the houses. No photograph was found. So
// the brick, paint, doors and windows follow the plainest rows of Ainsworth Street and
// are estimates. The kerbs are in ../places/plans/narrowPetersfield.ts.
const white = 'render:#eeece4'
const brown = 'gault:#a08f6d',
  sooty = 'gault:#7d6d52',
  clean = 'gault:#b7a783'

/** Rooms behind the left and right half: depth of the high part, then how far the low one reaches. */
const back = (left: [two: number, to: number], right: [two: number, to: number]): HomeOptions['outrigger'] => {
  const part = (side: 'left' | 'right', [two, to]: [number, number]) =>
    to ? [{ side, two, one: Math.max(0, to - two) }] : []
  return [...part('left', left), ...part('right', right)]
}
const boards = (deep: number): HomeOptions['yard'] => ({ deep, kind: 'fence', high: 1.7, gate: 'none' })
const row = {
  type: 'plainRow',
  wall: brown,
  sides: brown,
  gutter: '#26282a',
  panes: [2, 1],
  sill: '#ddd8ca',
  stackRows: 1,
  pots: 5,
  door: 0.7,
  lower: [[0.68, 0.98, 1]],
  upperWindows: [[0.64, 0.95, 1]],
  garden: 'paved',
} satisfies Partial<HomeRow>

export default {
  tarmac: true,
  posts: [
    [0, -1, 24.5, 'lamp'],
    [1, -1, 8.6, 'pole'],
    [1, -1, 19.5, 'lamp'],
  ],
  parking: [
    [0, 11.5, -1.95, 2],
    [0, 18, -1.95, 0],
    [0, 31.6, -1.95, 5],
    [1, 5.4, -1.95, 1],
    [1, 14.2, -1.95, 3],
  ],
  homes: [
    // 8 to 1. Chimneys stand on five of the seven party walls.
    {
      ...row,
      edge: 1,
      eaves: 5.3,
      ridge: 7,
      depth: 7.3,
      roof: ['half', 'gable'],
      footway: 2.9,
      yard: boards(9),
      homes: [
        [
          'w45101726',
          'RLRLRLRL',
          {
            outrigger: back([0, 3], [0, 3]),
            each: {
              0: { paint: '#28443a', stack: 'right', outrigger: false },
              1: { paint: '#7a2f27', stack: 'right', coat: 'painted:#e9e5d8', outrigger: back([0, 0], [0, 3]) },
              2: { paint: '#e4e2da', stack: 'none' },
              3: { paint: '#33506b', stack: 'right', wall: sooty },
              4: { paint: '#1d1f22', stack: 'right', wall: clean },
              5: { paint: '#5d6f5c', stack: 'right', coat: 'painted:#dcd5c2' },
              6: { paint: '#8d3b2c', stack: 'none', glazing: 'plain' },
              7: { paint: '#23304f', stack: 'none', wall: sooty },
            },
          },
        ],
      ],
    },
    // 20 and 19, west of the yard entrance.
    {
      ...row,
      edge: 3,
      eaves: 5.5,
      ridge: 7.4,
      depth: 6.4,
      heads: [2.35, 4.95],
      homes: [
        [
          'w37797933',
          'L',
          { paint: '#23304f', walls: { left: {} }, stack: 'right', outrigger: back([0, 0], [2, 5]) },
        ],
        [
          'w37798162',
          'R',
          {
            paint: '#6d2b2b',
            wall: clean,
            walls: { right: {} },
            stack: 'none',
            outrigger: back([2, 4], [0, 3]),
          },
        ],
      ],
    },
    // 18A and 18, with two floors of rooms behind both.
    {
      ...row,
      edge: 3,
      eaves: 5.4,
      ridge: 7.2,
      depth: 6.2,
      heads: [2.35, 4.88],
      yard: boards(8),
      homes: [
        [
          'w37798164',
          'L',
          {
            coat: 'painted:#e6dfcb',
            paint: '#3e5b4d',
            walls: { left: {} },
            stack: 'none',
            // Given in metres, because the way into the yard passes close by
            outrigger: false,
            add: [{ at: [0.1, 4.12, 6.2, 9.8], wing: { eaves: 5.1, ridge: 6.3, roof: 'lean' } }],
          },
        ],
        [
          'w37798165',
          'R',
          { paint: '#d9d8d0', stack: 'none', outrigger: { two: 3.6, one: 2, side: 'both', eaves: 5.1 } },
        ],
      ],
    },
    // 17 stands higher than the rest.
    {
      ...row,
      edge: 3,
      eaves: 5.8,
      ridge: 8.4,
      depth: 6.2,
      heads: [2.42, 5.2],
      tall: [1.65, 1.5],
      yard: boards(8),
      homes: [
        [
          'w37798166',
          'L',
          {
            paint: '#1d1f22',
            wall: sooty,
            stack: 'right',
            stackRows: 2,
            pots: 8,
            outrigger: back([0, 0], [0, 1.4]),
          },
        ],
      ],
    },
    // 16 and 15B, the later of the two.
    {
      ...row,
      edge: 3,
      eaves: 5.85,
      ridge: 7.8,
      depth: 6,
      heads: [2.42, 5.2],
      tall: [1.65, 1.5],
      yard: boards(8),
      homes: [
        ['w37798167', 'R', { paint: '#37607a', stack: 'none', outrigger: false }],
        [
          'w37798168',
          'L',
          {
            paint: '#e2dfd3',
            doorStyle: 'half',
            wall: clean,
            glazing: 'plain',
            walls: { right: {} },
            stack: 'none',
            outrigger: { side: 'right', two: 5, one: 3, wide: 2.1 },
          },
        ],
      ],
    },
    // Ivy Villa stands alone in the yard.
    {
      ...row,
      type: 'lintelRow',
      road: 'w37798163',
      footway: 2,
      edge: 3,
      eaves: 6,
      ridge: 8.3,
      depth: 6.4,
      roof: ['gable', 'hip'],
      lintel: white,
      heads: [2.5, 5.35],
      tall: [1.7, 1.6],
      garden: 'wall',
      outrigger: false,
      homes: [
        [
          'w37798170',
          'C',
          {
            paint: '#28443a',
            door: 5.95,
            stack: 'left',
            stackRows: 2,
            pots: 8,
            lower: [
              [0.2, 1.05, 1],
              [0.8, 1.05, 1],
            ],
            upperWindows: [
              [0.2, 0.98, 1],
              [0.5, 0.98, 1],
              [0.8, 0.98, 1],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
