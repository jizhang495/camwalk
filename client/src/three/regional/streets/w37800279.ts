import type { Vec2 } from '../../../geo'
import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Ainsworth Street, west side: 3 to 37, 49 to 77 and 87 to 101, terraces of about 1865
// to 1880. Left is south, so the numbers fall from left to right. This file is named
// after the way beside 87. Pavements, lamps and cars are in w3987060.ts with the east
// side.
//
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019:
// eaves, ridges, chimneys, party lines of 57 to 71 and 87 to 93, rooms behind the
// houses and boxes on the rear roofs. It lies 2 m east of the outlines, which stay
// where the map has them. It shows 57 running on 3 m north of its outline.
// Seen in photographs: 65 to 71 on an estate agent's undated picture, the front doors
// of 87 to 97 on https://capturingcambridge.org (online by March 2021).
// The gardens of 3 to 33 end 20 m behind the fronts there. That boards part them is an
// estimate, like the fronts and doors of 3 to 63 and 73 to 77 and all rear windows. In this
// street two doors stand side by side and the chimneys at the other party walls, as at
// 65 to 71. So the measured chimneys name the likely side of each door.
const white = 'render:#eeece4',
  buff = 'render:#c9b48c'
const clean = 'gault:#b9ac8b',
  brown = 'gault:#a08f6d',
  sooty = 'gault:#75664b'
const black = '#1d1f22',
  navy = '#23304f',
  green = '#28443a'

/** Rooms behind the left and right half: depth of the high part, then how far the low one reaches. */
const back = (left: [two: number, to: number], right: [two: number, to: number]): HomeOptions['outrigger'] => {
  const part = (side: 'left' | 'right', [two, to]: [number, number]) =>
    to ? [{ side, two, one: Math.max(0, to - two) }] : []
  return [...part('left', left), ...part('right', right)]
}
const end = 20
/**
 * Boards round a back garden: along its south side from the end of the rooms, across the
 * end, and along the north side of the last house of a row.
 */
const yard = (wide: number, south: number, north?: number): HomeOptions['fences'] => [
  ['fence', [0, south], [0, end], 1.7],
  ['fence', [0, end], [wide, end], 1.7],
  ...(north
    ? [['fence', [wide, north], [wide, end], 1.7] as [kind: 'fence', from: Vec2, to: Vec2, high: number]]
    : []),
]

const boards = (deep: number): HomeOptions['yard'] => ({ deep, kind: 'fence', high: 1.7, gate: 'none' })

/** One sash over another, straight on the pavement. */
const row = {
  type: 'lintelRow',
  road: 'w3987060',
  edge: 0,
  wall: brown,
  sides: brown,
  lintel: white,
  sill: '#e6e2d6',
  gutter: '#26282a',
  panes: [2, 1],
  stackRows: 1,
  pots: 5,
  stack: 'none',
  heads: [2.38, 5],
  tall: [1.55, 1.42],
  door: 0.66,
  lower: [[0.68, 0.95, 1]],
  upperWindows: [[0.68, 0.92, 1]],
  outrigger: false,
} satisfies Partial<HomeRow>
/** Two sashes above, one of them over the door. */
const double: HomeOptions = {
  door: 0.78,
  lower: [[0.66, 1.02, 1]],
  upperWindows: [
    [0.2, 0.88, 1],
    [0.7, 0.88, 1],
  ],
}

export default {
  homes: [
    // 3 to 7. One flat-topped wing runs along behind them, up to the sills of the roof.
    {
      ...row,
      eaves: 5.3,
      ridge: 7.1,
      depth: 6.9,
      heads: [2.3, 4.9],
      tall: [1.5, 1.38],
      door: 0.6,
      lower: [[0.7, 0.88, 1]],
      upperWindows: [[0.68, 0.86, 1]],
      rear: [
        [3.3, [4.85, 5.25, 'lean']],
        [9, false],
      ],
      homes: [
        ['w67665906', 'L', { fences: yard(3.41, 10.4), paint: navy }],
        ['w67665895', 'R', { fences: yard(3.11, 10.4), coat: 'painted:#eceae2', paint: '#7a2f27' }],
        ['w67665913', 'L', { fences: yard(3.03, 10.4, 10.4), wall: sooty, sides: sooty, paint: '#54707f' }],
      ],
    },
    // 9 to 15 in line with 17, a taller house with a full third floor behind.
    {
      ...row,
      eaves: 5.4,
      ridge: 7.2,
      depth: 6.9,
      homes: [
        [
          'w67665912',
          'L',
          {
            fences: yard(5.02, 9.6),
            ...double,
            eaves: 5.8,
            ridge: 8.05,
            heads: [2.42, 5.3],
            wall: 'gault:#ab9a76',
            sides: 'gault:#ab9a76',
            paint: green,
            stack: 'both',
            loft: ['box'],
            rear: false,
            add: [{ at: [0, 5, 6.9, 9.4], wing: { eaves: 7.8, wall: 'render:#d5d1c5' } }],
          },
        ],
        [
          'w67665900',
          'R',
          {
            fences: yard(4.32, 13.1),
            ...double,
            coat: 'painted:#e8e1cc',
            paint: '#5d2430',
            outrigger: back([3, 6], [3, 3]),
          },
        ],
        [
          'w67665887',
          'L',
          { fences: yard(3.82, 10.4), paint: black, stack: 'right', outrigger: back([3.3, 3.3], [0, 1.4]) },
        ],
        [
          'w67665907',
          'R',
          { fences: yard(3.81, 10.1), wall: sooty, paint: '#8a9c96', outrigger: back([0, 3], [3, 3]) },
        ],
        [
          'w67665896',
          'L',
          {
            fences: yard(3.92, 10.1, 8.7),
            coat: 'painted:#edeeea',
            paint: '#3c5a72',
            stack: 'right',
            outrigger: back([2.6, 2.6], [0, 1.6]),
          },
        ],
      ],
    },
    // 19 to 23 with low rooms right across the back.
    {
      ...row,
      eaves: 5.4,
      ridge: 7.4,
      depth: 7.7,
      homes: [
        [
          'w67665888',
          'L',
          {
            fences: yard(4.73, 11.5),
            ...double,
            paint: '#6b2a2a',
            stack: 'right',
            outrigger: { one: 3.6, side: 'both' },
          },
        ],
        [
          'w67665901',
          'R',
          {
            fences: yard(3.82, 11.5),
            coat: 'painted:#cfd0cb',
            paint: navy,
            outrigger: { one: 3.6, side: 'both' },
          },
        ],
        [
          'w67665883',
          'L',
          {
            fences: yard(3.52, 11.5, 10.5),
            paint: '#d9d8d0',
            stack: 'right',
            outrigger: { one: 2.6, side: 'both' },
          },
        ],
      ],
    },
    // 25, Violet House, one broad house with a long wing behind its south half.
    {
      ...row,
      eaves: 5.7,
      ridge: 8,
      depth: 7.9,
      wall: clean,
      sides: clean,
      arch: 'flared',
      rear: [4.95, 5.95, 'gable'],
      homes: [
        [
          'w67665904',
          'C',
          {
            fences: yard(6.54, 16.5, 8.2),
            door: 3.25,
            heads: [2.45, 5.25],
            tall: [1.65, 1.5],
            paint: '#4d3f63',
            stack: 'left',
            stackRows: 2,
            pots: 6,
            lower: [
              [0.17, 1, 1],
              [0.83, 1, 1],
            ],
            upperWindows: [
              [0.17, 0.95, 1],
              [0.83, 0.95, 1],
            ],
          },
        ],
      ],
    },
    // 27 to 33
    {
      ...row,
      ...double,
      eaves: 5.5,
      ridge: 7.5,
      depth: 7.3,
      heads: [2.4, 5.05],
      tall: [1.62, 1.48],
      homes: [
        [
          'w67665911',
          'R',
          {
            fences: yard(4.02, 13.1),
            coat: 'painted:#e6ddc4',
            paint: '#5c6b55',
            outrigger: back([0, 5.6], [0, 0]),
          },
        ],
        [
          'w67665893',
          'L',
          { fences: yard(4.83, 7.6), paint: '#25306b', stack: 'right', outrigger: back([0, 0], [0, 6.4]) },
        ],
        [
          'w67665909',
          'R',
          { fences: yard(4.16, 14), wall: sooty, paint: '#9a7446', outrigger: back([4, 4], [4.2, 4.2]) },
        ],
        [
          'w67665891',
          'L',
          {
            fences: yard(4.64, 11.8),
            paint: black,
            stack: 'right',
            outrigger: [
              { side: 'left', two: 4.2 },
              { side: 'right', two: 7.3, roof: 'gable' },
            ],
          },
        ],
      ],
    },
    // 35 and 37 stand apart behind small front gardens.
    {
      ...row,
      ...double,
      ridge: 7.2,
      rear: false,
      garden: 'wall',
      gardenWall: 'gault:#a08d68',
      yard: boards(8),
      homes: [
        ['w67665886', 'R', { eaves: 5.4, depth: 8, paint: '#6f8878' }],
        [
          'w67665899',
          'R',
          { eaves: 5.4, depth: 7.6, coat: 'painted:#eff0ee', paint: '#7a2f27', garden: 'privet' },
        ],
      ],
    },
    // 49 to 55
    {
      ...row,
      eaves: 5.2,
      ridge: 6.85,
      depth: 7.4,
      heads: [2.3, 4.82],
      tall: [1.5, 1.36],
      door: 0.62,
      lower: [[0.7, 0.9, 1]],
      upperWindows: [[0.68, 0.88, 1]],
      footway: 2.9,
      yard: boards(18),
      homes: [
        [
          'w37798722',
          'RLRL',
          {
            each: {
              0: { paint: green, outrigger: back([2.4, 2.4], [2.5, 2.5]) },
              1: {
                coat: 'painted:#ebe4d2',
                paint: '#8a2f2b',
                stack: 'right',
                outrigger: back([0, 3.7], [0, 3.7]),
              },
              2: { wall: sooty, paint: '#d9d8d0', outrigger: back([0, 3.6], [3.4, 3.4]) },
              3: { paint: navy, outrigger: back([3.2, 3.2], [0, 6.5]) },
            },
          },
        ],
      ],
    },
    // 59 to 71, and 57, a broader and taller house at the north end which was a grocer's shop.
    {
      ...row,
      eaves: 5.4,
      ridge: 7.25,
      depth: 7.4,
      arch: 'flared',
      upperArch: 'flat',
      stretch: [0, 2.9],
      footway: 2.9,
      yard: boards(17),
      homes: [
        [
          'w37798725',
          'RLRLRRLC',
          {
            at: [3.75, 7.5, 11.25, 15, 18.8, 22.6, 26.4],
            each: {
              0: {
                coat: 'painted:#eef0f0',
                lintel: 'painted:#eef0f0',
                sill: '#eef0f0',
                paint: '#b9c9c3',
                tall: [1.7, 1.5],
                lower: [[0.68, 1.15, 1]],
                upperWindows: [[0.68, 1.1, 1]],
                outrigger: back([0, 5.2], [3.2, 5.2]),
              },
              1: {
                wall: 'gault:#c0a670',
                lintel: 'render:#d8d0c0',
                paint: '#eceeee',
                doorStyle: 'half',
                stack: 'right',
                outrigger: back([3.2, 5.2], [0, 5.5]),
              },
              2: { wall: 'gault:#b89f6e', lintel: buff, paint: '#b5cbd6', outrigger: back([0, 0], [3.4, 3.4]) },
              3: { wall: sooty, paint: '#e4e6e4', stack: 'right', outrigger: back([3.2, 3.2], [0, 0]) },
              4: { wall: sooty, paint: '#6d2b2b', stack: 'right', outrigger: back([0, 0], [0, 5]) },
              5: { coat: 'painted:#dfd6bd', paint: black, outrigger: back([0, 6.5], [0, 1.5]) },
              6: { paint: '#3d5f86', outrigger: back([4, 6.5], [4, 6.5]) },
              7: {
                eaves: 5.9,
                ridge: 8.05,
                heads: [2.5, 5.45],
                tall: [1.7, 1.55],
                door: 4,
                wall: clean,
                sides: clean,
                paint: green,
                stack: 'middle',
                loft: ['box'],
                lower: [
                  [0.2, 1.9, 3],
                  [0.8, 1.02, 1],
                ],
                upperWindows: [
                  [0.2, 0.95, 1],
                  [0.5, 0.95, 1],
                  [0.8, 0.95, 1],
                ],
                outrigger: back([3.8, 8], [3.8, 6.5]),
              },
            },
          },
        ],
      ],
    },
    // 77, then 75 and the lower 73, which filled a garden plot after 1921.
    {
      ...row,
      ...double,
      eaves: 5.5,
      ridge: 7.4,
      depth: 6.5,
      footway: 2.9,
      yard: boards(16),
      homes: [
        [
          'w134522211',
          'R',
          { wall: 'gault:#ab9a76', paint: '#8a2f2b', stack: 'left', outrigger: back([0, 1], [2.5, 7]) },
        ],
        [
          'w37798726',
          'LR',
          {
            at: [4.6],
            each: {
              0: { coat: 'painted:#e9e6da', paint: green, stack: 'right', outrigger: back([3, 7], [0, 3]) },
              1: {
                eaves: 5.3,
                ridge: 6.8,
                depth: 5.5,
                rear: false,
                wall: 'gault:#b7a37a',
                sides: 'gault:#b7a37a',
                lintel: 'gault:#c4b28a',
                arch: 'gauged',
                heads: [2.35, 4.9],
                glazing: 'plain',
                paint: '#4b3a2c',
                doorStyle: 'half',
                lower: [[0.62, 1.7, 2]],
                upperWindows: [[0.55, 1.6, 2]],
              },
            },
          },
        ],
      ],
    },
    // 87 to 93, south of the way to Kerridge Close. Each has a long wing behind.
    {
      ...row,
      ...double,
      wall: clean,
      sides: clean,
      eaves: 5.6,
      ridge: 7.1,
      depth: 7.1,
      arch: 'flared',
      upperArch: 'flat',
      heads: [2.45, 5.15],
      tall: [1.65, 1.5],
      door: 0.8,
      yard: boards(19),
      homes: [
        [
          'w37800281',
          'RRLR',
          {
            at: [5.3, 11.1, 16.3],
            each: {
              // The door has a flat stone hood on three steps.
              0: {
                ridge: 7.45,
                wall: 'gault:#c6bb9c',
                sides: 'gault:#c6bb9c',
                lintel: 'render:#c9b99a',
                porch: 'hood',
                hood: '#a8987b',
                porchSize: [1.35, 0.24],
                porchPaint: '#a8987b',
                paint: '#9a5b34',
                doorStyle: 'half',
                stack: 'left',
                outrigger: back([0, 0], [6.7, 9]),
              },
              1: {
                ridge: 7.7,
                coat: 'painted:#eeeee9',
                lintel: 'render:#434a55',
                porch: 'round',
                ring: 'render:#434a55',
                imposts: '#434a55',
                keystone: true,
                sill: '#434a55',
                door: 0.9,
                paint: black,
                doorStyle: 'fan',
                stack: 'left',
                outrigger: back([0, 0], [7, 9]),
              },
              2: {
                reveals: '#e8ebf0',
                paint: '#4c211d',
                stack: 'right',
                outrigger: back([3, 6.5], [0, 0]),
              },
              3: { reveals: '#e8ebf0', paint: '#6b1d33', outrigger: back([5.5, 5.5], [0, 3]) },
            },
          },
        ],
      ],
    },
    // 101 to 95. The survey has the row end 3.9 m before the south end of its outline.
    {
      ...row,
      ...double,
      wall: clean,
      sides: clean,
      eaves: 5.6,
      ridge: 7.35,
      depth: 6.3,
      arch: 'flared',
      heads: [2.45, 5.1],
      tall: [1.65, 1.5],
      porch: 'round',
      ring: white,
      imposts: '#eeece4',
      keystone: true,
      yard: boards(18),
      homes: [
        [
          'w37800282',
          'RLRL',
          {
            at: [8.6, 13.3, 18],
            each: {
              0: { main: [3.9, 8.6], side: false, wall: brown, sides: brown, paint: navy, outrigger: back([0, 0], [0, 3]) },
              1: { wall: brown, paint: green, stack: 'left', outrigger: back([3.6, 3.6], [0, 0]) },
              2: { paint: '#9cc3e0', doorStyle: 'half', stack: 'left', outrigger: back([0, 3], [2.6, 4.4]) },
              3: { paint: '#4c211d', doorStyle: 'fan', outrigger: back([2.6, 4.4], [0, 6]) },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
