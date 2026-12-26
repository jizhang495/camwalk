import type { Finish, HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cowper Road. The north half has the hipped pairs of Lichfield Road without the
// little gables, the south half gault terraces under slate with red bays.
//
// Measured in the Environment Agency survey flown on 11 December 2019: eaves,
// ridges, hips and gables, chimneys, box dormers and the rooms behind.
// Seen in Geograph views by John Sutton, matched by the place in the row:
// Pairs: 5238110 (December 2016), 7184539 (May 2022), 7375109 (January 2023),
// 7664461 (December 2023), 7956534 (January 2025), 8159240 (September 2025, new
// tarmac on the footways), 3720427, 4786320, 7045565 and 8339344 (June 2026).
// Terraces: 5219582 (December 2016), 8172621 (October 2025, the cleaned front of
// 39), 8185245 (November 2025, 46 and 48), 8181566, 6925168, 7425089, 8217976,
// 8233661 and 7085672. The white block beside 56a: 5605115, 7340662, 7656936.
// Pages: https://www.geograph.org.uk/photo/<number>
//
// Estimates: brick and tile tints, most door colours, the doors of the terraces
// between the few seen ones (they follow the pairs of chimneys), the front
// gardens of 24 to 38 and 25 to 35, rear windows, the length of the back gardens,
// and the inside of the car port. Numbers in the comments are partly counted.
const brick = 'brick:#84604f'
const white = 'render:#eceae1'
const pebbles = 'dash:#b5a68a'

const pair = {
  type: 'baySemi',
  wall: brick,
  upper: brick,
  sides: brick,
  quoins: false,
  cover: 'plain:#5a4a40',
  crest: '#6b5145',
  stack: 'far',
  stackWall: 'brick:#7c5a4b',
  stackBand: 'brick:#7c5a4b',
  pots: 4,
  // Runs in to the door over the floor of the porch.
  stepColour: '#8e4a38',
  upperWindows: [[0.17, 0.75, 1]],
  screen: 'some',
  divider: 'fence',
  gardenWall: 'brick:#8a6352',
  bins: false,
} satisfies HomeChange & { type: HomeRow['type'] }
const flat = (apron: Finish): HomeChange => ({ bay: { base: brick, apron } })
type Add = NonNullable<HomeChange['add']>[number]
// Low room behind the house, leaning on it.
const behind = (left: number, right: number, from: number, deep: number): Add => ({
  at: [left, right, from, from + deep],
  wing: [2.4, 3, 'lean'],
})
// The same with a flat roof.
const room = (left: number, right: number, from: number, to: number, high = 2.9): Add => ({
  at: [left, right, from, to],
  wing: high,
})
// Close-boarded fences behind the houses.
type Fences = NonNullable<HomeChange['fences']>
const boards = '#857a69'
const back = (end: number, right: number, left?: number, from = 8.4): Fences => {
  const across: Fences[number] = ['fence', [left ?? 0, end], [right, end], 1.8, boards]
  if (left === undefined) return [across]
  return [
    ['fence', [left, from], [left, end], 1.8, boards],
    ['fence', [right, from], [right, end], 1.8, boards],
    across,
  ]
}
// The east side has plain door heads, some with a small window at the outer end.
const plainDoor = { porch: 'none', doorStyle: 'half', paint: '#e9e8e2' } satisfies HomeChange
const besideWindow = { door: 1.62, lower: [[0.1, 0.5, 1, 2.05, 0.8]] } satisfies HomeChange

const gault = 'gault:#a99a74'
const red = 'brick:#a0604a'
const stone = 'render:#e4ddcb'
const board = '#eeece4'
/** Two sashes with a pale post between them upstairs, a red bay under a slate hood. */
const terrace = {
  type: 'redBayRow',
  eaves: 5.35,
  ridge: 7.5,
  cover: 'slate:#5f6468',
  wall: gault,
  stackWall: 'gault:#8f8264',
  potColour: '#a4513a',
  arch: 'flat',
  lintel: stone,
  sill: '#ded8c9',
  heads: [2.45, 4.88],
  tall: [1.7, 1.75],
  upperWindows: [[0.72, 1.45, 2]],
  band: red,
  bandAt: [2.98],
  bay: { wide: 2.05, brick: red, base: red, fascia: board, paint: board },
  gardenWall: 'gault:#a3926b',
  divider: 'wall',
  rear: [4.7, 5.9, 'gable'],
  outrigger: false,
} satisfies HomeChange & { type: HomeRow['type'] }
/** Boarded back gardens of the east side, as far as the footpath behind them. */
const garden = { yard: { deep: 31.5, kind: 'fence', gate: 'right' } } satisfies HomeChange
/** Those of the west side reach the hedge which the survey shows behind them. */
const longGarden = { yard: { deep: 30, kind: 'fence', gate: 'none' } } satisfies HomeChange
/** White board from the bay to the party wall over the door. */
const boarded = { doorHead: 'render:#eeece4' } satisfies HomeChange
/** The two decorated blocks: single sashes in red brick, a deeper red course and a gault foot of the bay. */
const decorated = {
  arch: 'segment',
  lintel: red,
  jambs: red,
  bandHigh: 0.22,
  upperWindows: [
    [0.56, 0.62, 1],
    [0.85, 0.62, 1],
  ],
  bay: { wide: 2.05, brick: red, base: gault, fascia: board, paint: board, camber: true },
} satisfies HomeChange
/** Half of a two-storey wing which the map leaves out. */
const wing = (left: number, right: number, to: number): Add => ({
  at: [left, right, 7.5, to],
  wing: [4.7, 5.9, 'shed'],
})
const none = { front: {}, left: {}, right: {}, rear: {} }

export default {
  tarmac: true,
  footway: 1.9,
  // Timber poles on the west side, lamps on the east side. Read off against the
  // houses in the views, to a few metres.
  posts: [
    [0, 1, 34, 'pole'],
    [0, 1, 76, 'pole'],
    [0, 1, 122.5, 'pole'],
    [0, 1, 162, 'pole'],
    [0, 1, 204, 'pole'],
    [0, -1, 71.5, 'lamp'],
    [0, -1, 143, 'lamp'],
    [0, -1, 175, 'limit'],
    [0, -1, 214, 'lamp'],
  ],
  // Nose to tail on both sides of the terraces in every view, a few beside the
  // pairs. Their places are examples.
  parking: [
    [0, 50, 2.85, 2],
    [0, 62.5, 2.85, 5],
    [0, 74, 2.85, 0],
    [0, 98.5, 2.85, 3],
    [0, 104.5, 2.85, 6],
    [0, 127.2, 2.85, 4],
    [0, 132.9, 2.85, 1],
    [0, 138.8, 2.85, 0],
    [0, 144.4, 2.85, 5],
    [0, 150.3, 2.85, 2],
    [0, 156, 2.85, 6],
    [0, 167.6, 2.85, 3],
    [0, 173.2, 2.85, 1],
    [0, 179.1, 2.85, 4],
    [0, 184.8, 2.85, 0],
    [0, 196.4, 2.85, 2],
    [0, 202.2, 2.85, 5],
    [0, 207.9, 2.85, 6],
    [0, 219.5, 2.85, 1],
    [0, 225.2, 2.85, 3],
    [0, 236.8, 2.85, 0],
    [0, 242.6, 2.85, 4],
    [0, 48, -2.85, 6],
    [0, 77.5, -2.85, 1],
    [0, 83.5, -2.85, 4],
    [0, 119, -2.85, 3],
    [0, 124.8, -2.85, 0],
    [0, 130.6, -2.85, 5],
    [0, 136.4, -2.85, 2],
    [0, 148, -2.85, 6],
    [0, 153.8, -2.85, 0],
    [0, 159.4, -2.85, 1],
    [0, 165.3, -2.85, 4],
    [0, 171, -2.85, 2],
    [0, 182.6, -2.85, 5],
    [0, 188.3, -2.85, 3],
    [0, 194.2, -2.85, 0],
    [0, 205.6, -2.85, 6],
    [0, 211.4, -2.85, 1],
    [0, 217.2, -2.85, 2],
    [0, 228.8, -2.85, 4],
    [0, 234.5, -2.85, 0],
    [0, 240.4, -2.85, 5],
  ],
  homes: [
    // West side, from the north. The lower number stands on the left.
    // 72 and 74.
    {
      ...pair,
      edge: 0,
      eaves: 5.4,
      ridge: 7.85,
      depth: 7.6,
      homes: [
        [
          'w171781657',
          'L',
          { fences: back(22, 5.7, -2.1), ...flat(white), glazing: 'bars', garden: 'privet', drive: 'none' },
        ],
        [
          'w171781637',
          'R',
          {
            fences: back(22, 7.2),
            ...flat(pebbles),
            paint: '#e9e8e2',
            garden: 'wall',
            drive: 'front',
            paving: 'gravel',
          },
        ],
      ],
    },
    // 68 and 70, with the dark red garage towards 66.
    {
      ...pair,
      edge: 0,
      eaves: 5.35,
      ridge: 7.9,
      depth: 7.9,
      homes: [
        [
          'w171781640',
          'L',
          {
            fences: back(22, 6.3, -2.6, 9),
            ...flat(white),
            add: [
              { at: [-2.5, 0, 1.6, 8.8], wing: { eaves: 2.45, garage: true, paint: '#6e2524' } },
              behind(0.9, 5.3, 7.9, 2),
            ],
            garden: 'picket',
            drive: 'side',
            paving: 'block',
          },
        ],
        [
          'w171781671',
          'R',
          {
            fences: back(22, 7.7),
            ...flat(white),
            add: [behind(2, 5.5, 7.9, 1.4)],
            garden: 'rail',
            drive: 'none',
          },
        ],
      ],
    },
    // 64 and 66. The view 7184539 shows their panels and the red wall with roses.
    {
      ...pair,
      edge: 0,
      eaves: 5.35,
      ridge: 7.85,
      depth: 7.3,
      homes: [
        [
          'w171781682',
          'L',
          {
            fences: back(22, 5.9, -1.9, 9),
            ...flat(pebbles),
            add: [behind(0.3, 5.7, 7.3, 1.6)],
            garden: 'wall',
            piers: 'cap',
            drive: 'side',
            paving: 'concrete',
          },
        ],
        [
          'w171781681',
          'R',
          {
            fences: back(22, 6.6),
            ...flat(white),
            add: [behind(0.3, 5.1, 7.3, 1.8)],
            garden: 'wall',
            drive: 'front',
            paving: 'tarmac',
          },
        ],
      ],
    },
    // 60 and 62.
    {
      ...pair,
      edge: 0,
      eaves: 5.35,
      ridge: 7.85,
      depth: 7.5,
      homes: [
        [
          'w171781652',
          'L',
          {
            fences: back(22, 6, -2.1),
            ...flat(pebbles),
            add: [behind(0.2, 2.8, 7.5, 1.2)],
            garden: 'wall',
            drive: 'front',
            paving: 'concrete',
          },
        ],
        [
          'w171781647',
          'R',
          {
            fences: back(22, 8),
            ...flat(white),
            paint: '#24392f',
            add: [behind(0.3, 5.7, 7.5, 1.5)],
            garden: 'privet',
            drive: 'none',
          },
        ],
      ],
    },
    // 56a, 56 and 58 under one roof. The big window of 56a may be a garage door.
    {
      ...pair,
      edge: 0,
      eaves: 5.35,
      ridge: 7.75,
      depth: 7.6,
      roof: ['gable', 'hip'],
      homes: [
        [
          'w171781676',
          'L',
          {
            bay: false,
            stack: 'none',
            ...plainDoor,
            upperWindows: [
              [0.3, 1.7, 3],
              [0.76, 1, 2],
            ],
            lower: [[0.62, 2.3, 3, 2.25, 1.75]],
            walls: { left: { lower: [], upper: [] } },
            add: [room(0, 3.2, 7.6, 10.2, 5.1), room(3.2, 5, 7.6, 12.6), room(0, 3.2, 10.2, 12.6, 2.6)],
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
          },
        ],
        [
          'w171781687',
          'R',
          {
            fences: back(22, 4.5),
            ...flat(white),
            door: 0.85,
            porch: 'none',
            stack: 'none',
            upperWindows: [[0.2, 0.75, 1]],
            add: [room(0, 4.4, 7.6, 12.6, 2.8)],
            garden: 'wall',
            piers: 'cap',
            drive: 'none',
          },
        ],
        [
          'w171781650',
          'R',
          {
            fences: back(22, 7.4),
            ...flat(white),
            add: [room(0, 5.1, 7.6, 12.6, 2.8)],
            garden: 'beds',
            drive: 'front',
            paving: 'block',
          },
        ],
      ],
    },
    // East side, from the north. The higher number stands on the left.
    // 75 and 73. The panel of 75 is dark grey with a daisy, which is left out.
    {
      ...pair,
      ...plainDoor,
      edge: 2,
      eaves: 5.3,
      ridge: 7.7,
      depth: 8.3,
      homes: [
        [
          'w171781642',
          'L',
          {
            fences: back(22, 6.3, -0.9, 8.6),
            ...flat('render:#50535a'),
            add: [behind(0.9, 3.2, 8.3, 0.9)],
            garden: 'open',
            drive: 'full',
            paving: 'block',
          },
        ],
        [
          'w171781651',
          'R',
          {
            fences: back(22, 7),
            ...flat(white),
            add: [room(3.3, 6, 8.3, 10.4)],
            garden: 'open',
            drive: 'full',
            paving: 'concrete',
          },
        ],
      ],
    },
    // 71 and 69, with the loft of 69 built after the survey had seen its box.
    {
      ...pair,
      ...plainDoor,
      eaves: 5.3,
      ridge: 7.8,
      depth: 8.2,
      homes: [
        [
          'w171781661',
          'L',
          {
            fences: back(22, 6.4, -1, 11),
            edge: 2,
            ...flat(white),
            ...besideWindow,
            add: [room(0.2, 6.2, 8.2, 10.5)],
            garden: 'wall',
            drive: 'front',
            paving: 'concrete',
          },
        ],
        [
          'w171781659',
          'R',
          {
            fences: back(22, 6.9),
            edge: 4,
            ...flat(white),
            roof: ['hip', 'gable'],
            loft: ['box'],
            roofLights: [0.3, 0.72],
            rear: [4.9, 5.6, 'hip'],
            add: [room(0.2, 3.1, 8.2, 10.3, 3)],
            garden: 'wall',
            piers: 'cap',
            drive: 'none',
          },
        ],
      ],
    },
    // 67 and 65.
    {
      ...pair,
      ...plainDoor,
      edge: 2,
      eaves: 5.35,
      ridge: 7.75,
      depth: 8.4,
      homes: [
        [
          'w171781692',
          'L',
          {
            fences: back(22, 6.2, -1, 12.6),
            ...flat(white),
            roof: ['gable', 'hip'],
            loft: ['box'],
            roofLights: [0.24, 0.42, 0.72],
            add: [room(0.2, 5.4, 8.4, 12.4, 3.2)],
            garden: 'privet',
            drive: 'front',
            paving: 'gravel',
          },
        ],
        ['w171781649', 'R', { fences: back(22, 6.9), ...flat(white), garden: 'wall', drive: 'none' }],
      ],
    },
    // 63 and 61. The black tiled porch of 61 is newer than the survey.
    {
      ...pair,
      ...plainDoor,
      edge: 2,
      eaves: 5.3,
      ridge: 7.7,
      depth: 8.2,
      homes: [
        [
          'w171781643',
          'L',
          {
            fences: back(22, 6.5, -1),
            ...flat(pebbles),
            ...besideWindow,
            garden: 'open',
            drive: 'full',
            paving: 'concrete',
          },
        ],
        [
          'w171781644',
          'R',
          {
            fences: back(22, 6.7),
            ...flat(white),
            porch: 'lean',
            porchSize: [2.4, 1.3],
            porchFoot: 'both',
            porchBase: brick,
            hood: 'plain:#3d3c3e',
            add: [room(0.2, 5.5, 8.2, 11, 3)],
            garden: 'open',
            drive: 'full',
            paving: 'block',
          },
        ],
      ],
    },
    // 59 and 57. The public footpath to the back of the gardens runs beside 57.
    {
      ...pair,
      ...plainDoor,
      eaves: 5.3,
      ridge: 7.7,
      depth: 8.3,
      glazing: 'bars',
      homes: [
        [
          'w171781663',
          'L',
          {
            fences: back(22, 6.2, -1, 11),
            edge: 2,
            ...flat(pebbles),
            add: [{ at: [0.2, 4.6, 8.3, 10.6], wing: [4.9, 6.1, 'hip'] }],
            garden: 'beds',
            drive: 'front',
            paving: 'gravel',
          },
        ],
        [
          'w171781664',
          'R',
          {
            edge: 4,
            ...flat(white),
            paint: '#28344c',
            rear: [4.9, 5.7, 'hip'],
            add: [room(0.2, 3, 8.3, 10.4, 3)],
            fences: [
              ['fence', [6.35, 11.6], [6.35, 22], 1.8, boards],
              ['fence', [0, 22], [6.35, 22], 1.8, boards],
            ],
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
          },
        ],
      ],
    },
    // Two garages at the end of the high wall of 36 Lichfield Road.
    {
      type: 'garage',
      eaves: 2.4,
      ridge: 2.4,
      wall: brick,
      paint: '#75857f',
      homes: [['w172664193', 'LL', { edge: 2 }]],
    },
    // Terraces of the east side, from the north: 55, 53, 51 and 49.
    {
      ...terrace,
      ...decorated,
      ...garden,
      edge: 2,
      depth: 7.45,
      outrigger: { two: 4.4, one: 0, wide: 2.7, eaves: 4.7, ridge: 5.9, roof: 'shed' },
      homes: [
        [
          'w171781689',
          'RLRL',
          {
            each: {
              // White glazed porch along the front and brown boards below the window.
              0: {
                yard: false,
                // Clear of the public footpath along the end wall.
                fences: [
                  ['fence', [0.65, 7.6], [0.65, 37.9], 1.75, boards],
                  ['fence', [0.65, 37.9], [4.05, 37.9], 1.75, boards],
                ],
                bay: false,
                jambs: gault,
                lintel: gault,
                doorStyle: 'none',
                upperWindows: [[0.55, 1.3, 2, 4.88, 1.2]],
                patches: [[0.55, 1.5, 2.62, 3.66, 'board:#6b4e3e']],
                add: [
                  {
                    at: [0.12, 3.95, -1.05, 0],
                    wing: {
                      eaves: 2.2,
                      ridge: 2.6,
                      roof: 'lean',
                      wall: 'render:#eeece6',
                      cover: 'slate:#8a8f92',
                      paint: '#eceae3',
                      walls: { front: { door: 0.83, lower: [[0.36, 2.3, 4, 2.1, 1.45]] }, left: {}, right: {} },
                    },
                  },
                ],
                garden: 'fence',
              },
              1: { paint: '#6b2a2a' },
              2: { paint: '#33261f', garden: 'wall' },
              // One slate roof over bay and door, on a gault wall at the end.
              3: {
                porch: 'lean',
                bay: { top: 'flat' },
                paint: '#2456a4',
                add: [{ at: [0.02, 0.26, -0.72, 0], wing: { eaves: 2.3, wall: 'gault:#8f8264', walls: none } }],
              },
            },
          },
        ],
      ],
    },
    // 47, 45, 43 and 41.
    {
      ...terrace,
      ...garden,
      edge: 10,
      depth: 7.6,
      homes: [
        [
          'w171781691',
          'RLRL',
          {
            each: {
              0: { ...boarded, paint: '#a5262b' },
              1: { ...boarded, paint: '#d8d6cd', garden: 'picket' },
              // Box in the roof and over the rear wing.
              2: { loft: ['box'], rear: { eaves: 7.2, wall: 'gault:#a99a74' }, paint: '#2f4a3d' },
              3: { ...boarded, paint: '#5f7a35' },
            },
          },
        ],
      ],
    },
    // 39 to 25. The front of 39 was cleaned before October 2025.
    {
      ...terrace,
      ...garden,
      edge: 18,
      depth: 8.1,
      homes: [
        [
          'w171781684',
          'RLRLRLRL',
          {
            each: {
              0: { wall: 'gault:#cfc193', sides: 'gault:#8f8264', paint: '#4a2a58', garden: 'picket' },
              // Brick porch across the front, and a wide low window over it.
              1: {
                bay: false,
                doorStyle: 'none',
                upperWindows: [[0.6, 1.25, 3, 4.75, 1.15]],
                add: [
                  {
                    at: [0.05, 4, -0.95, 0],
                    wing: {
                      eaves: 2.75,
                      wall: 'gault:#a18a62',
                      trim: board,
                      paint: '#eceae3',
                      walls: {
                        front: { door: 0.42, lower: [[0.76, 1.45, 3, 2.3, 1.35]] },
                        left: {},
                        right: {},
                      },
                    },
                  },
                ],
                garden: 'fence',
              },
              2: { ...boarded, paint: '#2c5a41', bay: { brick: 'painted:#e9e7df', base: 'painted:#e9e7df' } },
              3: { paint: '#56636b', bay: { brick: 'painted:#e9e7df' } },
              4: { ...boarded, paint: '#e6e3da', garden: 'privet' },
              5: { paint: '#7a2f2a' },
              6: { ...boarded, paint: '#31445c', garden: 'privet' },
              7: { paint: '#e6e3da' },
            },
          },
        ],
      ],
    },
    // West side, from the south: 24 to 46.
    {
      ...terrace,
      ...longGarden,
      edge: 2,
      depth: 7.45,
      homes: [
        [
          'w171781666',
          'RLRLRLRLRLRL',
          {
            each: {
              0: { rear: false, add: [wing(1.3, 3.95, 12)], paint: '#e6e3da' },
              1: { rear: false, add: [wing(0, 2.6, 12)], paint: '#36536b' },
              2: { add: [wing(1.3, 3.95, 12.9)], ...boarded, paint: '#51302a', garden: 'privet' },
              3: { add: [wing(0, 2.6, 12.9)], ...boarded, paint: '#e6e3da' },
              4: { paint: '#2f4a3d' },
              5: { paint: '#8a8f8c', gardenWall: 'painted:#eceae4', piers: 'cap' },
              6: { ...boarded, paint: '#7a2f2a' },
              7: { paint: '#e6e3da', garden: 'privet' },
              // Box in the roof and over the rear wing.
              8: { loft: ['box'], rear: { eaves: 7.1, wall: gault }, paint: '#2b2d30' },
              9: { ...boarded, paint: '#e6e3da', garden: 'hedge' },
              10: {
                paint: '#6d7f86',
                cover: 'concrete:#66635f',
                bay: { brick: 'brick:#80634c', base: 'brick:#80634c' },
              },
              11: {
                paint: '#e6e3da',
                cover: 'concrete:#66635f',
                bay: { brick: 'brick:#80634c', base: 'brick:#80634c' },
                piers: 'cap',
              },
            },
          },
        ],
      ],
    },
    // 48 to 54, and the white block of flats which begins in the same outline. Its
    // flat roof and the car port below run on to 56a, beyond the outline.
    {
      ...terrace,
      ...decorated,
      ...longGarden,
      edge: 2,
      depth: 7.45,
      homes: [
        [
          'w171781679',
          'RLRLL',
          {
            at: [4.03, 8.06, 12.08, 16.1],
            each: {
              0: {
                porch: 'lean',
                bay: { top: 'flat', brick: 'painted:#e3dcc8', base: 'painted:#e3dcc8' },
                paint: '#7fb0d6',
                add: [{ at: [3.78, 4.02, -0.72, 0], wing: { eaves: 2.3, wall: 'gault:#b0966a', walls: none } }],
              },
              1: { paint: '#2c4a35' },
              2: { paint: '#e6e3da' },
              3: { paint: '#5b3a2e', garden: 'privet' },
              4: {
                wall: white,
                sides: gault,
                band: white,
                dentil: white,
                jambs: white,
                lintel: white,
                arch: 'flat',
                bay: false,
                stack: 'none',
                ridge: 7.5,
                door: 4.6,
                doorStyle: 'half',
                paint: '#eceae3',
                upperWindows: [[0.42, 1.35, 2, 4.75, 1.3]],
                lower: [[0.45, 2.2, 3, 2.4, 1.5]],
                frame: '#eceae3',
                add: [
                  // White edge of the flat roof, over the house and the balcony.
                  {
                    at: [0, 5.5, -0.45, 0.95],
                    wing: { eaves: 5.92, open: 5.55, wall: white, trim: '#3a3c3e', walls: none },
                  },
                  {
                    at: [5.5, 10.6, -0.45, 1.2],
                    wing: { eaves: 5.92, open: 5.55, wall: white, trim: '#3a3c3e', walls: none },
                  },
                  // Upper floor over the car port, set back behind the balcony.
                  {
                    at: [5.5, 10.4, 1.2, 12],
                    wing: {
                      eaves: 5.9,
                      open: 2.62,
                      wall: white,
                      walls: {
                        front: { upper: [[0.36, 2.2, 3, 5.28, 1.42]] },
                        left: {},
                        right: {},
                        rear: { upper: [[0.5, 1.6, 2]] },
                      },
                    },
                  },
                  // White side wall of the car port, up to the balcony.
                  { at: [5.5, 5.56, -0.02, 7.45], wing: { eaves: 5.5, wall: white, walls: none } },
                  // Brick wall towards 56a.
                  { at: [10.4, 10.62, 1.2, 12], wing: { eaves: 5.9, wall: 'brick:#835848', walls: none } },
                  // Balcony with a dark screen on a white slab.
                  {
                    at: [5.55, 10.35, 0.02, 1.2],
                    wing: { eaves: 3.7, open: 2.8, wall: 'board:#232527', trim: '#232527', walls: none },
                  },
                  {
                    at: [5.5, 10.4, -0.05, 1.2],
                    wing: { eaves: 2.82, open: 2.58, wall: white, trim: '#eceae1', walls: none },
                  },
                  // Store at the back of the car port.
                  {
                    at: [5.5, 10.4, 7.4, 11.9],
                    wing: { eaves: 2.6, wall: white, garage: true, paint: '#d9d8d1' },
                  },
                  // Rooms behind the old house.
                  { at: [1.2, 5.5, 7.5, 12], wing: { eaves: 5.7, wall: white } },
                ],
                garden: 'wall',
                gardenWall: 'brick:#8a6352',
                drive: 'side',
                paving: 'tarmac',
              },
            },
          },
        ],
      ],
    },
  ] satisfies HomeRow[],
} satisfies StreetStudy
