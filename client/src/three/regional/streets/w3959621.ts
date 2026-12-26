import type { Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Seymour Street, both sides from Vinery Road to the bend, 110 and 112 at its south
// end, 4 to 12 Janes Court and 15 to 25 Wycliffe Road. The almshouses have a model
// of their own and 1A is listed with 70 and 72 Vinery Road.
//
// Measured: roofs and rear wings, from the Environment Agency 1 m height survey
// flown on 11 December 2019 (2022 composite).
// Seen:
// 8A to 26: https://www.geograph.org.uk/photo/5914280 (21 September 2018).
// 36 to 44 and 37: https://www.geograph.org.uk/photo/6979677 (October 2021).
// 44: also https://www.geograph.org.uk/photo/3835551 (February 2014).
// Janes Court: https://www.geograph.org.uk/photo/4803294 (24 January 2016).
// 23 and 24 Wycliffe Road: https://www.geograph.org.uk/photo/2774743 (17 January 2012).
// Estimated: the fronts of 1B, 13 to 35, 28, 34, 44A, 110 and 112 Seymour Street, of
// which no clear photograph was found, and 15 to 22 Wycliffe Road, which follow 23
// to 25. Doors, gardens and colours not named above are estimates too.

// Old gault of the small houses, and what was added behind them.
const oldGault = 'gault:#b3a67f'
const white = 'painted:#ecebe4'
const boxGrey = '#5c6266'

const canopy: Wing = { eaves: 2.4, ridge: 3.2, roof: 'lean', open: 2.3, cover: 'concrete:#54483f' }

export default {
  tarmac: true,
  // The pole at 37 and the lamps at 20 and 44 are seen in 2018 and 2021, the lamps
  // before Janes Court in 2014. Places along the kerb are estimates.
  posts: [
    [0, 1, 70.5, 'lamp'],
    [0, -1, 144.5, 'pole'],
    [0, 1, 150.5, 'lamp'],
    [4, 1, 20, 'lamp'],
    [10, 1, 33, 'lamp'],
  ],
  parking: [
    [0, 86.5, 1.9, 3],
    [0, 93.5, 1.9, 1],
    [0, 119, 1.9, 5],
    [0, 133.5, -1.9, 0],
    [0, 141, 1.9, 2],
    // Beside the limes and across from them, as in the photographs of 2017 and October 2024.
    [10, 78, 1.9, 4],
    [10, 84.5, 1.9, 0],
    [10, 33, -1.9, 4],
    [11, 8, 1.9, 1],
    [11, 14, 1.9, 3],
    [11, 26, -1.9, 2],
  ],
  homes: [
    // North side.
    {
      type: 'lowBungalow',
      ridges: 'across',
      eaves: 2.4,
      ridge: 4.6,
      heads: [2.12, 2.12],
      garden: 'hedge',
      homes: [
        [
          'w484549826',
          'C',
          {
            edge: 3,
            porch: 'none',
            lower: [
              [0.2, 1.4, 2],
              [0.8, 1.4, 2],
            ],
          },
        ],
      ],
    },
    // Later terrace, set back behind its parking.
    {
      type: 'infill',
      edge: 3,
      eaves: 5.8,
      ridge: 7.7,
      roof: ['half', 'gable'],
      wall: 'gault:#b89662',
      cover: 'concrete:#54483f',
      drive: 'front',
      porch: 'hood',
      lower: [[0.67, 1.7, 3]],
      upperWindows: [
        [0.24, 0.8, 1],
        [0.7, 1.6, 2],
      ],
      fences: [
        ['fence', [0, 10.1], [0, 14.5]],
        ['fence', [0, 14.5], [4.63, 14.5]],
      ],
      homes: [
        [
          'w133619949',
          'RLRL',
          {
            each: {
              1: { paint: '#2f4a3c' },
              2: { paint: '#7a2f2a' },
              3: {
                fences: [
                  ['fence', [0, 10.1], [0, 14.5]],
                  ['fence', [0, 14.5], [4.63, 14.5]],
                  ['fence', [4.63, 14.5], [4.63, 10.1]],
                ],
              },
            },
          },
        ],
      ],
    },
    // Small old houses, each with a long wing behind.
    {
      type: 'lintelRow',
      wall: oldGault,
      garden: 'wall',
      homes: [
        [
          'w133619929',
          'L',
          {
            edge: 3,
            eaves: 5.9,
            ridge: 7.8,
            depth: 5,
            stack: 'far',
            paint: '#2d3b46',
            outrigger: false,
            yard: { deep: 12, kind: 'fence' },
            rear: false,
            add: [{ at: [0, 4.5, 5, 12.8], wing: { eaves: 4.9, ridge: 6, roof: 'gable' } }],
          },
        ],
        [
          'w133619931',
          'RL',
          {
            edge: 3,
            garden: 'paved',
            eaves: 5.9,
            ridge: 7.4,
            yard: { deep: 9, kind: 'fence' },
            outrigger: { two: 3.4, one: 1.8 },
            each: { 0: { paint: '#6d2e2a' }, 1: { coat: 'painted:#e6dfcb', paint: '#37423f' } },
          },
        ],
        [
          'w133619941',
          'R',
          {
            edge: 5,
            garden: 'paved',
            eaves: 5.9,
            ridge: 7.7,
            depth: 7.5,
            paint: '#26282a',
            yard: { deep: 12, kind: 'fence' },
            outrigger: false,
            rear: { eaves: 5, ridge: 5.8, roof: 'gable' },
          },
        ],
      ],
    },
    // Broad later block under one hipped roof.
    {
      type: 'lowSemi',
      edge: 3,
      eaves: 5.6,
      ridge: 8,
      roof: 'hip',
      wall: 'gault:#ad9468',
      cover: 'concrete:#564a42',
      drive: 'front',
      porch: 'hood',
      lower: [[0.67, 1.8, 3]],
      upperWindows: [
        [0.24, 0.8, 1],
        [0.7, 1.7, 3],
      ],
      fences: [
        ['fence', [0, 10.6], [0, 17]],
        ['fence', [0, 17], [4.68, 17]],
      ],
      homes: [
        [
          'w133619932',
          'RLR',
          {
            each: {
              2: {
                fences: [
                  ['fence', [0, 10.6], [0, 17]],
                  ['fence', [0, 17], [4.68, 17]],
                  ['fence', [4.68, 17], [4.68, 10.6]],
                ],
              },
            },
          },
        ],
      ],
    },
    // 37. Gault under a large stack, and a lower rendered part leaning on its end wall.
    {
      type: 'lintelRow',
      homes: [
        [
          'w133619952',
          'L',
          {
            edge: 3,
            eaves: 5.7,
            ridge: 7.8,
            main: [0, 4.8],
            lower: [[0.37, 1.02, 1]],
            upperWindows: [
              [0.14, 0.78, 1],
              [0.39, 0.95, 1],
            ],
            wall: 'gault:#a39670',
            stack: 'right',
            pots: 4,
            stackRows: 1,
            stackLong: 1.7,
            potColour: '#c9b796',
            paint: '#34383a',
            depth: 6.6,
            outrigger: false,
            rear: false,
            side: {
              eaves: 5.05,
              ridge: 6.9,
              roof: 'lean',
              wall: 'render:#e8dfc8',
              cover: 'plain:#5f5148',
              walls: {
                front: { door: 0.22, upper: [[0.24, 0.55, 1]] },
                right: { lower: [], upper: [] },
              },
            },
            // Garden room of red brick.
            add: [
              { at: [1.6, 4.6, 6.6, 9.8], wing: { eaves: 4.6, ridge: 5.6, roof: 'gable' } },
              { at: [2.2, 4.6, 9.8, 15], wing: { eaves: 2.4, ridge: 3.1, roof: 'gable' } },
              {
                at: [8.72, 10.4, 1.6, 5.6],
                wing: {
                  eaves: 2.55,
                  wall: 'brick:#94695b',
                  trim: '#e9e7de',
                  walls: { front: { lower: [[0.5, 0.75, 1]] }, right: { lower: [[0.62, 1.7, 2]] } },
                },
              },
            ],
          },
        ],
      ],
    },
    // Pair of bungalows behind a hedge.
    {
      type: 'lowBungalow',
      edge: 3,
      eaves: 3,
      ridge: 5.6,
      wall: 'brick:#997e6c',
      cover: 'concrete:#5a4b42',
      garden: 'hedge',
      homes: [['w133619945', 'RL', { stepColour: '#8e4a38' }]],
    },
    // South side. The outline of 8 is still that of the shop which stood here
    // until 2018. The survey shows the new pair 2 m wider to the east and 4.7 m
    // shorter, so its eastern half is an added part and a board fence closes the
    // rest of the old plot. The report on 18/1552/S73 (6 November 2019) describes
    // buff brick and a bay through both floors at each end.
    // https://democracy.cambridge.gov.uk/documents/s48053/181552S73%20-%20Report.pdf
    {
      type: 'infill',
      drive: 'front',
      homes: [
        [
          'w133625076',
          'L',
          {
            edge: 3,
            eaves: 5.9,
            ridge: 8.5,
            depth: 10.7,
            wall: 'gault:#c4b592',
            trim: '#544740',
            overhang: 0.17,
            bay: { shape: 'square', storeys: 2, wide: 2, out: 0.5, top: 'flat', lights: 3 },
            upperWindows: [],
            add: [
              {
                at: [-4.5, 0, 0, 10.7],
                wing: {
                  eaves: 5.9,
                  ridge: 8.5,
                  roof: 'gable',
                  walls: {
                    front: { door: 0.8 },
                    left: { lower: [[0.3, 0.6, 1]] },
                    rear: { lower: [[0.5, 2.1, 3]], upper: [[0.5, 1.5, 2]] },
                  },
                },
              },
              {
                at: [-4.3, -2.3, -0.5, 0],
                wing: {
                  eaves: 5.55,
                  walls: { front: { lower: [[0.5, 1.7, 3]], upper: [[0.5, 1.7, 3]] }, left: {}, right: {} },
                },
              },
            ],
            // Open ground behind the new pair.
            side: false,
            rear: false,
            fences: [
              ['fence', [5.5, 10.76], [5.53, 15.42], 1.85, '#84735c'],
              ['fence', [5.53, 15.42], [-2.5, 15.42], 1.85, '#84735c'],
              ['fence', [-2.5, 15.42], [-2.5, 10.76], 1.85, '#84735c'],
            ],
          },
        ],
        // Yellow brick with red courses under an open tiled canopy.
        [
          'w133625077',
          'L',
          {
            edge: 1,
            eaves: 5.8,
            ridge: 8.1,
            wall: 'gault:#b89662',
            cover: 'concrete:#54483f',
            band: 'brick:#96594a',
            bandAt: [3.85],
            lintel: 'brick:#96594a',
            lower: [
              [0.4, 2.1, 3],
              [0.8, 1.5, 3],
            ],
            add: [{ at: [0, 8.46, -1, 0], wing: canopy }],
            upperWindows: [
              [0.17, 1.2, 2],
              [0.47, 0.7, 1],
              [0.8, 1.5, 3],
            ],
          },
        ],
        // Flats in brown brick with brown windows under the same canopy.
        [
          'w133625083',
          'RL',
          {
            edge: 1,
            eaves: 5.6,
            ridge: 8,
            wall: 'gault:#8f785d',
            cover: 'concrete:#54483f',
            frame: '#4c3a2f',
            trim: '#43362d',
            paint: '#4c3a2f',
            garden: 'wall',
            lower: [[0.62, 2.1, 3]],
            add: [{ at: [0, 6.22, -1, 0], wing: canopy }],
            upperWindows: [[0.6, 2.1, 3]],
          },
        ],
      ],
    },
    // 20. Gault under a hipped roof of plain concrete tiles, a car's length back.
    {
      type: 'lintelRow',
      homes: [
        [
          'w133625092',
          'L',
          {
            edge: 1,
            eaves: 5.9,
            ridge: 7.4,
            roof: 'hip',
            wall: 'gault:#a5946b',
            cover: 'concrete:#7a6d5e',
            crest: '#756859',
            stack: 'none',
            garden: 'open',
            drive: 'front',
            paving: 'tarmac',
            paint: '#e8e6de',
            outrigger: false,
            add: [{ at: [0, 6.1, 8, 11], wing: [2.1, 3, 'lean'] }],
          },
        ],
        // 22 to 26, on the footway, with both end walls painted white.
        [
          'w133625086',
          'RLR',
          {
            edge: 1,
            eaves: 6.4,
            ridge: 8,
            wall: 'gault:#a89a72',
            sides: white,
            yard: { deep: 9 },
            stack: 'far',
            potColour: '#a8503a',
            stackBand: 'brick:#96543f',
            each: {
              0: { outrigger: { side: 'left', two: 2, one: 3.5 }, stack: 'left', pots: 4, paint: '#2f4a57' },
              1: { outrigger: false, stack: 'none', paint: '#e6e3da' },
              2: { outrigger: { side: 'right', two: 3.5 }, stack: 'right', pots: 4, paint: '#3a2f2b' },
            },
          },
        ],
        // 28, behind a bush.
        [
          'w133625090',
          'L',
          {
            edge: 1,
            eaves: 5.7,
            ridge: 7.3,
            wall: oldGault,
            porch: 'hood',
            garden: 'hedge',
            yard: { deep: 8, kind: 'fence' },
            outrigger: false,
          },
        ],
      ],
    },
    // 34. Low hipped house whose roof runs down over the part towards 36.
    {
      type: 'cottage',
      homes: [
        [
          'w133625079',
          'C',
          {
            edge: 1,
            eaves: 5,
            ridge: 7.3,
            roof: 'hip',
            main: [3.1, 9.3],
            lower: [[0.8, 1.4, 2]],
            upperWindows: [
              [0.5, 0.8, 1],
              [0.8, 1.2, 2],
            ],
            side: {
              eaves: 2.9,
              ridge: 5,
              roof: 'lean',
              walls: { front: { lower: [[0.5, 1.2, 2]] }, left: {} },
            },
            wall: 'render:#e4ddca',
            doorStyle: 'panel',
            sideLight: false,
            garden: 'wall',
          },
        ],
      ],
    },
    // 36. Narrow, a steep gable to the street.
    {
      type: 'ownGable',
      homes: [
        [
          'w133625084',
          'R',
          {
            stepColour: '#8e4a38',
            edge: 1,
            eaves: 4.5,
            ridge: 6.4,
            wall: 'brick:#b8866b',
            cover: 'slate:#5d5f63',
            trim: '#e6e3da',
            frame: '#eceae2',
            sill: '#d8d2c4',
            gutter: '#2f3132',
            porch: 'recess',
            garden: 'paved',
            drive: 'none',
            lower: [[0.68, 1.2, 2]],
            upperWindows: [],
            gableWindows: [[0.5, 0.8, 1, 5.1, 1.7]],
            add: [{ at: [0, 6, 9.6, 11.6], wing: [2.1, 2.7, 'lean'] }],
          },
        ],
      ],
    },
    // 38 and 40, an old pair on the footway.
    {
      type: 'lintelRow',
      homes: [
        [
          'w133625081',
          'RL',
          {
            edge: 1,
            eaves: 6,
            ridge: 7.7,
            wall: 'gault:#a89c74',
            sides: 'gault:#c0b58a',
            paint: '#eceae2',
            stack: 'far',
            pots: 4,
            stackRows: 1,
            stackLong: 1.8,
            potColour: '#b9a27c',
            yard: { deep: 8 },
            outrigger: { two: 2, one: 1.5 },
          },
        ],
      ],
    },
    // 42. Boarded between its upper windows, with a garage door in the side.
    {
      type: 'infill',
      homes: [
        [
          'w133625080',
          'R',
          {
            stepColour: '#8e4a38',
            edge: 1,
            ridges: 'across',
            roof: 'gable',
            eaves: 5.3,
            ridge: 7,
            wall: 'brick:#8d6959',
            cover: 'plain:#5a4a40',
            trim: '#ebe9e2',
            frame: '#f0efe9',
            garden: 'paved',
            drive: 'none',
            porch: 'recess',
            paint: '#7b4a2c',
            stack: 'left',
            pots: 1,
            stackWall: 'brick:#8f6455',
            lower: [[0.8, 1.5, 2]],
            upperWindows: [
              [0.27, 1.2, 2],
              [0.8, 1.4, 2],
            ],
            patches: [[0.5, 6.3, 2.62, 5.02, 'plank:#b58a55']],
            walls: { left: { lower: [[0.66, 2.2]], upper: [] } },
            storePaint: '#8f9391',
            add: [{ at: [3.8, 6.8, 8.5, 13.5], wing: { eaves: 2.9 } }],
          },
        ],
      ],
    },
    // 44. Roughcast gable with a brick panel, behind a wall.
    {
      type: 'lowBungalow',
      homes: [
        [
          'w133625089',
          'L',
          {
            edge: 1,
            ridges: 'across',
            eaves: 3.1,
            ridge: 5,
            wall: 'render:#ddd3b6',
            sides: 'brick:#80695e',
            cover: 'concrete:#584840',
            trim: '#efeee8',
            frame: '#f2f1ec',
            porch: 'none',
            doorStyle: 'none',
            // places/plans/seymourTable.ts has the wall with its pierced blocks and the gate.
            garden: 'none',
            drive: 'none',
            lower: [
              [0.27, 1.7, 2],
              [0.72, 1.3, 2],
            ],
            patches: [[0.51, 1.3, 0.75, 2.2, 'brick:#80695e']],
            walls: {
              left: {
                door: 0.42,
                lower: [
                  [0.8, 2.1, 2],
                  [0.2, 0.9, 1],
                ],
              },
            },
          },
        ],
      ],
    },
    // 44A, in the plot behind.
    {
      type: 'newGabled',
      homes: [
        [
          'w133625078',
          'L',
          {
            stepColour: '#8e4a38',
            edge: 1,
            ridges: 'across',
            eaves: 4.6,
            ridge: 7.3,
            garden: 'hedge',
            flank: 'fence',
            drive: 'front',
            paving: 'gravel',
            upperWindows: [[0.5, 1.6, 2]],
          },
        ],
      ],
    },
    // The south end, beside Ashtead Court.
    {
      type: 'lowBungalow',
      wall: 'brick:#a48c78',
      cover: 'concrete:#5b4c43',
      garden: 'open',
      homes: [
        [
          'w133620894',
          'C',
          {
            stepColour: '#8e4a38',
            edge: 1,
            ridges: 'across',
            eaves: 2.7,
            ridge: 5.7,
            lower: [
              [0.2, 1.6, 2],
              [0.8, 1.6, 2],
            ],
          },
        ],
        [
          'w133620907',
          'L',
          {
            stepColour: '#8e4a38',
            edge: [1, 3],
            eaves: 3,
            ridge: 4.9,
            roof: ['gable', 'hip'],
            lower: [[0.36, 1.2, 2]],
            front: { eaves: 2.9, ridge: 4, roof: 'gable', walls: { front: { lower: [[0.5, 1.9, 3]] } } },
          },
        ],
      ],
    },
    // 4 to 12 Janes Court, one row of 2013. A recess with the door, a metal box round
    // the window beside it, and a flat rear part. Seen from the court, 12 is the left one.
    {
      type: 'flushRow',
      road: 'w245288028',
      edge: 0,
      eaves: 5.6,
      ridge: 6.7,
      ridgeAt: 2.8,
      depth: 6.8,
      rear: 3.1,
      wall: 'gault:#c5a373',
      cover: 'zinc:#6f757a',
      trim: '#3e4245',
      garden: 'none',
      stepColour: '#7b7b7c',
      drive: 'none',
      door: 1.35,
      porchSize: [2, 1.1],
      stack: 'none',
      tall: [1.5, 1.6],
      lower: [],
      upperWindows: [
        [0.34, 0.75, 1, 5, 2.15],
        [0.76, 1.15, 2, 5, 1.55],
      ],
      // The real box hangs over a strip of shrubs. A foot of brick behind them keeps walkers
      // from under it. places/plans/janesCourt.ts has the strip and the back gardens.
      add: [
        {
          at: [3.35, 5.75, -0.5, 0],
          wing: { eaves: 0.85, wall: 'gault:#c5a373', walls: { front: {}, left: {}, right: {} } },
        },
        {
          at: [3.35, 5.75, -0.5, 0],
          wing: {
            eaves: 2.75,
            open: 0.85,
            wall: `zinc:${boxGrey}`,
            trim: boxGrey,
            walls: { front: { lower: [[0.5, 1.8, 2, 2.5, 1.35]] }, left: {}, right: {} },
          },
        },
      ],
      homes: [
        ['w895736594', 'L'],
        ['w895736595', 'L'],
        ['w895736596', 'L'],
        ['w895736597', 'L'],
        ['w895736598', 'L'],
      ],
    },
    // Wycliffe Road, rows of the 1960s round a green.
    {
      type: 'lowSemi',
      road: 'w3959624',
      eaves: 5.4,
      ridge: 7,
      depth: 8.2,
      wall: 'brick:#ba8d69',
      cover: 'concrete:#54443b',
      crest: '#4c3d35',
      frame: '#efeee9',
      garden: 'open',
      drive: 'none',
      stack: 'none',
      porch: 'none',
      doorStyle: 'tall',
      paint: '#e9e8e2',
      lower: [
        [0.38, 0.55, 1, 2.15, 0.6],
        [0.74, 1.7, 3],
      ],
      upperWindows: [
        [0.12, 0.55, 1],
        [0.36, 0.55, 1, 5, 0.7],
        [0.76, 1.6, 2],
      ],
      homes: [
        // 15 and 25 close the rows of 16 and 23.
        ['w132572873', 'L', { edge: 1, paint: '#36506b' }],
        ['w859866491', 'R', { edge: 1 }],
        ['w859866490', 'L', { edge: 1, paint: '#5a2f28' }],
        ['w859866492', 'L', { edge: 0 }],
        ['w859866493', 'L', { edge: 0, paint: '#2f4a3c' }],
        ['w859866494', 'L', { edge: 0 }],
        ['w859866495', 'L', { edge: 0, porch: 'gable', porchFoot: 'posts' }],
        ['w132572876', 'L', { edge: 0, paint: '#36506b' }],
        // 23 has dark frames and a red glazed door under a small tiled porch.
        [
          'w859866505',
          'R',
          {
            edge: 3,
            depth: 8,
            ridge: 6.9,
            frame: '#4a3a31',
            paint: '#8a2f26',
            doorStyle: 'half',
            porch: 'gable',
            hood: 'concrete:#54443b',
          },
        ],
        ['w859866506', 'L', { edge: 3, depth: 8, ridge: 6.9 }],
        // Wide windows on both floors beyond the black pipe.
        [
          'w132572871',
          'R',
          {
            edge: 3,
            depth: 8,
            ridge: 6.9,
            lower: [[0.33, 1.9, 2]],
            upperWindows: [
              [0.33, 1.9, 2],
              [0.8, 0.8, 1],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
