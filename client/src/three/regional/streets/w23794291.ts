import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Catharine Street from St Philip's Road northwards: 75 to 125 on the west side
// and 66 to 118 and 122 to 126 on the east side. All doors stand on the pavement.
// Left is south on the west side and north on the east side, so the even numbers
// run from the high one to the low one. The surface of the street is in
// places/catharineStreet.ts, because its mapped line runs 1 m off the middle.
//
// Measured in the Environment Agency 1 m height survey: eaves, ridges, the
// chimneys and the rooms at the back. The survey lies about 1.2 m east of the
// outlines and 1 to 2 m south of them. The party lines of 66 to 94 are even parts
// of one outline, and its chimneys agree with them.
// Seen in photographs:
//   https://www.geograph.org.uk/photo/7347544 (22 November 2022), 97 to 101 and 96
//   to 112 closely, 95B, 103 to 107, 116 and the flank of 118 from afar
//   https://capturingcambridge.org/romsey/catharine-street/66-catharine-street/
//   (online by September 2021), 66 and the edge of 68
// Estimated: every other front, its colours and its windows. No photograph shows
// 75 to 95A, 111 to 125, 70 to 94 or 122 to 126 near enough. Their doors stand on
// the side of the deeper rooms at the back and away from the chimney, as on every
// front in the photographs.
/** Board fences round the gardens, which meet those of the next street half way. Their lines are estimates. */
const plot = (deep: number): HomeChange['yard'] => ({ deep, kind: 'fence', gate: 'none' })

const white = 'render:#e9e7df'
const sooty = 'gault:#8f7f62',
  brown = 'gault:#a08f6c',
  yellow = 'gault:#bba775'
const red = 'brick:#8e5140'
/** Small cottage with one sash over another. The window stands a little past the middle. */
const cottage = {
  type: 'plainRow',
  edge: 0,
  wall: brown,
  lintel: white,
  arch: 'segment',
  sill: '#e4e1d6',
  gutter: '#26282a',
  lower: [[0.57, 0.82, 1]],
  upperWindows: [[0.55, 0.82, 1]],
  stackRows: 1,
  pots: 4,
} satisfies Partial<Row>
/** The wider homes with two sashes upstairs. */
const pair = {
  type: 'lintelRow',
  edge: 0,
  wall: brown,
  lintel: white,
  sill: '#e4e1d6',
  gutter: '#26282a',
  heads: [2.4, 4.85],
  tall: [1.6, 1.4],
  lower: [[0.66, 1.05, 1]],
  upperWindows: [
    [0.24, 0.75, 1],
    [0.7, 0.8, 1],
  ],
  stackRows: 1,
  pots: 5,
} satisfies Partial<Row>
/** The east side. Its pavement is wider than usual and belongs to the place, up to the walls. */
const east = { edge: 2, garden: 'none' } as const
/** Rooms on two floors across the whole back. */
const across = (two: number) => ({ two, side: 'both', roof: 'lean' }) as const
type Row = NonNullable<StreetStudy['homes']>[number]

export default {
  tarmac: true,
  homes: [
    // 75 to 83, low and narrow. No chimney shows over 75.
    {
      ...cottage,
      eaves: 5.25,
      ridge: 7.6,
      depth: 7.5,
      yard: plot(18.8),
      homes: [
        ['w133643314', 'R', { stack: 'none', paint: '#26384d', outrigger: across(2.4) }],
        ['w430813514', 'L', { paint: '#7c2528', wall: sooty, outrigger: { two: 2.2 } }],
        [
          'w430813518',
          'R',
          {
            coat: 'painted:#e6e0d0',
            paint: '#e9e8e3',
            outrigger: [
              { side: 'left', one: 2.8 },
              { side: 'right', two: 2.4 },
            ],
          },
        ],
        ['w430813523', 'L', { paint: '#24382f', outrigger: { two: 2.3 } }],
        [
          'w430813528',
          'R',
          {
            wall: sooty,
            paint: '#1e2023',
            lower: [[0.6, 1.1, 2]],
            outrigger: [
              { side: 'left', two: 2.8, one: 2 },
              { side: 'right', one: 3 },
            ],
          },
        ],
      ],
    },
    // 85 to 95. A room of two full storeys stands across the back of 93.
    {
      ...cottage,
      eaves: 5.25,
      ridge: 7.7,
      depth: 7.6,
      yard: plot(18.7),
      homes: [
        ['w133643318', 'L', { paint: '#5d7484', outrigger: across(2.5) }],
        ['w430813535', 'R', { wall: yellow, paint: '#1e2023', outrigger: { two: 2.3 } }],
        ['w430813539', 'L', { wall: sooty, paint: '#e9e8e3', outrigger: across(2.4) }],
        [
          'w430813544',
          'R',
          { coat: 'painted:#cfd3d0', paint: '#2b4537', loft: ['light'], outrigger: { two: 2.5 } },
        ],
        [
          'w430813548',
          'R',
          {
            stack: 'none',
            paint: '#6a3a26',
            outrigger: { two: 4.4, side: 'both', eaves: 5.6, roof: 'flat', wall: 'render:#dcd6c6' },
          },
        ],
        ['w430813554', 'L', { wall: sooty, paint: '#26384d', outrigger: { two: 3.4 } }],
      ],
    },
    // 95A and 95B, later infill in buff brick. The place draws their low board fence.
    {
      type: 'infill',
      edge: 0,
      eaves: 5.7,
      ridge: 8.1,
      depth: 8.6,
      yard: plot(17.8),
      garden: 'paved',
      homes: [
        ['w133643324', 'R'],
        ['w430813557', 'L'],
      ],
    },
    // 97 to 101 with red courses and a row of brackets under deep eaves. 97 has
    // been given casements and a room in the roof.
    {
      ...pair,
      type: 'bandedRow',
      eaves: 5.8,
      ridge: 8.2,
      depth: 7.6,
      yard: plot(18.8),
      overhang: 0.3,
      band: red,
      bandAt: [1.02, 2.72, 2.95],
      bandHigh: 0.1,
      dentil: sooty,
      cogged: 'none',
      heads: [2.35, 5.05],
      tall: [1.75, 1.6],
      sides: brown,
      homes: [
        [
          'w430813560',
          'R',
          {
            lower: [[0.62, 1.15, 2]],
            upperWindows: [[0.6, 1.15, 2]],
            glazing: 'mixed',
            paint: '#efeee9',
            loft: ['box'],
            outrigger: across(5),
          },
        ],
        // A covered way at the far end, with a name stone over it.
        [
          'w430813565',
          'L',
          {
            paint: '#e9e8e3',
            passage: [0.86, 0.85],
            lower: [[0.5, 0.75, 1]],
            upperWindows: [
              [0.2, 0.72, 1],
              [0.55, 0.72, 1],
            ],
            plaque: [0.86, 3.55, 0.4, 0.55],
            outrigger: { two: 3.6, one: 2 },
          },
        ],
        [
          'w430813309',
          'R',
          {
            paint: '#26384d',
            lower: [
              [0.5, 0.62, 1],
              [0.8, 0.62, 1],
            ],
            outrigger: { two: 2.3, one: 1.5 },
          },
        ],
      ],
    },
    // 103 to 107 in paler gault with plain eaves.
    {
      ...pair,
      eaves: 5.25,
      ridge: 7.6,
      depth: 8.3,
      yard: plot(18.6),
      wall: 'gault:#c0ad80',
      lintel: 'gault:#b5a174',
      arch: 'gauged',
      heads: [2.35, 4.75],
      homes: [
        ['w133643329', 'L', { paint: '#c98aa0', outrigger: false }],
        ['w430813320', 'R', { paint: '#e9e8e3', outrigger: { two: 1.6 } }],
        ['w430813324', 'L', { stack: 'none', paint: '#24382f', outrigger: false }],
      ],
    },
    // 111 to 115. 111 stands higher and has a large extension.
    {
      ...pair,
      eaves: 5.2,
      ridge: 7.45,
      depth: 7,
      yard: plot(18.7),
      homes: [
        [
          'w133643333',
          'R',
          {
            eaves: 5.4,
            ridge: 7.9,
            wall: sooty,
            paint: '#7c2528',
            loft: ['box'],
            outrigger: { two: 5, one: 1.6, side: 'both' },
          },
        ],
        ['w430813346', 'L', { paint: '#e9e8e3', coat: 'painted:#e7dfca', outrigger: { two: 2.4, one: 2.6 } }],
        ['w430813355', 'R', { paint: '#5d7484', outrigger: { two: 3 } }],
      ],
    },
    // 117 to 125. Chimneys stand between 117 and 119 and between 121 and 123.
    {
      ...pair,
      eaves: 5.6,
      ridge: 7.85,
      depth: 7.5,
      yard: plot(18.7),
      heads: [2.45, 5.15],
      homes: [
        [
          'w133643335',
          'L',
          {
            paint: '#1e2023',
            outrigger: [
              { side: 'left', two: 3 },
              { side: 'right', one: 2.4 },
            ],
          },
        ],
        [
          'w430813360',
          'R',
          {
            wall: yellow,
            paint: '#26384d',
            outrigger: [
              { side: 'left', two: 1.6, one: 2 },
              { side: 'right', two: 3.2 },
            ],
          },
        ],
        ['w430813364', 'L', { wall: sooty, paint: '#e9e8e3', outrigger: { two: 3.2 } }],
        [
          'w430813367',
          'R',
          {
            coat: 'painted:#e9e6dc',
            paint: '#2b4537',
            outrigger: across(2.8),
          },
        ],
        [
          'w430813372',
          'L',
          {
            stack: 'none',
            paint: '#6a3a26',
            outrigger: [
              { side: 'left', two: 3.2 },
              { side: 'right', one: 2.4 },
            ],
          },
        ],
      ],
    },
    // 94 to 66, fifteen homes in one outline.
    {
      ...pair,
      ...east,
      eaves: 5.4,
      ridge: 7.95,
      depth: 7.5,
      heads: [2.4, 4.95],
      homes: [
        [
          'w133636159',
          'RLRRLRLRLLRLRRR',
          {
            each: {
              0: { ridge: 7.7, paint: '#26384d', outrigger: { two: 3 } },
              1: { ridge: 7.7, paint: '#e9e8e3', wall: yellow, outrigger: across(2.8) },
              2: { paint: '#7c2528', wall: sooty, outrigger: across(3) },
              3: {
                coat: 'painted:#e8e2d2',
                paint: '#24382f',
                outrigger: [
                  { side: 'left', one: 2.6 },
                  { side: 'right', two: 3.5 },
                ],
              },
              4: {
                paint: '#1e2023',
                outrigger: [
                  { side: 'left', two: 3 },
                  { side: 'right', one: 2.4 },
                ],
              },
              5: {
                wall: sooty,
                paint: '#5d7484',
                outrigger: [
                  { side: 'left', one: 4 },
                  { side: 'right', two: 3.6, one: 2.4 },
                ],
              },
              6: { wall: yellow, paint: '#6a3a26', outrigger: { two: 3.4 } },
              7: {
                paint: '#e9e8e3',
                outrigger: [
                  { side: 'left', one: 3.2 },
                  { side: 'right', two: 3.4 },
                ],
              },
              8: { coat: 'painted:#dfe3e2', paint: '#26384d', outrigger: { two: 3.3 } },
              9: { wall: sooty, paint: '#8fa3a0', outrigger: { two: 2.8 } },
              10: { paint: '#7c2528', loft: ['light'], outrigger: { two: 2.6, one: 4 } },
              11: { wall: yellow, paint: '#1e2023', outrigger: { two: 2.6 } },
              12: { coat: 'render:#e3dac3', paint: '#2b4537', outrigger: { two: 2 } },
              // Both were shops. Painted render and wide windows under one lead roof.
              13: {
                wall: 'render:#ebe1b6',
                upper: brown,
                split: 2.98,
                sides: brown,
                paint: '#efeee9',
                doorStyle: 'half',
                lintel: 'render:#ebe1b6',
                lower: [[0.6, 1.9, 3]],
                frame: '#efeee9',
                outrigger: [
                  { side: 'left', one: 3.8 },
                  { side: 'right', two: 3.8 },
                ],
              },
              // The corner is cut off below the first floor only. The kit leaves both floors
              // open, and places/catharineStreet.ts adds the bricks above and the shop door.
              14: {
                splay: { size: 1.2, door: true, parapet: -0.15 },
                yard: { deep: 12, kind: 'wall', gate: 'none' },
                gardenWall: brown,
                wall: 'render:#ebe1b6',
                upper: 'gault:#b7a274',
                split: 2.98,
                paint: '#efeee9',
                doorStyle: 'none',
                lintel: 'render:#ebe1b6',
                frame: '#efeee9',
                glazing: 'top',
                stack: 'both',
                lower: [[0.6, 1.7, 3]],
                upperWindows: [[0.5, 1.5, 3]],
                loft: ['light'],
                walls: {
                  // The oriels upstairs are in places/catharineStreet.ts.
                  right: {
                    upper: [],
                    lower: [[0.3, 2, 3]],
                    gable: [
                      [0.38, 0.5, 1],
                      [0.62, 0.5, 1],
                    ],
                  },
                },
                outrigger: { ...across(3.4), wall: 'gault:#b7a274' },
              },
            },
          },
        ],
      ],
    },
    // 108 to 96. 96 and 98 are the lowest. The roof steps up at 100 and down again
    // at 106.
    {
      ...cottage,
      ...east,
      eaves: 5.3,
      ridge: 7.8,
      depth: 6.9,
      homes: [
        [
          'w430813327',
          'R',
          {
            eaves: 5.2,
            ridge: 7.6,
            stack: 'none',
            coat: 'painted:#e9dfb8',
            paint: '#e9e8e3',
            outrigger: { one: 3.4, low: 2.8 },
          },
        ],
        [
          'w430813322',
          'L',
          {
            eaves: 5.2,
            ridge: 7.6,
            coat: 'painted:#b4c6d6',
            paint: '#dfe4e6',
            outrigger: [
              { side: 'left', two: 3 },
              { side: 'right', one: 2.8 },
            ],
          },
        ],
        // A round-headed way through to the yards at the south end.
        [
          'w430813317',
          'L',
          {
            wall: sooty,
            lintel: 'gault:#8a6a52',
            paint: '#e9e8e3',
            passage: [0.86, 0.82, 'arch'],
            lower: [[0.52, 0.78, 1]],
            upperWindows: [[0.52, 0.8, 1]],
            outrigger: [
              { side: 'left', two: 2.6 },
              { side: 'right', one: 2.4 },
            ],
          },
        ],
        [
          'w430813312',
          'R',
          {
            coat: 'painted:#bfc4c2',
            paint: '#1e2023',
            outrigger: [
              { side: 'left', one: 3 },
              { side: 'right', two: 3.2, one: 3 },
            ],
          },
        ],
        [
          'w430813306',
          'L',
          {
            wall: 'gault:#c3ae72',
            arch: 'gauged',
            lintel: 'brick:#a0705a',
            paint: '#a5622f',
            outrigger: [
              { side: 'left', two: 4, one: 1.6 },
              { side: 'right', one: 4.4 },
            ],
          },
        ],
        [
          'w430813563',
          'R',
          {
            eaves: 5,
            ridge: 7.2,
            coat: 'painted:#ecebe6',
            paint: '#f1f0ec',
            lower: [[0.6, 1.1, 1]],
            glazing: 'top',
            gutter: '#c9c9c4',
            heads: [2.35, 4.6],
            outrigger: { two: 3 },
          },
        ],
        [
          'w133636146',
          'L',
          {
            eaves: 5,
            ridge: 7.2,
            wall: 'gault:#c3ae72',
            lintel: red,
            jambs: red,
            paint: '#22335c',
            doorStyle: 'half',
            heads: [2.35, 4.6],
            outrigger: across(3),
          },
        ],
      ],
    },
    // 112 and 110.
    {
      ...cottage,
      ...east,
      eaves: 5.25,
      ridge: 7.7,
      depth: 7.7,
      homes: [
        [
          'w430813340',
          'L',
          {
            coat: 'painted:#e9e9e4',
            paint: '#3a3f42',
            outrigger: [
              { side: 'left', two: 2 },
              { side: 'right', one: 2.4 },
            ],
          },
        ],
        [
          'w133636143',
          'R',
          {
            wall: sooty,
            arch: 'flat',
            paint: '#4a2b2b',
            outrigger: [
              { side: 'left', one: 3 },
              { side: 'right', two: 3 },
            ],
          },
        ],
      ],
    },
    // 116 and 114, later than the rest and further back. 116 has red brick round
    // its windows.
    {
      ...cottage,
      ...east,
      eaves: 5.25,
      ridge: 7.6,
      depth: 7.9,
      arch: 'flat',
      homes: [
        [
          'w430813356',
          'R',
          {
            jambs: red,
            sill: '#8e5140',
            paint: '#26384d',
            outrigger: [
              { side: 'left', one: 1.6 },
              { side: 'right', two: 3.2 },
            ],
          },
        ],
        [
          'w430813352',
          'L',
          {
            paint: '#5d7484',
            outrigger: [
              { side: 'left', two: 3.2, one: 1.8 },
              { side: 'right', two: 1.8, one: 2.6 },
            ],
          },
        ],
      ],
    },
    // 118 is wide and stands 1 m forward, so its smooth buff flank shows.
    {
      ...pair,
      ...east,
      eaves: 5.2,
      ridge: 7.9,
      depth: 8,
      yard: plot(19.2),
      homes: [
        [
          'w133636144',
          'R',
          {
            coat: 'render:#e4dcc4',
            sides: 'render:#cdbd99',
            paint: '#e9e8e3',
            lower: [[0.7, 1.05, 1]],
            upperWindows: [
              [0.2, 0.85, 1],
              [0.72, 0.85, 1],
            ],
            outrigger: [
              { side: 'left', one: 4.6 },
              { side: 'right', two: 2.6, one: 2 },
            ],
          },
        ],
      ],
    },
    // 126 to 122.
    {
      ...pair,
      ...east,
      eaves: 5.4,
      ridge: 7.9,
      depth: 8.1,
      homes: [
        [
          'w430813375',
          'L',
          {
            paint: '#24382f',
            outrigger: [
              { side: 'left', two: 4.4, one: 1.6 },
              { side: 'right', one: 4 },
            ],
          },
        ],
        ['w430813369', 'R', { wall: yellow, paint: '#1e2023', outrigger: { side: 'left', one: 4.2 } }],
        [
          'w133636165',
          'L',
          {
            wall: sooty,
            paint: '#e9e8e3',
            outrigger: [
              { side: 'left', two: 3.2, one: 1.6 },
              { side: 'right', one: 2.6 },
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
