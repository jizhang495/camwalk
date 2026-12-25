import type { Finish, HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Suez Road from Mill Road to Marmora Road, both sides. The old rows stand straight
// on the pavement. Seen:
// - https://www.geograph.org.uk/photo/4283976 (20 December 2014), east side from
//   the mouth of the street: 1 to 19 with one window on each floor and white heads,
//   the gutter lower from 13 to 19, then two windows upstairs from 21 on.
// - https://commons.wikimedia.org/wiki/File:Along_Suez_Road_-_geograph.org.uk_-_5566331.jpg
//   (11 October 2017), looking north from No. 33: purple window heads at 31, the
//   passage, stone doorways and paired sashes at 29 to 21, red heads at 10 to 16,
//   the buff houses 8 to 8B and the gable of No. 2.
// - https://www.geograph.org.uk/photo/6927544 (3 October 2020) and 4283983 (2014):
//   No. 2, its car passage and the poles.
// Eaves, ridges, chimneys, rear wings and box lofts are measured on the Environment
// Agency 1 m height survey flown on 11 December 2019. Estimates: the fronts of 24 to
// 50, 33 to 45 and 45A to 49A, most door colours, the yards and the parked cars.

const white = 'render:#e6e2d6'
const stone = 'render:#d2b98d'
const red = 'brick:#a5694f'
const purple = 'brick:#5e4c48'
const blue = 'render:#2f3d78'
const sooty = 'gault:#a4966f'
const clean = 'gault:#c2ae78'
const shade = 'gault:#988c6c'

type Patches = NonNullable<HomeOptions['patches']>
/** The stone head of a doorway narrows to a point over its ring and stands on two small blocks. */
const point = (finish: Finish): Patches => [
  // The threshold follows the pavement, so the first course reaches down into the ring.
  [0.172, 0.46, 2.76, 2.97, finish],
  [0.172, 0.36, 2.97, 3.02, finish],
  [0.172, 0.28, 3.02, 3.07, finish],
  [0.172, 0.21, 3.07, 3.12, finish],
  [0.172, 0.16, 3.12, 3.17, finish],
  [0.172, 0.12, 3.17, 3.22, finish],
  [0.028, 0.24, 2.13, 2.25, finish],
  [0.318, 0.28, 2.13, 2.25, finish],
]
/** Dressings of one front with paired sashes: finish of the lower heads, of the pillar and of the doorway. */
const dressed = (heads: Finish | undefined, pillar: Finish, doorway = pillar): Patches => [
  ...point(doorway),
  // Red heads over the two upper windows, up to the course under the gutter.
  [0.27, 0.98, 5.06, 5.46, red],
  [0.68, 0.98, 5.06, 5.46, red],
  ...(heads
    ? ([
        [0.505, 0.87, 2.47, 2.85, heads],
        [0.695, 0.87, 2.47, 2.85, heads],
      ] satisfies Patches)
    : []),
  [0.6, 0.2, 0.93, 2.5, pillar],
]
/** One window on each floor under a white beam. */
const single: HomeChange = {
  lintel: 'render:#dfd9c8',
  sill: '#dfd9c8',
  heads: [2.42, 4.92],
  tall: [1.6, 1.5],
  panes: [1, 1],
  lower: [[0.6, 0.92, 1]],
  upperWindows: [[0.6, 0.9, 1]],
}
/** Two upper windows, a pair of narrow sashes below and a stone doorway which rises to a point. */
const paired: HomeChange = {
  porch: 'round',
  keystone: true,
  arch: 'segment',
  lintel: white,
  band: red,
  bandAt: [3.6, 5.46],
  bandHigh: 0.15,
  bandOn: 'front',
  heads: [2.6, 5.2],
  tall: [1.6, 1.4],
  panes: [1, 1],
  door: 0.74,
  lower: [
    [0.505, 0.62, 1],
    [0.695, 0.62, 1],
  ],
  upperWindows: [
    [0.27, 0.72, 1],
    [0.68, 0.72, 1],
  ],
}
/** Red cambered heads over the door, one window below and two above. */
const cambered: HomeChange = {
  lintel: red,
  band: red,
  bandAt: [3.32],
  heads: [2.45, 4.95],
  tall: [1.6, 1.45],
  panes: [1, 1],
  lower: [[0.66, 1.05, 1]],
  upperWindows: [
    [0.27, 0.74, 1],
    [0.7, 0.8, 1],
  ],
}
const blank: HomeOptions['walls'] = { left: {}, right: {} }
const east = { deep: 16, kind: 'fence' } as const
const west = { deep: 14.4, kind: 'fence' } as const

export default {
  tarmac: true,
  footway: 1.5,
  posts: [
    [0, 1, 7.2, 'pole'],
    [0, -1, 15.2, 'lamp'],
    [2, 1, 38.6, 'pole'],
    [2, 1, 68.7, 'lamp'],
    [2, 1, 90.3, 'pole'],
    [2, -1, 25.4, 'lamp'],
  ],
  parking: [
    [2, 96.4, 1.9, 3],
    [2, 85.2, 1.88, 1],
    [2, 79.8, 1.91, 4],
    [2, 72.8, 1.9, 0],
    [2, 67.4, 1.88, 6],
    [2, 60.2, 1.91, 2],
    [2, 54.8, 1.9, 5],
    [2, 47.6, 1.88, 1],
    [2, 42.2, 1.91, 3],
    [2, 35, 1.9, 0],
    [2, 29.6, 1.88, 4],
    [2, 15.2, 1.91, 2],
    [2, 9.8, 1.9, 6],
    [0, 8.6, 1.9, 1],
    [2, 81, -1.9, 6],
    [2, 75.6, -1.91, 2],
    [2, 68.6, -1.89, 5],
    [2, 50.4, -1.9, 3],
    [2, 45, -1.91, 0],
    [2, 37.8, -1.89, 4],
    [2, 30.8, -1.9, 1],
    [2, 15.4, -1.91, 5],
    [2, 10, -1.89, 3],
    [2, 3, -1.9, 0],
    [0, 19.4, -1.9, 2],
    [0, 10.4, -1.89, 4],
  ],
  homes: [
    // East side. 1 to 11 under one gutter with small brick blocks below it.
    {
      type: 'lintelRow',
      ...single,
      edge: 2,
      eaves: 5.55,
      ridge: 7.85,
      depth: 7.7,
      wall: 'gault:#b5a47c',
      sides: 'gault:#ab9d77',
      stackWall: 'gault:#8f8162',
      dentil: 'gault:#b5a47c',
      trim: '#4b4844',
      walls: blank,
      outrigger: { two: 3.4, one: 1.3, wide: 2.5, eaves: 5, ridge: 6.5 },
      yard: east,
      homes: [
        [
          'w132814539',
          'R',
          {
            outrigger: false,
            add: [
              { at: [1.9, 4.3, 7.7, 11.3], wing: [4.9, 6.2, 'shed'] },
              { at: [1.9, 4.3, 11.3, 12.8], wing: [2.2, 3.2, 'lean'] },
            ],
          },
        ],
        [
          'w430040802',
          'L',
          { outrigger: false, loft: ['box'], add: [{ at: [0, 3.6, 7.7, 11.5], wing: [5, 6.9, 'shed'] }] },
        ],
        ['w430040914', 'R'],
        ['w430040988', 'L', { paint: '#e6e4dc' }],
        ['w430041012', 'R', { paint: '#e6e4dc', yard: { ...east, shed: true } }],
        ['w430040624', 'L', { paint: '#7c2528', frame: '#8c2f2c' }],
      ],
    },
    // 13 to 19 stand 0.4 m lower, without the blocks.
    {
      type: 'lintelRow',
      ...single,
      edge: 2,
      eaves: 5.15,
      ridge: 7.35,
      depth: 7.7,
      heads: [2.42, 4.66],
      wall: 'gault:#b5a47c',
      stackWall: 'gault:#8f8162',
      trim: '#4b4844',
      outrigger: { two: 2.4, one: 1.3, wide: 2.5, eaves: 4.4, ridge: 5.8 },
      yard: east,
      homes: [
        ['w430040645', 'R', { outrigger: { two: 2.6, wide: 2.4, eaves: 4.4, ridge: 5.8 } }],
        ['w430040668', 'L'],
        ['w430040703', 'R', { outrigger: { two: 2.4, wide: 2.5, eaves: 4.4, ridge: 5.8 } }],
        ['w430040719', 'L'],
      ],
    },
    // 21 to 29, the richest fronts of the street. Stone is bare at 27 and 29.
    {
      type: 'redArchRow',
      ...paired,
      edge: 2,
      eaves: 5.8,
      ridge: 8.05,
      depth: 7.75,
      wall: sooty,
      sides: clean,
      stackWall: 'gault:#8f8162',
      trim: '#3f3a36',
      sill: '#e6e2d6',
      walls: blank,
      patches: dressed(undefined, white),
      outrigger: { two: 4.3, wide: 2.6, eaves: 4.9, ridge: 6.7 },
      yard: east,
      homes: [
        ['w430040748', 'L', { pipe: '#ddd8b8', paint: '#e6e4dc' }],
        // The doorway is painted blue. Flat heads keep that colour off the windows.
        [
          'w430040762',
          'R',
          { arch: 'flat', lintel: blue, patches: dressed(white, white, blue), paint: '#e6e4dc' },
        ],
        ['w430040777', 'L', { paint: '#e6e4dc' }],
        ['w430040790', 'R', { lintel: stone, patches: dressed(red, stone), sill: '#7f93a8', paint: '#e6e4dc' }],
        ['w430040798', 'L', { lintel: stone, patches: dressed(red, stone), paint: '#e6e4dc' }],
      ],
    },
    // 31 to 41 beyond the passage, from the front of 31.
    {
      type: 'redArchRow',
      ...paired,
      edge: 2,
      eaves: 5.8,
      ridge: 8.05,
      depth: 7.75,
      wall: sooty,
      sides: clean,
      stackWall: 'gault:#8f8162',
      trim: '#3f3a36',
      sill: '#eceae3',
      walls: blank,
      patches: [
        ...dressed(purple, white),
        // White point between the heads, and a deep sill over a red course.
        [0.6, 0.08, 2.6, 2.96, white],
        [0.6, 1.62, 0.8, 1, white],
        [0.6, 1.62, 0.72, 0.8, red],
      ],
      outrigger: { two: 4.2, wide: 2.6, eaves: 4.9, ridge: 6.7 },
      yard: east,
      homes: [
        [
          'w132814537',
          'RLRLRL',
          { each: { 0: { stack: 'none' }, 2: { loft: ['box'] }, 5: { stack: 'none', loft: ['box'] } } },
        ],
      ],
    },
    {
      type: 'redArchRow',
      ...cambered,
      edge: 2,
      eaves: 5.75,
      ridge: 8,
      wall: sooty,
      sides: clean,
      trim: '#3f3a36',
      stack: 'none',
      walls: blank,
      yard: east,
      homes: [
        ['w132814535', 'R', { outrigger: { two: 2, one: 3.3, wide: 2.5, eaves: 4.2, ridge: 4.8 } }],
        ['w430040889', 'L', { outrigger: { two: 2, wide: 2.1, eaves: 4.2, ridge: 4.8 } }],
      ],
    },
    // Late twentieth-century row on the site of a shop and a workshop.
    {
      type: 'infill',
      edge: 2,
      eaves: 5.5,
      ridge: 7.6,
      wall: 'gault:#c0aa7d',
      frame: '#efeeea',
      garden: 'paved',
      drive: 'none',
      thrift: true,
      yard: { deep: 14, kind: 'fence', gate: 'none' },
      homes: [
        ['w132814536', 'L'],
        ['w430040896', 'R'],
        ['w430040897', 'L'],
        ['w430040907', 'R'],
        ['w430040908', 'L', { walls: { right: { lower: [[0.4, 1.2, 2]], upper: [[0.4, 1.1, 2]] } } }],
      ],
    },

    // West side. No. 2 turns its gable to the road and has a car passage at the north.
    {
      type: 'infill',
      edge: 0,
      eaves: 5.6,
      ridge: 7,
      ridges: 'across',
      roof: 'gable',
      wall: 'brick:#a5806a',
      cover: 'concrete:#4b423b',
      trim: '#5a4a42',
      frame: '#efeeea',
      paint: '#e6e4dc',
      garden: 'paved',
      drive: 'none',
      lower: [],
      upperWindows: [
        [0.24, 0.95, 1],
        [0.7, 1.5, 2],
      ],
      passage: [0.8, 2.6],
      walls: { right: {} },
      homes: [['w132815651', 'L']],
    },
    // 8 to 8B, about the 1980s in the old manner: two red courses and narrow sashes.
    {
      type: 'redArchRow',
      edge: 0,
      eaves: 5.6,
      ridge: 8,
      wall: 'gault:#cbb88f',
      lintel: 'brick:#9c5f4a',
      band: 'brick:#9c5f4a',
      bandAt: [3.4, 4.95],
      cover: 'concrete:#565759',
      crest: '#4c4d4f',
      stack: 'none',
      outrigger: false,
      heads: [2.4, 4.95],
      tall: [1.45, 1.45],
      panes: [1, 1],
      door: 1.2,
      lower: [
        [0.56, 0.62, 1],
        [0.76, 0.62, 1],
      ],
      upperWindows: [
        [0.24, 0.68, 1],
        [0.78, 0.68, 1],
      ],
      yard: { deep: 12.6, kind: 'fence' },
      homes: [
        ['w430376622', 'L'],
        ['w430376621', 'L'],
        ['w132815654', 'L'],
      ],
    },
    // 10 to 22, from 22. Only the chimney between 10 and 12 is left.
    {
      type: 'redArchRow',
      ...cambered,
      edge: 0,
      eaves: 5.5,
      ridge: 7.35,
      wall: shade,
      stack: 'none',
      trim: '#4b4844',
      walls: blank,
      outrigger: { two: 2.2, wide: 2.6, eaves: 4.5, ridge: 5.1 },
      yard: west,
      homes: [
        ['w430040756', 'R'],
        ['w430040738', 'L', { yard: { ...west, shed: true } }],
        ['w430040711', 'R', { outrigger: { two: 2.2, one: 1.4, wide: 2.6, eaves: 4.5, ridge: 5.1 } }],
        ['w430040692', 'L', { yard: { ...west, shed: true } }],
        ['w430040656', 'R', { yard: { ...west, shed: true } }],
        ['w430040638', 'L', { stack: 'far' }],
        ['w132815653', 'R', { stack: 'far' }],
      ],
    },
    // 38 to 24. The four on the left are a little higher, with an open passage beside 32.
    {
      type: 'redArchRow',
      ...cambered,
      edge: 0,
      eaves: 5.7,
      ridge: 8.05,
      wall: shade,
      trim: '#4b4844',
      walls: blank,
      outrigger: { two: 4, wide: 2.3, eaves: 5, ridge: 6.5 },
      yard: west,
      homes: [
        [
          'w132815661',
          'RLRLRLRL',
          {
            at: [3.9, 7.75, 11.6, 17.2, 21.75, 26.3, 30.85],
            each: {
              0: { stack: 'none' },
              3: {
                main: [0, 4],
                side: false,
                outrigger: { two: 4, one: 1.5, wide: 2.2, eaves: 5, ridge: 6.5 },
              },
              4: {
                ridge: 7.75,
                stack: 'none',
                outrigger: { two: 2.8, one: 1.2, wide: 3.2, eaves: 5, ridge: 7 },
              },
              5: { ridge: 7.75, outrigger: { two: 2.4, one: 2.4, wide: 2.6, eaves: 5, ridge: 6.5 } },
              6: { ridge: 7.75, outrigger: { two: 2.8, one: 2, wide: 3.2, eaves: 5, ridge: 7, low: 2.6 } },
              7: {
                ridge: 7.75,
                stack: 'none',
                outrigger: { two: 3, one: 4.6, wide: 3, eaves: 5, ridge: 6.9, low: 2.7 },
              },
            },
          },
        ],
      ],
    },
    // 50 to 40.
    {
      type: 'redArchRow',
      ...cambered,
      edge: 0,
      eaves: 5.75,
      ridge: 7.95,
      wall: shade,
      trim: '#4b4844',
      walls: blank,
      outrigger: { two: 3.2, wide: 2.7, eaves: 4.8, ridge: 6.5 },
      yard: { deep: 12, kind: 'fence', gate: 'none' },
      homes: [
        ['w430040918', 'R', { stack: 'none', walls: { left: { upper: [[0.4, 0.8, 1]] } } }],
        ['w430040903', 'L'],
        ['w430040893', 'R'],
        ['w430040882', 'L'],
        ['w430040869', 'R'],
        ['w132815659', 'L', { outrigger: { two: 3.6, one: 1.7, wide: 2.7, eaves: 5, ridge: 6.8 } }],
      ],
    },
  ],
} satisfies StreetStudy
