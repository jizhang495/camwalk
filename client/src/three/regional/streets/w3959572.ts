import type { HomeChange, HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Fairfax Road, from Cromwell Road to Ross Street. The pairs on the north side from 1 to 29 are
// by the builder of Brampton Road: tall bays with white panels under brown tiled roofs, most with
// one timbered gable over both bays. 31, 33 and the whole south side are plain council pairs.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: ridges, hips,
// gables, the longer end houses at 3 and 17, the rooms behind, the chimneys at the outer ends of
// the council pairs, the hedges at 15 to 21, 22, 24 and 30 to 46, and the sheds. Seen in photographs:
// - 9 and 11: https://www.rightmove.co.uk/properties/88993878
// - 27 and 29: https://www.rightmove.co.uk/properties/147875567
// Sizes of bays, arches and porches are scaled from these pictures. No picture was found of the
// other fronts. 1 to 7 and 15 to 25 follow 9 and 27. Brick, windows and hoods of the council homes
// follow Ross Street round the corner. Their doors stand together because the chimneys are at the
// outer ends, which is a guess. So are all their colours, the front walls and the numbers of the
// four outlines without an address: 10 and 12, 26 and 28, 30 to 36, 38 and 40.
const brick = 'gault:#b9a679',
  panel = 'dash:#ece9e0',
  stack = 'brick:#86543e',
  arch = 'brick:#a4553d',
  white = 'render:#efeee8',
  black = '#33302c',
  boards = '#6b3f2f'
type Fences = NonNullable<HomeOptions['fences']>

/** The private pairs. Each half has its door at the outer end. */
const semi = {
  type: 'renderedRow',
  eaves: 5.5,
  ridge: 8,
  roof: 'hip',
  wall: brick,
  sides: brick,
  quoins: false,
  plinth: 'brick:#8f6250',
  cover: 'plain:#5b4b3b',
  crest: '#6a5748',
  overhang: 0.28,
  bay: {
    shape: 'canted',
    splay: 'door',
    storeys: 2,
    wide: 2.2,
    out: 0.45,
    top: 'flat',
    lights: 2,
    at: 0.68,
    apron: panel,
  },
  upperWindows: [],
  door: 0.75,
  doorStyle: 'half',
  porch: 'lean',
  porchSize: [1.3, 0.75],
  hood: 'plain:#564a3b',
  stack: 'far',
  stackWall: stack,
  stackBand: stack,
  stackHigh: 1.1,
  pots: 4,
  glazing: 'top',
  trim: '#f0eee6',
  gutter: '#e6e4dc',
  drive: 'none',
  screen: false,
  flatBacks: true,
} satisfies Omit<HomeRow, 'homes'>
/** One gable over both bays of a pair, level with their fronts. */
const gable = (wide: number, timber: `#${string}` = black): HomeOptions => ({
  gables: [{ shared: true, wide, top: 7.85, out: 0.47, wall: white, timber }],
  ...(timber === black && { trim: black, gutter: '#2b2c2e', porchPaint: '#f0eee6' }),
})
/** Round arch of red bricks before a white screen. */
const arched = {
  porch: 'arch',
  porchSize: [1.5, 0.55],
  ring: arch,
  door: 1.15,
  stepColour: '#8d4f3b',
} satisfies HomeOptions
/** Boards on both sides of a garden and across its end. */
const garden = (deep: number, gate: 'left' | 'right' | 'none' = 'none'): HomeOptions => ({
  yard: { deep, kind: 'fence', high: 1.75, gate },
})
/** Half of the brick wing which two homes share. */
const gabled = { eaves: 2.5, ridge: 3.8, roof: 'shed' } as const
const store = { eaves: 2.35, ridge: 2.95, roof: 'gable', wall: 'plank:#7a6a58', cover: 'felt:#5a5856' } as const

/** The council pairs, with their doors side by side and a chimney at each end. */
const council = {
  type: 'councilPlain',
  eaves: 5.6,
  ridge: 7.8,
  wall: 'gault:#aea07c',
  sides: 'gault:#aea07c',
  band: 'gault:#9d8f6b',
  bandAt: [2.82],
  bandHigh: 0.09,
  heads: [2.1, 5.28],
  lintel: 'render:#9c8f79',
  sill: '#a3937a',
  cover: 'plain:#5c5047',
  crest: '#857465',
  trim: '#f2f2ee',
  gutter: '#e8e6de',
  tall: [1.5, 1.2],
  lower: [[0.66, 1.6, 3]],
  upperWindows: [
    [0.13, 0.5, 1],
    [0.66, 1.25, 2],
  ],
  door: 0.72,
  porch: 'hood',
  porchShared: true,
  porchSize: [2.6, 0.6],
  hood: '#d9d6cb',
  stack: 'far',
  stackIn: 0.7,
  stackHigh: 0.75,
  stackWall: 'brick:#85503f',
  pots: 2,
  screen: false,
  flatBacks: true,
} satisfies Omit<HomeRow, 'homes'>
/** Three lights in the living room and a small window beside the stairs. */
const broad = {
  lower: [
    [0.4, 0.6, 1],
    [0.74, 1.6, 3],
  ],
  upperWindows: [
    [0.1, 0.5, 1],
    [0.42, 0.9, 2],
    [0.78, 1.25, 2],
  ],
} satisfies HomeOptions

/** Tall ivy-clad hedge of 19 along Brampton Road. */
const ivy: Fences = [
  ['hedge', [-1.2, -5.2], [-4.1, -3.7], 1.8],
  ['hedge', [-4.2, -3.6], [-5.9, 1.3], 2],
  ['hedge', [-5.9, 1.5], [-6.1, 7.9], 2.9],
  ['hedge', [-6.1, 8.1], [-6.4, 14], 2.9],
  ['hedge', [-6.4, 14.2], [-6.6, 20.6], 2.9],
  ['fence', [-6.2, 20.9], [-0.1, 20.9], 1.75],
]
/** Clipped hedge of 17, from its front path round the corner into Brampton Road. */
const corner: Fences = [
  ['hedge', [0.2, -7.5], [3.8, -5.9], 1.8],
  ['hedge', [5.9, -5], [7.1, -4.1], 1.9],
  ['hedge', [7.2, -4], [10, 0.9], 2.1],
  ['hedge', [10.1, 1.1], [10, 5.6], 2.5],
  ['hedge', [10, 5.8], [8.1, 14.4], 2.5],
  ['hedge', [8.1, 14.6], [6.3, 22], 2.5],
  ['fence', [5.5, 22.2], [6.1, 22.2], 1.75],
]
/** The same round the corner of Thoday Street at 22. */
const thoday: Fences = [
  ['hedge', [1.7, -5.2], [8.6, -5.5], 2.6],
  ['hedge', [8.8, -5.5], [13.7, -4.1], 2.6],
  ['hedge', [13.9, -4], [18.7, -1.8], 2.4],
  ['hedge', [18.8, -1.6], [19.8, 0.8], 2],
  ['hedge', [19.9, 1], [21.7, 9.6], 1.9],
]
type Home = [id: string, doors: string, change?: HomeChange]
/** Low flat block behind the party wall of a council pair: width and length behind each half. */
const pair = (
  wide: number,
  deep: number,
  long: number,
  [left, right]: [Home, Home],
  l: [number, number, number?],
  r: [number, number, number?]
): Home[] => {
  const low = ([id, doors, change = {}]: Home, at: [number, number, number, number], high = 2.8): Home => [
    id,
    doors,
    { ...garden(long), ...change, add: [{ at, wing: high }, ...(change.add ?? [])] },
  ]
  return [
    low(left, [wide - l[0], wide, deep, deep + l[1]], l[2]),
    low(right, [0, r[0], deep, deep + r[1]], r[2]),
  ]
}

export default {
  // The garden walls stand about 6 m from the axis: the hedges in the survey and the edge of the
  // allotments on the map. The kit draws the road narrower than it is.
  footway: 2.8,
  tarmac: true,
  posts: [
    [1, 1, 22, 'lamp'],
    [4, -1, 14, 'lamp'],
    [5, 1, 5, 'lamp'],
    [1, -1, 12, 'pole'],
    [4, 1, 31, 'pole'],
    [4, -1, 45, 'pole'],
  ],
  parking: [
    [1, 27, 1.93, 2],
    [4, 5.4, -1.93, 4],
    [4, 10.4, -1.93, 1],
    [4, 26.4, -1.93, 6],
    [4, 38.7, -1.93, 3],
    [4, 13.2, 1.93, 5],
    [4, 33, 1.93, 0],
    [5, 12, 1.93, 7],
  ],
  homes: [
    // 1 and 3. A narrow part stands beside 1, and 3 is longer than on the map, with a box behind.
    {
      ...semi,
      edge: 3,
      depth: 8.5,
      homes: [
        [
          'w134066279',
          'L',
          {
            ...gable(5.6),
            ...garden(12),
            garden: 'hedge',
            paint: '#2f4a3f',
            add: [
              { at: [-1.5, 0, 3, 8.5], wing: { eaves: 5.2, ridge: 5.2, trim: black } },
              { at: [-1.5, 4.7, 8.5, 11.1], wing: 2.95 },
            ],
          },
        ],
        [
          'w430376430',
          'R',
          {
            ...gable(5.6),
            ...garden(12),
            stretch: [0, 2.4],
            door: 3.15,
            bay: { at: 0.785 },
            lower: [[0.16, 1.2, 2]],
            upperWindows: [[0.16, 1.2, 2]],
            loft: ['box'],
            dormerWall: 'tile:#5a4238',
            garden: 'wall',
            paint: '#eceae4',
            add: [{ at: [2.2, 7.3, 8.5, 12.4], wing: 2.9 }],
          },
        ],
      ],
    },
    // 5 and 7
    {
      ...semi,
      edge: 3,
      depth: 8.6,
      homes: [
        [
          'w134066281',
          'L',
          {
            ...gable(5.7, '#4a3a30'),
            ...garden(17),
            garden: 'wall',
            divider: 'hedge',
            dividerHigh: 2.4,
            paint: '#4a3527',
          },
        ],
        [
          'w430376567',
          'R',
          {
            ...gable(5.7, '#4a3a30'),
            ...garden(15),
            garden: 'hedge',
            divider: 'hedge',
            dividerHigh: 2.4,
            paint: '#33465a',
          },
        ],
      ],
    },
    // 9 and 11 have a round arch and no gable. 9 has a brick lean-to with a glazed door and two
    // strips for the car, 11 brown frames.
    {
      ...semi,
      ...arched,
      edge: 3,
      depth: 7.65,
      homes: [
        [
          'w134066265',
          'L',
          {
            ...garden(20),
            bay: { at: 0.7 },
            garden: 'open',
            divider: 'fence',
            dividerHigh: 1,
            flank: 'fence',
            drive: 'side',
            paving: 'concrete',
            paint: '#f2f1ec',
            add: [
              {
                at: [-1.7, 0, 1.6, 5.6],
                wing: {
                  eaves: 2.35,
                  wall: 'gault:#a98f66',
                  trim: '#2f3132',
                  paint: '#f2f1ec',
                  walls: { front: { door: 0.56 } },
                },
              },
              { at: [0.9, 5.19, 7.65, 10.4], wing: 2.8 },
              { at: [0.1, 3, 19.5, 25], wing: { ...store, eaves: 2.2, ridge: 2.9, wall: 'gault:#c2ad84' } },
            ],
          },
        ],
        [
          'w430376233',
          'R',
          {
            ...garden(24),
            bay: { at: 0.7 },
            frame: '#5d3527',
            gutter: '#6b4a3a',
            garden: 'wall',
            divider: 'fence',
            dividerHigh: 1,
            paint: '#5d3527',
            add: [{ at: [0, 5.1, 7.65, 13.3], wing: 2.95 }],
          },
        ],
      ],
    },
    // 15 and 17. The end house is half as long again as on the map.
    {
      ...semi,
      edge: 3,
      depth: 8.25,
      homes: [
        [
          'w134066271',
          'L',
          { ...gable(5.7), ...garden(24), garden: 'hedge', divider: 'hedge', dividerHigh: 2, paint: '#6a2b28' },
        ],
        [
          'w430376301',
          'R',
          {
            ...gable(5.7),
            stretch: [0, 3.3],
            door: 4.05,
            bay: { at: 0.8 },
            lower: [[0.19, 1.5, 3]],
            upperWindows: [[0.19, 1.5, 3]],
            garden: 'open',
            drive: 'none',
            divider: 'hedge',
            dividerHigh: 2,
            paint: '#eceae4',
            leaves: '#6f8a3e',
            fences: corner,
            add: [
              { at: [0.2, 5.4, 16.5, 22.4], wing: { ...store, eaves: 2.2, ridge: 3, wall: 'gault:#b19e7a' } },
            ],
          },
        ],
      ],
    },
    // 19 and 21
    {
      ...semi,
      edge: 0,
      depth: 7.9,
      homes: [
        [
          'w134066264',
          'L',
          {
            ...gable(5.4),
            garden: 'hedge',
            paint: '#2b2523',
            fences: ivy,
            add: [
              { at: [2.45, 4.75, 7.9, 12.9], wing: gabled },
              { at: [0, 2.45, 7.9, 11], wing: 2.9 },
            ],
          },
        ],
        [
          'w430376357',
          'R',
          {
            ...gable(5.4),
            ...garden(19),
            garden: 'hedge',
            paint: '#eceae4',
            add: [{ at: [0, 2.3, 7.9, 11.5], wing: gabled }],
          },
        ],
      ],
    },
    // 23 and 25 have no gable, so they take the arch of 9 and 11.
    {
      ...semi,
      ...arched,
      edge: 0,
      depth: 7.7,
      homes: [
        [
          'w134066272',
          'L',
          {
            ...garden(20),
            bay: { at: 0.7, wide: 2 },
            door: 1.1,
            garden: 'wall',
            paint: '#33506e',
            add: [
              { at: [0, 3.2, 7.7, 11.6], wing: { eaves: 5.3, ridge: 6.3, roof: 'hip' } },
              { at: [3.2, 4.78, 7.7, 10.8], wing: 3.2 },
            ],
          },
        ],
        [
          'w430376400',
          'R',
          {
            ...garden(20),
            bay: { at: 0.7, wide: 2 },
            door: 1.1,
            garden: 'open',
            drive: 'front',
            paving: 'block',
            paint: '#eceae4',
            add: [
              { at: [0, 2.3, 7.7, 10.8], wing: 3.2 },
              { at: [2.3, 4.78, 7.7, 10.6], wing: 2.75 },
            ],
          },
        ],
      ],
    },
    // 27 and 29. Each has its half of the gable in its own colours and no hood. Beside 29 stands
    // an addition of two floors over a garage, with one flat canopy before both doors.
    {
      ...semi,
      edge: 0,
      depth: 7.55,
      porch: 'none',
      homes: [
        [
          'w134066284',
          'L',
          {
            ...gable(5.6, '#e2dfd6'),
            ...garden(20),
            bay: { at: 0.64, wide: 2.1 },
            garden: 'wall',
            gardenWall: 'brick:#a5714f',
            paint: '#f2f1ec',
            add: [{ at: [2.2, 4.47, 7.55, 11.2], wing: gabled }],
          },
        ],
        [
          'w430376425',
          'R',
          {
            ...gable(5.6, '#5a3a30'),
            ...garden(19),
            bay: { at: 0.64, wide: 2.1 },
            trim: '#5a3a30',
            gutter: '#5a3a30',
            porch: 'glazed',
            porchBase: 'gault:#b8955f',
            door: 0.8,
            paint: '#8a4028',
            garden: 'wall',
            gardenWall: 'brick:#a5714f',
            piers: 'cap',
            divider: 'hedge',
            dividerHigh: 0.9,
            drive: 'side',
            paving: 'flags',
            add: [
              {
                at: [4.47, 7.4, 0, 7.55],
                wing: {
                  eaves: 5.9,
                  wall: 'gault:#b8955f',
                  garage: true,
                  trim: '#4d332b',
                  paint: '#8a4028',
                  walls: {
                    front: { upper: [[0.47, 1.6, 2]] },
                    right: {
                      lower: [
                        [0.5, 0.75, 1, 2.1, 0.35],
                        [0.72, 0.6, 1, 2.1, 0.35],
                      ],
                    },
                  },
                },
              },
              { at: [4.47, 7.5, -1.5, 0], wing: { eaves: 2.62, open: 2.45, posts: true, trim: '#3d3734' } },
              {
                at: [0, 7.3, 7.55, 11.4],
                wing: { eaves: 3.4, wall: 'gault:#b8955f', trim: '#4d332b', walls: { front: {} } },
              },
              { at: [0, 2.2, 11.4, 14.2], wing: { eaves: 3.2, wall: 'gault:#b8955f', trim: '#4d332b' } },
            ],
          },
        ],
      ],
    },
    // 31 and 33, wider and with a chimney on the party wall.
    {
      ...council,
      ...broad,
      edge: 3,
      depth: 7.9,
      porchShared: false,
      porchSize: [1.3, 0.6],
      stackIn: 0.7,
      stackHigh: 0.9,
      pots: 4,
      homes: pair(
        7.1,
        7.9,
        18,
        [
          ['w134066274', 'L', { garden: 'hedge', paint: '#2f4a3f' }],
          ['w430376465', 'R', { garden: 'hedge', drive: 'front', paving: 'concrete', paint: '#eceae4' }],
        ],
        [3.9, 4.4, 2.9],
        [2.3, 4, 2.9]
      ),
    },
    // South side. 48 and 46: tall shrubs down the open side of 46.
    {
      ...council,
      edge: 1,
      depth: 7.95,
      homes: pair(
        5.65,
        7.95,
        13,
        [
          ['w430376510', 'R', { garden: 'hedge', paint: '#33465a' }],
          [
            'w134066283',
            'L',
            {
              garden: 'hedge',
              flank: 'hedge',
              paint: '#eceae4',
              fences: [['hedge', [7.2, -5], [7, -0.4], 3]],
            },
          ],
        ],
        [3.7, 4],
        [5.2, 3.6]
      ),
    },
    // 44 and 42 behind one clipped hedge
    {
      ...council,
      edge: 1,
      depth: 7.9,
      footway: 6.4,
      homes: pair(
        5.85,
        7.9,
        17,
        [
          [
            'w430376503',
            'R',
            { garden: 'hedge', paint: '#5b2f2c', add: [{ at: [3.4, 5.7, 14, 17], wing: store }] },
          ],
          ['w134066285', 'L', { garden: 'hedge', paint: '#eceae4' }],
        ],
        [3.6, 4.2],
        [3.1, 4.2]
      ),
    },
    // 40 and 38 in one outline, with a wing of two floors behind 38.
    {
      ...council,
      edge: 4,
      depth: 7.8,
      ridge: 7.7,
      homes: [
        [
          'w134066269',
          'RL',
          {
            rear: [4.9, 6.1, 'hip'],
            ...garden(16),
            each: {
              0: {
                stackIn: 0.35,
                stackHigh: 0.8,
                garden: 'fence',
                paint: '#2b4537',
                add: [
                  { at: [1.9, 5.6, 7.8, 10.9], wing: 2.75 },
                  { at: [2.6, 5.4, 13.6, 16.8], wing: store },
                ],
              },
              1: {
                garden: 'hedge',
                drive: 'front',
                paving: 'concrete',
                paint: '#eceae4',
                add: [{ at: [0, 1.36, 7.8, 10.9], wing: 2.75 }],
              },
            },
          },
        ],
      ],
    },
    // Four flats numbered 30 to 36, two doors in the middle.
    {
      ...council,
      ...broad,
      edge: 2,
      depth: 7.6,
      ridge: 8.1,
      homes: [
        [
          'w134066275',
          'RL',
          {
            garden: 'hedge',
            drive: 'none',
            paint: '#4f6472',
            ...garden(17),
            each: {
              0: {
                stackIn: 0.6,
                add: [
                  { at: [5.4, 7, 7.6, 10], wing: 2.4 },
                  { at: [0.6, 4.4, 13.4, 16.4], wing: store },
                ],
              },
              1: {
                stackIn: 3,
                add: [
                  { at: [0, 1.6, 7.6, 10], wing: 2.4 },
                  { at: [3, 6.4, 14.4, 17.6], wing: store },
                ],
              },
            },
          },
        ],
      ],
    },
    // 28 and 26, with the wing behind 28.
    {
      ...council,
      edge: 4,
      depth: 7.7,
      homes: [
        [
          'w134066268',
          'RL',
          {
            rear: [5.3, 7, 'hip'],
            ...garden(15),
            each: {
              0: {
                garden: 'hedge',
                paint: '#7c2528',
                add: [{ at: [2.8, 5.6, 14.6, 20], wing: { ...store, eaves: 2.2, ridge: 2.9 } }],
              },
              1: {
                garden: 'wall',
                drive: 'front',
                paving: 'block',
                paint: '#eceae4',
                add: [{ at: [0, 2, 7.7, 10.9], wing: 2.8 }],
              },
            },
          },
        ],
      ],
    },
    // 24 and 22 behind a tall hedge which runs round the corner into Thoday Street.
    {
      ...council,
      edge: 2,
      depth: 7.6,
      homes: pair(
        5.78,
        7.6,
        10,
        [
          ['w430376386', 'R', { garden: 'hedge', paint: '#26384d', stackIn: 1 }],
          ['w134066267', 'L', { garden: 'open', divider: 'hedge', paint: '#eceae4', fences: thoday }],
        ],
        [3.7, 4.5, 2.9],
        [3, 4.5, 2.9]
      ),
    },
    // 20 and 18
    {
      ...council,
      edge: 2,
      depth: 7.75,
      homes: pair(
        5.65,
        7.75,
        9,
        [
          ['w430376347', 'R', { garden: 'hedge', paint: '#eceae4' }],
          ['w134066282', 'L', { garden: 'picket', paint: '#2f4a3f' }],
        ],
        [3.2, 4.6],
        [2.4, 2.4, 2.6]
      ),
    },
    // 16 and 14
    {
      ...council,
      edge: 2,
      depth: 7.5,
      homes: pair(
        5.55,
        7.5,
        12,
        [
          ['w430376281', 'R', { garden: 'hedge', paint: '#4a3527' }],
          ['w134066261', 'L', { garden: 'fence', drive: 'front', paving: 'gravel', paint: '#eceae4' }],
        ],
        [5.55, 5],
        [4.4, 3.9, 2.85]
      ),
    },
    // 12 and 10. The back of 12 is two floors high.
    {
      ...council,
      edge: 4,
      depth: 7.4,
      homes: [
        [
          'w134066277',
          'RL',
          {
            rear: [5.3, 6.7, 'hip'],
            ...garden(14),
            each: {
              0: { garden: 'hedge', paint: '#5d7484' },
              1: {
                garden: 'hedge',
                drive: 'side',
                paving: 'gravel',
                paint: '#eceae4',
                add: [{ at: [0, 4.9, 7.4, 9.1], wing: 2.7 }],
              },
            },
          },
        ],
      ],
    },
    // Shed behind 14 and 16
    {
      type: 'shed',
      eaves: 2.3,
      ridge: 3.3,
      roof: 'hip',
      wall: 'plank:#7a6a58',
      homes: [['w1387835806', 'C']],
    },
  ],
} satisfies StreetStudy
