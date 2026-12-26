import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Catharine Street, north end: 127 to 165 on the west side, 126A to 164 on the
// east side with Zulu Cottages of 1898, and the garages behind them. South of 126
// see w23794291.ts. Left is south on the west side and north on the east side, so
// the even numbers run from the high one to the low one.
//
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019:
// eaves, ridges, chimneys, rooms behind the houses and boxes on the rear roofs. It
// lies 3 to 4 m east of the outlines here. The outlines of 126A to 148 and of 127
// to 141 are up to half a metre too narrow for each home, so the rooms behind were
// counted from chimney to chimney and not taken by position.
// Seen in photographs:
//   https://www.geograph.org.uk/photo/6435643 (7 April 2020), 153 to 131 and the
//   flank of 148 to 134 from the north
//   https://capturingcambridge.org/romsey/catharine-street/140-catharine-street-zulu-cottages/
//   and 146 on the same site (16 June 2020), 148 to 128 closely, 150 and the south
//   gable of 154 behind the trees
// Estimated: 126A to 126D, the windows and finishes of 154 to 165, every colour of
// a door from 127 to 145, and the box on 145, which stood in scaffolding in 2020.
/** Board fences round the gardens, which meet those of the next street half way. Their lines are estimates. */
const plot = (deep: number): HomeChange['yard'] => ({ deep, kind: 'fence', gate: 'none' })

const white = 'render:#efede6'
const pale = 'gault:#c5b892',
  brown = 'gault:#a39678',
  sooty = 'gault:#928872',
  yellow = 'gault:#bfa87c'
const red = 'brick:#8e5140'
type Row = NonNullable<StreetStudy['homes']>[number]

/** 127 to 153: red courses between white flat heads, and a cogged red cornice. */
const banded = {
  type: 'bandedRow',
  wall: pale,
  sides: pale,
  lintel: white,
  sill: '#eceae3',
  frame: '#f1efe9',
  gutter: '#26282a',
  band: red,
  bandHigh: 0.15,
  bandOn: 'front',
  dentil: red,
  cogged: 'eaves',
  door: 0.72,
  stackRows: 1,
  stackWall: 'gault:#a8976f',
} satisfies Partial<Row>
/** Two-storey room against the party wall and a scullery behind it, in the outline of 143 to 153. */
const behind = (left: number, right: number, two: number, one: number): Row['add'] => [
  { at: [left, right, 7.2, 7.2 + two], wing: [4.7, 5.6, 'shed'] },
  { at: [left, right, 7.2 + two, 7.2 + two + one], wing: [2.3, 3, 'lean'] },
]
/** 126A to 132: red arches over door and window, flat white heads upstairs, thin courses in pairs. */
const thin = {
  type: 'bandedRow',
  edge: 2,
  wall: brown,
  sides: brown,
  arch: 'segment',
  lintel: red,
  upperArch: 'flat',
  upperLintel: white,
  reveals: '#efede6',
  sill: '#e9e7df',
  frame: '#efede6',
  gutter: '#26282a',
  band: red,
  bandAt: [2.45, 2.61, 3.36, 4.96, 5.11],
  bandHigh: 0.075,
  bandOn: 'front',
  dentil: brown,
  cogged: 'none',
  heads: [2.42, 4.86],
  tall: [1.65, 1.4],
  door: 0.62,
  lower: [[0.67, 1.2, 2]],
  upperWindows: [
    [0.24, 0.66, 1],
    [0.73, 0.66, 1],
  ],
  stackRows: 1,
  pots: 5,
} satisfies Partial<Row>
/**
 * Zulu Cottages: one sash over another, the lower ones under white arches, the upper ones under a flat
 * head at the gutter. The stacks stand over the back rooms.
 */
const zulu = {
  type: 'plainRow',
  edge: 2,
  wall: brown,
  sides: brown,
  arch: 'segment',
  lintel: 'painted:#e9e7df',
  upperArch: 'flat',
  sill: '#e6e4dc',
  frame: '#efede6',
  gutter: '#26282a',
  heads: [2.3, 4.85],
  tall: [1.6, 1.45],
  door: 0.62,
  lower: [[0.6, 0.86, 1]],
  upperWindows: [[0.48, 0.88, 1]],
  stackRows: 1,
  pots: 6,
} satisfies Partial<Row>
/** 150 to 165: pairs of the 1930s in buff gault under brown tiles. */
const pair = {
  type: 'councilPlain',
  roof: 'gable',
  wall: 'gault:#b9a67c',
  cover: 'plain:#5d4a3f',
  crest: '#6a4a3c',
  gutter: '#26282a',
  frame: '#f0efea',
  sill: '#c9bfa6',
  porch: 'hood',
  hood: 'plain:#8c4a37',
  doorStyle: 'half',
  lower: [[0.67, 1.75, 3]],
  upperWindows: [
    [0.3, 1.5, 3],
    [0.8, 0.65, 1],
  ],
  heads: [2.3, 4.75],
  stackWall: 'gault:#a8966e',
  pots: 2,
} satisfies Partial<Row>
/** Kitchen on one floor behind a home of the 1930s. */
const kitchen = (one: number, side: 'left' | 'right' | 'both', wide?: number) =>
  ({ one, side, wide, low: 2.85, lowRoof: 'flat' }) as const

export default {
  tarmac: true,
  homes: [
    // 127 to 141. Boxes stand on the rear roofs of 139 and 141.
    {
      ...banded,
      edge: 0,
      eaves: 5.4,
      ridge: 7.75,
      depth: 7.2,
      yard: plot(18.4),
      bandAt: [0.8, 2.6, 3.4, 4.85],
      heads: [2.55, 4.83],
      tall: [1.68, 1.35],
      lower: [[0.67, 1.1, 2]],
      upperWindows: [
        [0.24, 0.6, 1],
        [0.72, 0.6, 1],
      ],
      pots: 4,
      homes: [
        ['w133643339', 'R', { paint: '#26384d', outrigger: { two: 4.2, one: 1.2 } }],
        ['w430813385', 'L', { wall: 'gault:#b5a47c', paint: '#e9e8e3', outrigger: { two: 4.2, one: 1.2 } }],
        ['w430813390', 'R', { coat: 'painted:#dfe0de', paint: '#5d7484', outrigger: { two: 4.3, one: 1 } }],
        ['w430813398', 'L', { paint: '#7c2528', outrigger: { two: 4.4, one: 1.8 } }],
        ['w430813411', 'R', { wall: 'gault:#b5a47c', paint: '#1e2023', outrigger: { two: 4.2, one: 3.4 } }],
        ['w430813422', 'L', { paint: '#e9e8e3', outrigger: { two: 4, one: 1.4 } }],
        ['w430813431', 'R', { paint: '#2b4537', loft: ['box'], outrigger: { two: 4, one: 3.2 } }],
        [
          'w430813440',
          'L',
          { wall: 'gault:#b5a47c', paint: '#e9e8e3', loft: ['box'], outrigger: { two: 4.2, one: 3.4 } },
        ],
      ],
    },
    // 143 to 153. The outlines take in the rooms behind, which stand in pairs. No
    // course runs round the blank gable of 153.
    {
      ...banded,
      eaves: 5.6,
      ridge: 8,
      depth: 7.2,
      yard: plot(17.8),
      rear: false,
      bandAt: [0.86, 2.68, 3.52, 5.05],
      heads: [2.62, 5.02],
      tall: [1.72, 1.42],
      lower: [[0.67, 1.25, 2]],
      upperWindows: [
        [0.24, 0.68, 1],
        [0.72, 0.68, 1],
      ],
      pots: 4,
      paint: '#e9e8e3',
      homes: [
        ['w133643310', 'R', { edge: 2, loft: ['box'], add: behind(1.05, 4.1, 3.2, 3.2) }],
        ['w430813445', 'L', { edge: 0, loft: ['box'], add: behind(0, 3.2, 3.2, 2.2) }],
        ['w430813449', 'R', { edge: 4, paint: '#5d7484', add: behind(1.15, 3.9, 2.9, 2.1) }],
        ['w430813453', 'L', { edge: 0, loft: ['box'], stack: 'far', add: behind(0, 2.9, 3.2, 3.4) }],
        ['w430813458', 'R', { edge: 2, add: behind(1.6, 4.4, 3, 2.4) }],
        ['w430813460', 'L', { edge: 0, add: behind(0, 3.4, 3.4, 3.2) }],
      ],
    },
    // 126D, 126C and 126B, the only homes of the terraces with front gardens.
    {
      type: 'flatFront',
      edge: 2,
      eaves: 5.2,
      ridge: 7.75,
      depth: 8,
      yard: plot(19),
      wall: 'gault:#b3a27a',
      sides: 'gault:#a3936f',
      gutter: '#26282a',
      frame: '#efede6',
      glazing: 'mixed',
      thrift: true,
      arch: 'gauged',
      lintel: 'gault:#a8966e',
      heads: [2.3, 4.75],
      tall: [1.35, 1.2],
      lower: [[0.67, 1.4, 2]],
      upperWindows: [
        [0.27, 1, 2],
        [0.74, 0.95, 1],
      ],
      footway: 5.25,
      garden: 'wall',
      divider: 'wall',
      gardenWall: 'gault:#a3936f',
      stack: 'far',
      stackRows: 1,
      pots: 3,
      homes: [
        ['w133636148', 'R', { paint: '#26384d', outrigger: { two: 4.4, one: 1.2, eaves: 4.9, ridge: 6.2 } }],
        [
          'w430813378',
          'L',
          { wall: 'gault:#aa9a72', paint: '#e9e8e3', outrigger: { two: 4.4, eaves: 4.9, ridge: 6.2 } },
        ],
        [
          'w430813379',
          'R',
          { paint: '#7c2528', loft: ['box'], outrigger: { two: 4.4, one: 1.4, eaves: 4.9, ridge: 6.2 } },
        ],
      ],
    },
    // 132 to 126A. Their verge stands above the roof of 134. 132 has a box on its
    // rear roof and shares a tall back room with 130.
    {
      ...thin,
      eaves: 5.45,
      ridge: 8.2,
      depth: 6.95,
      yard: plot(19.8),
      homes: [
        [
          'w430813393',
          'R',
          {
            paint: '#1e2023',
            loft: ['box', 'light'],
            outrigger: { two: 4.2, one: 1.4, eaves: 5.2, ridge: 6.7 },
          },
        ],
        ['w430813389', 'L', { paint: '#24382f', outrigger: { two: 4.2, one: 1.2, eaves: 5.2, ridge: 6.7 } }],
        ['w430813382', 'R', { wall: sooty, paint: '#26384d', outrigger: { two: 4.6, one: 1.2, ridge: 6.4 } }],
        ['w133636147', 'L', { paint: '#7c2528', outrigger: { two: 4.6, one: 1, ridge: 6.4 } }],
      ],
    },
    // 148 to 142, the north half of Zulu Cottages. The front of 148 has no door, so it
    // has one in its gable.
    {
      ...zulu,
      eaves: 5.3,
      ridge: 7.82,
      depth: 6.95,
      yard: plot(19.8),
      homes: [
        [
          'w430813450',
          'L',
          {
            coat: 'painted:#c9e0d8',
            sides: brown,
            glazing: 'top',
            doorStyle: 'none',
            walls: { left: { door: 0.42 } },
            paint: '#e9e8e3',
            outrigger: { two: 4.2, one: 4.6, side: 'both', low: 2.7, lowRoof: 'flat' },
          },
        ],
        [
          'w430813446',
          'R',
          {
            coat: 'painted:#ecebe7',
            glazing: 'top',
            door: 0.85,
            paint: '#27407f',
            porch: 'recess',
            doorStyle: 'half',
            outrigger: { side: 'far', two: 3.8, one: 1 },
          },
        ],
        [
          'w430813443',
          'L',
          { paint: '#e9e8e3', doorStyle: 'tall', outrigger: { side: 'far', two: 3.8, one: 1.2 } },
        ],
        [
          'w430813441',
          'R',
          {
            wall: sooty,
            paint: '#1c1d20',
            glazing: 'sash',
            reveals: '#e9e7df',
            outrigger: { side: 'far', two: 3.6, one: 1.4 },
          },
        ],
      ],
    },
    // 140 to 134 under a roof one course higher, as the gutter and the ridge show. The
    // covered way of 140 stands beside its door. places/catharineEnd.ts hangs the name
    // plate over it.
    {
      ...zulu,
      eaves: 5.42,
      ridge: 7.97,
      depth: 6.95,
      yard: plot(19.8),
      homes: [
        [
          'w430813437',
          'L',
          {
            wall: yellow,
            lintel: 'gault:#a08c66',
            passage: [0.12, 0.74, 'arch'],
            door: 1.56,
            paint: '#8d3b2c',
            lower: [[0.69, 0.95, 1]],
            upperWindows: [
              [0.37, 0.8, 1],
              [0.69, 0.8, 1],
            ],
            panes: [2, 1],
            outrigger: { side: 'far', two: 3.6, one: 1 },
          },
        ],
        [
          'w430813426',
          'R',
          {
            wall: 'gault:#ab9a70',
            paint: '#24483c',
            reveals: '#e9e7df',
            outrigger: { side: 'far', two: 3.9, one: 1.3 },
          },
        ],
        [
          'w430813415',
          'L',
          {
            wall: 'gault:#ab9a70',
            paint: '#2c211c',
            reveals: '#e9e7df',
            outrigger: { side: 'far', two: 3.6, one: 1 },
          },
        ],
        [
          'w430813403',
          'R',
          {
            wall: sooty,
            lintel: 'gault:#8a7a59',
            sill: '#8a6d4c',
            frame: '#d9d3c6',
            paint: '#5b2f25',
            outrigger: { side: 'far', two: 3.9, one: 1.3 },
          },
        ],
      ],
    },
    // 155 and 157.
    {
      ...pair,
      edge: 0,
      eaves: 5.1,
      ridge: 7.7,
      depth: 7.4,
      yard: plot(15),
      homes: [
        [
          'w133643312',
          'R',
          {
            paint: '#26384d',
            // The hedge stands behind the planted corner of the street.
            footway: 7.7,
            crossing: 4.5,
            garden: 'hedge',
            outrigger: { ...kitchen(1.4, 'both'), lowRoof: 'lean', low: 2.4 },
          },
        ],
        ['w430376278', 'L', { paint: '#e9e8e3', garden: 'open', drive: 'side', outrigger: false }],
      ],
    },
    // 159 and 161 behind a clipped hedge.
    {
      ...pair,
      edge: 0,
      eaves: 5.15,
      ridge: 7.95,
      depth: 7.7,
      garden: 'hedge',
      wall: 'gault:#b3a078',
      homes: [
        [
          'w133643316',
          'R',
          {
            paint: '#e9e8e3',
            drive: 'none',
            outrigger: { one: 1.6, side: 'right', wide: 3.6, low: 2.4 },
          },
        ],
        [
          'w430376287',
          'L',
          { paint: '#5b3a28', drive: 'side', outrigger: { one: 1.4, side: 'left', wide: 3.5, low: 2.4 } },
        ],
      ],
    },
    // 163 and 165.
    {
      ...pair,
      edge: 1,
      eaves: 5.05,
      ridge: 7.75,
      depth: 7.9,
      homes: [
        [
          'w133643323',
          'R',
          { paint: '#7c2528', garden: 'wall', drive: 'front', outrigger: kitchen(4.2, 'right', 3.1) },
        ],
        [
          'w430376293',
          'L',
          {
            paint: '#e9e8e3',
            garden: 'hedge',
            // The street bends towards the hedge here.
            footway: 5.5,
            wall: 'gault:#bfad83',
            outrigger: kitchen(4.2, 'left', 2.6),
          },
        ],
      ],
    },
    // 152 and 150. 150 has a new timber porch beside its front.
    {
      ...pair,
      edge: 2,
      eaves: 5.05,
      ridge: 7.75,
      depth: 6.9,
      yard: plot(13.4),
      homes: [
        ['w430376271', 'R', { paint: '#e9e8e3', garden: 'hedge', outrigger: kitchen(4.4, 'right', 3) }],
        [
          'w133636155',
          'L',
          { paint: '#2b4537', garden: 'open', drive: 'front', outrigger: kitchen(4.5, 'left', 3.5) },
        ],
      ],
    },
    // 156 and 154. A box on the rear roof of 156.
    {
      ...pair,
      edge: 2,
      eaves: 5.1,
      ridge: 7.9,
      depth: 8,
      wall: 'gault:#b3a078',
      homes: [
        [
          'w430376276',
          'R',
          { paint: '#26384d', garden: 'hedge', loft: ['box'], outrigger: kitchen(3.8, 'both') },
        ],
        [
          'w133636151',
          'L',
          { paint: '#e9e8e3', garden: 'open', drive: 'side', outrigger: kitchen(3.8, 'left', 3) },
        ],
      ],
    },
    // 160 and 158.
    {
      ...pair,
      edge: 3,
      eaves: 5.05,
      ridge: 7.85,
      depth: 7.5,
      homes: [
        [
          'w430376285',
          'R',
          { paint: '#7c2528', garden: 'wall', drive: 'front', outrigger: kitchen(1.8, 'right', 3.2) },
        ],
        [
          'w133636163',
          'L',
          { paint: '#e9e8e3', garden: 'wall', drive: 'side', outrigger: kitchen(3.9, 'both') },
        ],
      ],
    },
    // 164 and 162, the only pair with hipped ends and one chimney in the middle.
    {
      ...pair,
      edge: 3,
      roof: 'hip',
      eaves: 5.2,
      ridge: 7.95,
      depth: 7.5,
      stack: 'door',
      pots: 4,
      homes: [
        [
          'w430376291',
          'R',
          {
            paint: '#2b4537',
            garden: 'wall',
            drive: 'side',
            add: [{ at: [-3.2, 0, 4.6, 9.2], wing: { eaves: 2.75, garage: true } }],
            outrigger: kitchen(2, 'both'),
          },
        ],
        ['w133636136', 'L', { paint: '#e9e8e3', garden: 'hedge', outrigger: kitchen(3.8, 'left', 3) }],
      ],
    },
    // Garages and sheds behind them.
    {
      type: 'garage',
      wall: 'gault:#ab9a74',
      cover: 'concrete:#6a5a4e',
      homes: [
        ['w1387835789', 'C', { edge: 0, eaves: 2.8, ridge: 3.8, ridges: 'each', cover: 'felt:#5a5753' }],
        ['w1387835793', 'C', { edge: 3, eaves: 2.1, ridge: 3.3 }],
        ['w1387835794', 'C', { edge: 2, eaves: 2.1, ridge: 3.4, roof: 'hip' }],
        ['w1387835812', 'C', { edge: 0, eaves: 2.1, ridge: 3.1, cover: 'felt:#5a5753' }],
        ['w1387835805', 'C', { edge: 3, eaves: 2.35, ridge: 3.4, roof: 'hip' }],
      ],
    },
    {
      type: 'shed',
      homes: [
        ['w1387835792', 'C', { edge: 1, eaves: 1.9, ridge: 3.1, ridges: 'each' }],
        ['w1387835802', 'C', { edge: 1, eaves: 2.05, ridge: 2.1 }],
        ['w1387835809', 'C', { edge: 0, eaves: 2.1, ridge: 2.5 }],
      ],
    },
  ],
} satisfies StreetStudy
