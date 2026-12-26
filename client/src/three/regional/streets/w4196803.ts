import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cyprus Road, from the yards behind Mill Road to Marmora Road, both sides.
//
// Measured: outlines, eaves, ridges, steps in the roofs, stacks, the rooms behind and
// the long shed behind No. 26 come from the Environment Agency 1 m height survey flown
// on 11 December 2019. A council report of 2004 gives 9 m from front to front.
//
// No photograph of this street was found, so every front is an estimate. They follow
// the old terraces on both sides of it, built in the same years, as seen in
// https://www.geograph.org.uk/photo/4283976 (Suez Road, December 2014) and
// https://www.geograph.org.uk/photo/6227970 (Malta Road, August 2019): grey-brown
// brick, white heads and some red ones, single sashes, about one front in three painted.
// Which house is painted, the doors and their sides, cars, lamps and poles are not known.
// Doors stand in pairs opposite the stacks and in line with the pairs of rear rooms.
// How the houses from No. 28 to 44 are divided is not settled either.

const brown = 'gault:#a4966f'
const dark = 'gault:#8f8264'
const clean = 'gault:#b5a47c'
const red = 'brick:#a5694f'
const cream = 'painted:#e6dfc8'
const white = 'painted:#e9e7df'

/** Broader houses with two sashes upstairs. */
const wide: HomeChange = {
  panes: [1, 1],
  lower: [[0.66, 1.05, 1]],
  upperWindows: [
    [0.25, 0.76, 1],
    [0.7, 0.86, 1],
  ],
}
/** Red cambered heads in place of the white beams. */
const cambered: HomeChange = { lintel: red, arch: 'segment' }
type Yard = Exclude<NonNullable<HomeOptions['yard']>, false>
// Boards on both sides as far as the paths behind the gardens.
const east: Yard = { deep: 16.4, kind: 'fence', gate: 'left' }
const west: Yard = { deep: 17, kind: 'fence', gate: 'right' }
/** With a store at its end, where the survey has one. */
const shed = (yard: Yard): Yard => ({ ...yard, shed: true })
const sideless: HomeOptions['walls'] = { left: {}, right: {} }

export default {
  tarmac: true,
  posts: [
    [0, 1, 38.5, 'lamp'],
    [0, -1, 56, 'pole'],
    [0, 1, 76, 'lamp'],
    [0, -1, 107.4, 'pole'],
    [0, 1, 114.6, 'lamp'],
    [0, -1, 133.2, 'pole'],
  ],
  // The survey has cars along both kerbs. These stand between the pairs of front doors and
  // none opposite another, so that routes find a way between them.
  parking: [
    [0, 47.9, -1.9, 3],
    [0, 58.9, -1.88, 5],
    [0, 69.6, -1.77, 1],
    [0, 75.1, 1.9, 0],
    [0, 79.9, -1.68, 6],
    [0, 90, 1.9, 2],
    [0, 100.3, -1.88, 4],
    [0, 106.7, 1.88, 6],
    [0, 114.2, 1.9, 1],
    [0, 122.2, -1.9, 2],
    [0, 132.9, -1.88, 5],
  ],
  homes: [
    // East side, odd numbers. 1 and 3.
    {
      ...wide,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.8,
      ridge: 7.9,
      depth: 7.3,
      wall: brown,
      walls: sideless,
      yard: east,
      homes: [
        // Two floors run 8 m back behind the first house. The building at the end of its garden,
        // where two paths meet, is as high.
        [
          'w132705115',
          'R',
          {
            add: [
              { at: [1.6, 5.2, 7.3, 15.6], wing: [4.9, 5.9, 'gable'] },
              { at: [0.9, 5, 19.6, 24.2], wing: { eaves: 4.5, ridge: 5.7, roof: 'gable', wall: brown } },
            ],
          },
        ],
        [
          'w430040800',
          'L',
          { coat: cream, paint: '#33453f', outrigger: { two: 3.4, one: 4 }, yard: shed(east) },
        ],
      ],
    },
    // 5 and 7. The room behind is nearly as wide as the pair.
    {
      ...wide,
      type: 'lintelRow',
      edge: 2,
      eaves: 6,
      ridge: 7.9,
      depth: 6.9,
      wall: clean,
      walls: sideless,
      yard: east,
      outrigger: { two: 3.4, one: 1.6, wide: 3.4, eaves: 4.9, ridge: 6 },
      homes: [
        ['w132705106', 'R', { paint: '#26384d' }],
        ['w430040982', 'L', { paint: '#e6e4dc', yard: shed(east) }],
      ],
    },
    // 9 to 17 in one outline. The roof steps up at 15.
    {
      ...wide,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.8,
      ridge: 7.6,
      depth: 7.9,
      wall: brown,
      yard: east,
      homes: [
        [
          'w132705113',
          'RLRLR',
          {
            each: {
              0: { outrigger: { two: 3, one: 2 }, walls: { left: {} } },
              1: { outrigger: { two: 3, one: 2 }, paint: '#7a2f2b' },
              2: { outrigger: { two: 3.2 }, coat: white, paint: '#3e5266' },
              3: { eaves: 5.9, ridge: 8, outrigger: { two: 3.2 }, paint: '#26282a' },
              4: { eaves: 5.9, ridge: 8, outrigger: { two: 3 }, wall: dark, walls: { right: {} } },
            },
          },
        ],
      ],
    },
    // 19 fills the gap and stands 1.3 m further back.
    {
      type: 'plainRow',
      edge: 2,
      eaves: 5.7,
      ridge: 7.9,
      depth: 8,
      wall: clean,
      heads: [2.42, 4.95],
      tall: [1.6, 1.45],
      yard: east,
      stack: 'none',
      homes: [['w132705109', 'R', { paint: '#33453f', outrigger: { two: 2.3, one: 2 }, yard: shed(east) }]],
    },
    // 21 to 25. On the map they stand so far forward that no pavement is left. They are drawn
    // 0.35 m further back, in line with 9 to 17.
    {
      ...wide,
      type: 'lintelRow',
      edge: 2,
      setBack: 0.35,
      eaves: 5.7,
      ridge: 7.5,
      depth: 7.6,
      wall: brown,
      yard: east,
      homes: [
        [
          'w132705107',
          'RLR',
          {
            each: {
              0: { outrigger: { two: 2.5 }, stack: 'none', paint: '#5b3a2c', yard: shed(east) },
              1: { outrigger: { two: 2.5 }, coat: cream, paint: '#26384d' },
              2: { outrigger: { two: 2, one: 2.5 }, ...cambered },
            },
          },
        ],
      ],
    },
    // 27 to 31, taller and with red courses.
    {
      ...wide,
      type: 'bandedRow',
      edge: 2,
      eaves: 6.1,
      ridge: 8.2,
      depth: 8,
      wall: clean,
      heads: [2.5, 5.2],
      yard: east,
      homes: [
        [
          'w132705116',
          'RLL',
          {
            each: {
              0: { outrigger: { two: 3, one: 2.4 }, stack: 'none', paint: '#e6e4dc' },
              1: { outrigger: { two: 3, one: 2.4 }, paint: '#7a2f2b' },
              2: { outrigger: { two: 2.5, one: 2.5 }, stack: 'door', walls: { right: {} }, yard: shed(east) },
            },
          },
        ],
      ],
    },
    // 33 and 35, then 37 and 39. The last one has a free wall over the yard beside it.
    {
      ...wide,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.9,
      ridge: 7.6,
      depth: 7.8,
      wall: brown,
      ...cambered,
      walls: sideless,
      yard: east,
      outrigger: { two: 3.6, one: 1.5, wide: 3 },
      homes: [
        ['w132705105', 'R', { paint: '#26282a' }],
        ['w430040824', 'L', { coat: white, paint: '#7a2f2b' }],
      ],
    },
    {
      ...wide,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.9,
      ridge: 7.6,
      depth: 8.2,
      wall: dark,
      walls: sideless,
      yard: east,
      outrigger: { two: 3.2, one: 1.5, wide: 2.8 },
      homes: [
        ['w132705112', 'R', { paint: '#3e5266', yard: shed(east) }],
        ['w430040844', 'L', { paint: '#e6e4dc', yard: shed(east) }],
      ],
    },

    // West side, even numbers. 26 to 8, ten houses of 3.75 m with one window on each floor.
    // The roof steps down between 20 and 18.
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5.9,
      ridge: 7.7,
      depth: 7.7,
      wall: brown,
      lintel: 'render:#dfd9c8',
      arch: 'flat',
      sill: '#dfd9c8',
      heads: [2.42, 4.95],
      tall: [1.6, 1.45],
      panes: [1, 1],
      lower: [[0.63, 0.92, 1]],
      upperWindows: [[0.6, 0.9, 1]],
      yard: west,
      homes: [
        [
          'w132704381',
          'RLRLRLRLRL',
          {
            each: {
              0: {
                walls: { left: {} },
                stack: 'none',
                outrigger: false,
                add: [
                  { at: [1, 3.75, 7.7, 11.1], wing: [5.4, 6.7, 'shed'] },
                  // A long low shed runs down the garden from here.
                  {
                    at: [0.7, 3.3, 13.4, 21.6],
                    wing: {
                      eaves: 2.2,
                      wall: 'gault:#a4966f',
                      cover: 'felt:#5f5a55',
                      walls: { left: {}, rear: {} },
                    },
                  },
                ],
              },
              1: { coat: cream, paint: '#33453f', outrigger: { two: 3.3, wide: 2.6, eaves: 5.4, ridge: 6.7 } },
              2: { stack: 'far', outrigger: { two: 3.2, wide: 1.6, eaves: 5.2, ridge: 6.3 } },
              3: {
                stack: 'none',
                paint: '#7a2f2b',
                outrigger: { two: 3.2, wide: 1.6, eaves: 5.2, ridge: 6.3 },
              },
              4: {
                eaves: 5.6,
                ridge: 7.3,
                stack: 'none',
                paint: '#e6e4dc',
                outrigger: { two: 3, eaves: 4.4, ridge: 5.4 },
                yard: shed(west),
              },
              5: {
                eaves: 5.6,
                ridge: 7.3,
                coat: white,
                paint: '#26384d',
                outrigger: { two: 3, one: 1.6, eaves: 4.4, ridge: 5.4 },
              },
              6: {
                eaves: 5.6,
                ridge: 7.3,
                wall: dark,
                outrigger: { two: 3, eaves: 4.2, ridge: 5.1 },
                yard: shed(west),
              },
              7: {
                eaves: 5.6,
                ridge: 7.3,
                paint: '#5b3a2c',
                outrigger: { two: 3, one: 1.8, eaves: 4.2, ridge: 5.1 },
              },
              8: {
                eaves: 5.6,
                ridge: 7.3,
                coat: cream,
                outrigger: { two: 3, wide: 2.6, eaves: 4.6, ridge: 5.7 },
              },
              9: {
                eaves: 5.6,
                ridge: 7.3,
                stack: 'none',
                paint: '#26282a',
                walls: { right: {} },
                outrigger: { two: 3, wide: 2.6, eaves: 4.6, ridge: 5.7 },
                yard: shed(west),
              },
            },
          },
        ],
      ],
    },
    // 38 with a broad gable behind it, built as a pair, then an open gap and 36 to 28.
    {
      type: 'plainRow',
      edge: 0,
      eaves: 5.7,
      ridge: 7.7,
      depth: 7.7,
      wall: clean,
      heads: [2.42, 4.95],
      tall: [1.6, 1.45],
      panes: [1, 1],
      lower: [[0.63, 0.92, 1]],
      upperWindows: [[0.6, 0.9, 1]],
      yard: west,
      homes: [
        [
          'w132704384',
          'RLRLRLRL',
          {
            at: [4.15, 8.3, 12.7, 16.4, 20.1, 23.9, 27.6],
            each: {
              0: {
                eaves: 6,
                wall: brown,
                stack: 'none',
                lintel: 'render:#dfd9c8',
                arch: 'flat',
                walls: { left: {} },
                outrigger: false,
                add: [{ at: [0.9, 4.15, 7.7, 11.3], wing: [5.9, 7.6, 'gable'], under: [0.9, 6.9] }],
              },
              1: {
                eaves: 6,
                wall: brown,
                lintel: 'render:#dfd9c8',
                arch: 'flat',
                paint: '#e6e4dc',
                walls: { right: {} },
                outrigger: false,
                add: [{ at: [0, 2.75, 7.7, 11.3], wing: [5.9, 7.6, 'gable'], under: [-3.25, 2.75] }],
              },
              // The survey shows open ground beside this house, 0.8 m wide.
              2: {
                main: [0.85, 4.4],
                side: false,
                walls: { left: {} },
                stack: 'none',
                paint: '#26384d',
                outrigger: { two: 2, one: 3.4, wide: 2.4, eaves: 4.3, ridge: 5.2 },
              },
              3: {
                coat: white,
                paint: '#33453f',
                outrigger: { two: 2, one: 1.4, wide: 2.2, eaves: 4.3, ridge: 5.2 },
              },
              4: {
                stack: 'far',
                paint: '#7a2f2b',
                outrigger: [
                  { side: 'left', one: 3.3, wide: 2, lowRoof: 'flat' },
                  { side: 'right', two: 3.5, wide: 1.6, eaves: 5, ridge: 6.1 },
                ],
              },
              5: { wall: brown, outrigger: { two: 3.5, wide: 1.6, eaves: 5, ridge: 6.1 } },
              6: { coat: cream, paint: '#5b3a2c', outrigger: { two: 3.8, wide: 2.5, eaves: 5.2, ridge: 6.7 } },
              7: {
                stack: 'none',
                paint: '#e6e4dc',
                walls: { right: {} },
                outrigger: { two: 3.8, wide: 2.3, eaves: 5.2, ridge: 6.7 },
              },
            },
          },
        ],
      ],
    },
    // 40 to 44, a low terrace of the late twentieth century behind its parking spaces.
    {
      type: 'lowSemi',
      edge: 0,
      eaves: 5.6,
      ridge: 7.4,
      depth: 10.1,
      ridges: 'along',
      thrift: true,
      wall: 'gault:#c0aa7d',
      garden: 'open',
      drive: 'full',
      paving: 'block',
      yard: { deep: 12, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w132704386',
          'RLR',
          {
            each: {
              0: { add: [{ at: [1.2, 5.6, 10.1, 12.4], wing: [2.4, 2.9, 'lean'] }], walls: { left: {} } },
              1: { paint: '#26384d', add: [{ at: [1.4, 4.4, 10.1, 13], wing: [4.7, 5.6, 'gable'] }] },
              2: { add: [{ at: [0.2, 4.6, 10.1, 12.4], wing: [2.4, 2.9, 'lean'] }], walls: { right: {} } },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
