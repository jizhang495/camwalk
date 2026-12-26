import type { HomeChange, HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Ainsworth Street, east side: 2 to 24, 30 to 72 and 80 to 110, terraces of about
// 1865 to 1880. Left is north, so the numbers rise from left to right. The west
// side is in w37800279.ts, and ../places/ainsworthStreet.ts plants the empty plots.
//
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019:
// eaves, ridges, chimneys, rooms behind the houses and boxes on the rear roofs. It
// lies 2 to 3 m east of the outlines, which stay where the map has them.
// Seen in photographs of single houses on https://capturingcambridge.org, which
// carry upload dates only: 52 to 62, 72, 80 to 84 and 88 to 106 with their heads,
// paint and doors, 86 and 108 at the door only, the front of 110 under a creeper, with
// its door bricked up, and a dairy shop at 8 long ago. The gardens end where the survey
// shows the last line across them.
// Estimated: the fronts and doors of 6 and 10 to 50, 64 to 70 and all rear windows.
// One front in three is painted, as in the photographs of the rest of the street.
const white = 'render:#eeece4',
  buff = 'render:#c9b48c'
const yellow = 'gault:#bda56f',
  clean = 'gault:#b9ac8b',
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
const row = {
  type: 'lintelRow',
  edge: 2,
  wall: brown,
  sides: brown,
  lintel: white,
  sill: '#e6e2d6',
  gutter: '#26282a',
  panes: [2, 1],
  stackRows: 1,
  pots: 5,
  gardenWall: 'gault:#a08d68',
} satisfies Partial<HomeRow>
/** Boards round a back garden as deep as the survey shows it. */
const boards = (deep: number): HomeOptions['yard'] => ({ deep, kind: 'fence', high: 1.7, gate: 'none' })
/** One sash over another. */
const single: HomeOptions = {
  heads: [2.38, 5],
  tall: [1.55, 1.42],
  door: 0.66,
  lower: [[0.68, 0.95, 1]],
  upperWindows: [[0.66, 0.92, 1]],
}
/** Two sashes above, one of them over the door. */
const double: HomeOptions = {
  heads: [2.42, 5.05],
  tall: [1.65, 1.5],
  door: 0.78,
  lower: [[0.66, 1.02, 1]],
  upperWindows: [
    [0.22, 0.88, 1],
    [0.7, 0.88, 1],
  ],
}
/** Round door under a painted ring. */
const ringed: HomeOptions = { porch: 'round', ring: white, imposts: '#eeece4', arch: 'flared' }
/** Stone heads with a wavy edge and a small sunk flower, left bare. */
const flowered: HomeOptions = { arch: 'scalloped', motif: true, lintel: buff, sill: '#cdbb97' }

const orleans: Record<number, HomeChange> = {
  0: { paint: green, outrigger: back([0, 4], [4, 4]) },
  1: { paint: '#5f6f7a', outrigger: back([4, 4], [0, 0]) },
  2: { paint: '#a9222b', doorStyle: 'long', plaque: [0.11, 4.7, 0.7, 0.4], outrigger: back([0, 0], [2, 4]) },
  3: { paint: black, stack: 'none', outrigger: back([2, 4], [0, 0]) },
  4: { paint: '#a9bfa6', doorStyle: 'half', outrigger: back([0, 2], [2.4, 4]) },
  5: { paint: '#e2dac2', frame: '#5a2f28', loft: ['box'], outrigger: back([3.4, 3.4], [3.4, 3.4]) },
}
const florence: Record<number, HomeChange> = {
  // 80 to 84
  0: {
    ridge: 7.1,
    coat: 'painted:#d9b295',
    // The bare end towards the empty plots of 74 to 78 is rendered.
    sides: 'render:#d9d3c0',
    walls: { left: { upper: [[0.2, 0.7, 1]] } },
    lintel: 'render:#a9cbc0',
    sill: '#a9cbc0',
    ring: 'render:#a9cbc0',
    imposts: '#a9cbc0',
    keystone: true,
    paint: '#e8e8e3',
    doorStyle: 'half',
    upperWindows: [
      [0.17, 0.82, 1],
      [0.62, 0.82, 1],
    ],
    garden: 'wall',
    outrigger: back([4.8, 4.8], [0, 3]),
  },
  1: {
    ridge: 7.1,
    coat: 'painted:#eff0ee',
    porch: 'lean',
    hood: 'slate:#6b665d',
    porchFoot: 'posts',
    porchPaint: '#33566b',
    paint: '#33566b',
    lintel: 'painted:#eff0ee',
    lower: [],
    bay: {
      shape: 'square',
      storeys: 1,
      wide: 1.95,
      out: 0.62,
      top: 'flat',
      lights: 3,
      paint: '#33566b',
      base: 'painted:#eff0ee',
    },
    upperWindows: [
      [0.2, 0.82, 1],
      [0.6, 0.82, 1],
      [0.93, 0.4, 1, 4.95, 0.4],
    ],
    garden: 'wall',
    outrigger: back([3, 3], [3, 6]),
  },
  2: {
    porch: 'none',
    wall: yellow,
    paint: '#ab2540',
    lower: [],
    bay: {
      shape: 'canted',
      storeys: 1,
      wide: 2.1,
      out: 0.65,
      top: 'hip',
      lights: 1,
      paint: '#ecebe5',
      base: yellow,
    },
    plaque: [0.46, 4.75, 0.55, 0.35],
    garden: 'hedge',
    outrigger: back([0, 0], [3.4, 5]),
  },
  // 86 to 90
  3: {
    ...flowered,
    porch: 'none',
    paint: black,
    doorStyle: 'half',
    garden: 'hedge',
    outrigger: back([3, 6], [0, 0]),
  },
  4: {
    ...flowered,
    porch: 'none',
    lintel: 'render:#eff0ee',
    coat: 'painted:#eff0ee',
    paint: '#23408e',
    frame: '#23408e',
    sill: '#23408e',
    upperArch: 'flat',
    glazing: 'plain',
    wideMiddle: true,
    lower: [[0.62, 1.9, 3]],
    upperWindows: [[0.52, 2.3, 3]],
    garden: 'hedge',
    outrigger: back([0, 0], [2.4, 5]),
  },
  5: {
    ...flowered,
    porch: 'none',
    paint: navy,
    loft: ['box'],
    plaque: [0.46, 4.4, 0.8, 0.5],
    garden: 'wall',
    outrigger: back([2, 6], [0, 6]),
  },
  // 92 to 98
  6: { keystone: true, paint: green, loft: ['box'], garden: 'wall', outrigger: back([0, 6], [3.6, 6]) },
  7: {
    keystone: true,
    paint: '#b4d3c6',
    doorStyle: 'fan',
    garden: 'privet',
    outrigger: back([4, 4], [0, 3.5]),
  },
  8: { keystone: true, paint: '#a3271f', garden: 'wall', outrigger: false },
  9: {
    keystone: true,
    paint: black,
    doorStyle: 'half',
    loft: ['box'],
    garden: 'open',
    outrigger: back([4.2, 4.2], [4.2, 6.5]),
  },
  // 100 to 108
  10: { paint: '#25306b', doorStyle: 'fan', garden: 'wall', outrigger: back([0, 6.5], [2.6, 4]) },
  11: { wall: sooty, paint: '#8dbbd8', frame: '#a2683a', garden: 'wall', outrigger: back([4, 6], [3, 3]) },
  12: { wall: sooty, paint: navy, garden: 'hedge', outrigger: back([0, 3.6], [4, 4]) },
  13: {
    ridge: 7.7,
    coat: 'painted:#c9c2b2',
    lintel: 'painted:#c9c2b2',
    ring: 'painted:#c9c2b2',
    sill: '#b9b2a2',
    imposts: '#c9c2b2',
    paint: '#cf8f97',
    loft: ['box'],
    garden: 'wall',
    outrigger: back([3.6, 6.5], [0, 6.5]),
  },
  14: {
    ridge: 7.7,
    coat: 'painted:#dfd6bd',
    paint: '#9a7446',
    doorStyle: 'plank',
    garden: 'hedge',
    stack: 'none',
    outrigger: back([0, 6.5], [3, 6.5]),
  },
}

/**
 * The ground falls 0.4 m from 108 to 80 below one level roof. So the doors and lower
 * windows of each house stand this much lower than those of 108.
 */
const fall = [0.38, 0.44, 0.36, 0.35, 0.35, 0.33, 0.3, 0.28, 0.24, 0.2, 0.18, 0.15, 0.1, 0.05, 0]

export default {
  tarmac: true,
  footway: 1.4,
  posts: [
    [0, 1, 67, 'lamp'],
    [0, -1, 38, 'pole'],
    [0, 1, 26, 'lamp'],
    [1, 1, 52, 'pole'],
    [1, 1, 30, 'lamp'],
    [1, 1, 78, 'pole'],
    [2, -1, 9, 'lamp'],
    [3, -1, 18, 'pole'],
    [3, -1, 50, 'lamp'],
  ],
  parking: [
    [0, 12, 1.7, 1],
    [0, 17.6, 1.7, 4],
    [0, 31, 1.7, 2],
    [0, 36.8, 1.7, 0],
    [0, 48, 1.7, 5],
    [0, 60, 1.7, 3],
    [1, 25, 1.7, 6],
    [1, 38, 1.7, 1],
    [1, 43.8, 1.7, 0],
    [1, 55, 1.7, 3],
    [1, 67, 1.7, 2],
    [1, 73, 1.7, 5],
    [3, 17.2, 1.17, 4],
    [3, 25.1, 1.12, 2],
    [3, 32.4, 1.12, 0],
    [3, 43.4, 1.8, 1],
    [3, 58, 1.8, 6],
  ],
  homes: [
    // 2, Ainsworth House. The free north end is a plain gable beside a small yard.
    {
      ...row,
      ...double,
      eaves: 5.4,
      ridge: 7.3,
      depth: 7.2,
      wall: 'gault:#a8996f',
      sides: 'gault:#a8996f',
      lintel: 'render:#c9ab6a',
      arch: 'flared',
      rear: [2.4, 3.2],
      yard: boards(15),
      homes: [
        [
          'w67665898',
          'C',
          {
            door: 3.9,
            paint: black,
            walls: { left: {} },
            stack: 'right',
            stackRows: 2,
            pots: 8,
            lower: [
              [0.17, 1, 1],
              [0.83, 1, 1],
            ],
            upperWindows: [
              [0.19, 0.95, 1],
              [0.5, 0.95, 1],
              [0.81, 0.95, 1],
            ],
          },
        ],
      ],
    },
    // 4 to 8, the tallest build of this end. 8 was a dairy shop once.
    {
      ...row,
      ...single,
      type: 'roundDoorRow',
      garden: 'paved',
      eaves: 5.7,
      ridge: 8.2,
      depth: 9.1,
      heads: [2.42, 5.2],
      tall: [1.7, 1.6],
      door: 0.8,
      arch: 'gauged',
      lintel: 'gault:#c0ac88',
      ring: 'gault:#c0ac88',
      yard: boards(15),
      homes: [
        [
          'w67665910',
          'R',
          { coat: 'painted:#eef0f0', paint: '#2d3a44', loft: ['box'], outrigger: back([0, 3.5], [2.5, 4.5]) },
        ],
        ['w67665892', 'R', { paint: '#6b2a2a', loft: ['box'], outrigger: back([1.5, 2.5], [0, 0]) }],
        ['w67665905', 'L', { paint: green, wall: 'gault:#a89774', outrigger: back([0, 0], [2, 5.5]) }],
      ],
    },
    // 10 stands alone, a little back.
    {
      ...row,
      ...double,
      edge: 3,
      eaves: 5.3,
      ridge: 7.5,
      depth: 7.1,
      rear: [4.2, 5],
      garden: 'wall',
      yard: boards(15),
      homes: [
        [
          'w37654917',
          'C',
          {
            door: 3.3,
            paint: navy,
            stack: 'both',
            lower: [
              [0.18, 1, 1],
              [0.82, 1, 1],
            ],
            upperWindows: [
              [0.18, 0.9, 1],
              [0.82, 0.9, 1],
            ],
          },
        ],
      ],
    },
    // 12 to 20, and 22 and 24 beyond a gap of 1 m.
    {
      ...row,
      ...single,
      eaves: 5.4,
      ridge: 7.2,
      depth: 7.6,
      // The front bends a little at 16.
      ridgeAt: 3.8,
      outrigger: false,
      yard: boards(13),
      homes: [
        ['w67665902', 'L', { ...double, paint: '#3c5a72', rear: [4.7, 5.4] }],
        ['w67665884', 'R', { paint: black, rear: [4.7, 5.4] }],
        ['w67665903', 'L', { coat: 'painted:#e8e1cc', paint: '#5d2430', rear: [2.4, 3], stack: 'none' }],
        ['w67665890', 'R', { paint: '#d9d8d0', rear: [2.4, 3] }],
        ['w67665908', 'L', { wall: sooty, paint: green, rear: [4.3, 5] }],
      ],
    },
    {
      ...row,
      ...single,
      eaves: 5.4,
      ridge: 7.2,
      depth: 7.6,
      outrigger: false,
      rear: [2.3, 2.9],
      yard: boards(10),
      homes: [
        ['w67665897', 'R', { coat: 'painted:#edeeea', paint: '#54707f' }],
        ['w67665885', 'L', { paint: '#7a2f27', wall: 'gault:#ab9a76', stack: 'none' }],
      ],
    },
    // 30 to 38 under a lower roof than 40 to 46.
    {
      ...row,
      ...single,
      eaves: 5.4,
      ridge: 7.25,
      depth: 7.4,
      rear: false,
      yard: boards(17),
      homes: [
        [
          'w37655516',
          'RLRLRRLRL',
          {
            at: [3.74, 7.48, 11.22, 14.96, 18.7, 22.1, 25.6, 29],
            outrigger: back([0, 4.5], [0, 4.5]),
            each: {
              0: { eaves: 5.1, ridge: 6.85, heads: [2.3, 4.78], paint: navy, stack: 'none' },
              1: {
                eaves: 5.1,
                ridge: 6.85,
                heads: [2.3, 4.78],
                paint: '#8a2f2b',
                stack: 'right',
                coat: 'painted:#e9e6da',
              },
              2: { eaves: 5.1, ridge: 6.85, heads: [2.3, 4.78], paint: '#6f8878', stack: 'right' },
              3: { eaves: 5.1, ridge: 6.85, heads: [2.3, 4.78], paint: black, stack: 'none', wall: sooty },
              4: {
                eaves: 5.1,
                ridge: 6.85,
                heads: [2.3, 4.78],
                paint: '#e4e2da',
                stack: 'none',
                loft: ['box'],
              },
              5: { paint: green, stack: 'right', coat: 'painted:#cfd0cb' },
              6: { paint: '#3d5f86', stack: 'right', wall: 'gault:#ab9a76' },
              7: { paint: '#4b3a2c', stack: 'right', wall: sooty },
              8: { paint: '#c9d3cf', stack: 'none', loft: ['box'], coat: 'painted:#ebe4d2' },
            },
          },
        ],
      ],
    },
    // 48 to 58, Orleans Terrace of 1877.
    {
      ...row,
      ...single,
      wall: clean,
      sides: clean,
      eaves: 5.8,
      ridge: 7.95,
      depth: 7.6,
      heads: [2.45, 5.3],
      tall: [1.65, 1.55],
      arch: 'scalloped',
      upperArch: 'flat',
      rear: false,
      yard: boards(21),
      homes: [['w37655518', 'RLRLRL', { each: orleans }]],
    },
    // 60 to 68 stand behind small front gardens.
    {
      ...row,
      ...double,
      ...ringed,
      keystone: true,
      eaves: 5.5,
      ridge: 7.4,
      depth: 7.6,
      rear: false,
      garden: 'wall',
      divider: 'wall',
      yard: boards(21),
      homes: [
        [
          'w37655519',
          'LLRLR',
          {
            each: {
              0: { coat: 'render:#ead9c6', paint: '#77876f', outrigger: back([3, 5.5], [0, 0]) },
              1: {
                wall: 'gault:#c6ab8c',
                ring: 'render:#46534f',
                imposts: '#46534f',
                lintel: 'render:#46534f',
                sill: '#46534f',
                paint: '#46534f',
                doorStyle: 'half',
                outrigger: back([0, 0], [3, 5]),
              },
              2: {
                paint: navy,
                stack: 'none',
                loft: ['box'],
                garden: 'hedge',
                outrigger: back([3, 6], [3.4, 6]),
              },
              3: { paint: '#6d2b2b', garden: 'hedge', outrigger: back([6, 6], [0, 2.5]) },
              4: { paint: green, stack: 'none', garden: 'privet', outrigger: back([0, 4], [5, 5]) },
            },
          },
        ],
      ],
    },
    // 70 and 72, Harley Cottage of 1871 with a timber bay.
    {
      ...row,
      ...double,
      ...ringed,
      eaves: 5.7,
      ridge: 7.7,
      depth: 7.6,
      rear: false,
      garden: 'wall',
      divider: 'wall',
      yard: boards(21),
      homes: [
        [
          'w134445335',
          'LR',
          {
            each: {
              0: {
                eaves: 5.3,
                ridge: 7.2,
                coat: 'painted:#e6ddc4',
                paint: '#5c6b55',
                outrigger: back([3, 3], [0, 0]),
              },
              1: {
                wall: 'gault:#7e6c4f',
                sides: 'gault:#7e6c4f',
                heads: [2.42, 5.3],
                paint: '#23499a',
                lower: [],
                bay: {
                  shape: 'canted',
                  storeys: 1,
                  wide: 2.2,
                  out: 0.65,
                  top: 'hip',
                  lights: 1,
                  paint: '#2c3a6b',
                  base: 'gault:#7e6c4f',
                },
                plaque: [0.46, 4.75, 0.45, 0.32],
                outrigger: back([0, 0], [3.4, 6]),
              },
            },
          },
        ],
      ],
    },
    // 80 to 108: five builds of about 1870 under nearly one roof.
    {
      ...row,
      ...double,
      ...ringed,
      edge: 3,
      wall: yellow,
      sides: yellow,
      eaves: 5.5,
      ridge: 7.5,
      depth: 7.6,
      rear: false,
      divider: 'wall',
      yard: boards(22),
      homes: [
        [
          'w134445338',
          'LRRLRLRLRLRLRLR',
          {
            each: Object.fromEntries(
              fall.map((d, i) => [i, { ...florence[i], heads: [2.42 - d, 5.05] as [number, number] }])
            ),
          },
        ],
      ],
    },
    // 110, Florence Villa on the corner of Hooper Street. Its door to this street is bricked up.
    {
      ...row,
      edge: 4,
      wall: 'gault:#85755a',
      sides: 'gault:#85755a',
      eaves: 6.6,
      ridge: 7.55,
      depth: 8.1,
      roof: 'hip',
      lintel: 'gault:#8f7d5f',
      arch: 'gauged',
      trim: '#ebe9e2',
      gutter: '#b9bab6',
      heads: [2.45, 5.6],
      tall: [1.75, 1.6],
      door: 0.8,
      doorStyle: 'none',
      stepColour: '#8a7a62',
      doorLintel: false,
      lower: [
        [0.17, 1, 1],
        [0.55, 1, 1],
      ],
      upperWindows: [
        [0.17, 0.95, 1],
        [0.55, 0.95, 1],
      ],
      rear: [5.9, 6.9],
      outrigger: false,
      stack: 'none',
      garden: 'hedge',
      walls: {
        right: {
          door: 0.62,
          lower: [
            [0.2, 1.05, 1],
            [0.86, 0.95, 1],
          ],
          upper: [
            [0.2, 0.95, 1],
            [0.78, 0.95, 1],
          ],
        },
      },
      homes: [['w37800285', 'R', { plaque: [0.62, 5.2, 0.6, 0.35] }]],
    },
  ],
} satisfies StreetStudy
