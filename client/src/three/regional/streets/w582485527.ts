import type { Outrigger } from '../homeTerraceTypes'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Catharine Street between Mill Road and St Philip's Road: 1 to 65 on the west
// side and 6 to 64 on the east side. Flat two-storey fronts of the 1880s stand
// straight on narrow tarmac pavements. Left is the lower number on the west side
// and the higher one on the east side.
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019:
// eaves, ridges, box lofts, chimneys and the rooms behind each house. The survey
// lies about 1.1 m east and 1 m south of the outlines.
// Seen in photographs:
//   https://www.geograph.org.uk/photo/6501988 (8 June 2020), 16 to 34 from the
//   south, and the painted run in the middle of 40 to 64
//   https://www.geograph.org.uk/photo/8058106 (27 May 2025), 7 to 19 and the end
//   wall of 16
//   https://www.geograph.org.uk/photo/5999612 (13 December 2018), 7 and 9 and the
//   end wall of 6
//   https://capturingcambridge.org/romsey/catharine-street/8-catharine-street/
//   https://capturingcambridge.org/romsey/catharine-street/64-catharine-street/
//   (both online by September 2021), 6 to 12 and 58 to 64
// Estimated: the fronts of 1 to 5, 21 to 65 and 54 to 56, all windows at the rear,
// which homes of the painted run are white, and most door colours. Door sides
// without a photograph follow the chimneys and rear rooms. House numbers inside
// the long outlines come from counting both.

/** Board fences round the gardens, which meet those of the next street half way. Their lines are estimates. */
const plot = (deep: number): HomeChange['yard'] => ({ deep, kind: 'fence', gate: 'none' })

const sooty = 'gault:#8d7f63',
  stock = 'gault:#a08f6c',
  warm = 'gault:#ab996f',
  clean = 'gault:#bba77a',
  pale = 'gault:#cbb788'
const white = 'render:#eceae2',
  sand = 'render:#d2c19c',
  pink = 'render:#d6b6a5'

/** One sash over another, away from the door. */
const one = (at = 0.68, low = 0.95, up = 0.86): HomeChange => ({
  lower: [[at, low, 1]],
  upperWindows: [[at, up, 1]],
})
/** Two sashes upstairs over one or a pair. */
const two = (low = 1.05, lights = 1, at = 0.67): HomeChange => ({
  lower: [[at, low, lights]],
  upperWindows: [
    [0.25, 0.78, 1],
    [0.73, 0.82, 1],
  ],
})
/** The front under one coat, with its heads and sills. */
const coat = (colour: `#${string}`, finish: 'painted' | 'render' = 'painted'): HomeChange => ({
  coat: `${finish}:${colour}`,
  lintel: `render:${colour}`,
})
/** Rooms behind one side of the house. The two-storey roof falls away from it. */
const room = (side: 'left' | 'right', two: number, one = 0, about: Outrigger = {}): Outrigger => ({
  side,
  two,
  one,
  roof: 'lean',
  eaves: 4.15,
  ridge: 5.05,
  low: 2.5,
  ...about,
})
const slates = '#5e5f62'

const row = {
  type: 'lintelRow',
  heads: [2.38, 4.9],
  tall: [1.62, 1.5],
  lintel: white,
  sill: '#e4e1d6',
  trim: '#3a3a38',
  gutter: '#26282a',
  crest: slates,
  overhang: 0.14,
  stackRows: 1,
  pots: 4,
  stackWall: 'gault:#7d7058',
} satisfies HomeChange & { type: 'lintelRow' }
/** 7 and 9. */
const painted: HomeChange = { wall: sooty, paint: '#232528', doorStyle: 'long', reveals: '#eceae2' }
const west = { ...row, edge: 0 },
  east = { ...row, edge: 2 }

export default {
  footway: 1.55,
  tarmac: true,
  homes: [
    // 1 to 9. Round white heads with foot blocks over the doors and brick brackets under the
    // eaves. 7 and 9 have the sides of their windows and doors painted white.
    {
      ...west,
      depth: 7.9,
      yard: plot(18.4),
      eaves: 5.4,
      ridge: 7.3,
      wall: stock,
      porch: 'round',
      keystone: true,
      imposts: '#eceae2',
      dentil: 'gault:#7f7156',
      cogged: 'none',
      ...two(0.92, 1),
      homes: [
        [
          'w133641312',
          'LRLRL',
          {
            each: {
              0: { paint: '#5b2f2c', outrigger: { side: 'both', one: 4, low: 2.4 } },
              1: { wall: warm, paint: '#2f4a3f', loft: ['box'], outrigger: room('right', 0, 2) },
              2: {
                ridge: 8,
                paint: '#33475f',
                outrigger: room('left', 6.5, 0, { roof: 'shed', eaves: 4.6, ridge: 5.2 }),
              },
              3: { ...painted, ridge: 8, outrigger: room('right', 3, 3) },
              4: { ...painted, outrigger: room('left', 2.5, 2) },
            },
          },
        ],
      ],
    },
    // 11 is rebuilt in clean brick and stands a little forward, with a gate beside it.
    {
      ...west,
      depth: 8.25,
      yard: plot(18.4),
      eaves: 5.2,
      ridge: 7.75,
      wall: clean,
      homes: [
        [
          'w133641308',
          'R',
          {
            eaves: 5.55,
            ridge: 8.1,
            wall: pale,
            lintel: 'render:#b9b19b',
            sill: '#a79f8b',
            frame: '#2a2725',
            porch: 'round',
            // Bricks on end, just warmer than the wall.
            ring: 'gault:#c0a978',
            door: 1.08,
            paint: '#1f6466',
            lower: [[0.62, 0.86, 1]],
            upperWindows: [
              [0.22, 0.46, 1],
              [0.62, 0.86, 1],
            ],
            outrigger: [
              { side: 'left', one: 3, low: 3.4 },
              { side: 'right', two: 0, one: 1 },
            ],
            fences: [['fence', [-1.02, 0.95], [-0.04, 0.95], 2.05, '#2f6a5c']],
          },
        ],
        [
          'w430553197',
          'R',
          {
            lintel: pink,
            sill: '#cfae9e',
            frame: '#5a3a30',
            door: 1.75,
            paint: '#3b3a36',
            lower: [[0.76, 0.95, 1]],
            upperWindows: [[0.56, 0.95, 1]],
            outrigger: room('right', 2.6, 1.8),
          },
        ],
        [
          'w430553220',
          'R',
          {
            wall: warm,
            lintel: pink,
            sill: '#cfae9e',
            frame: '#d9c3b4',
            porch: 'arch',
            paint: '#26282a',
            lower: [
              [0.86, 0.72, 1],
              [0.63, 0.5, 1],
            ],
            upperWindows: [
              [0.83, 0.72, 1],
              [0.46, 0.8, 1],
            ],
            outrigger: room('left', 2.6, 1.5),
          },
        ],
      ],
    },
    // 17 to 23. The blue boards of 17 are blank here.
    {
      ...west,
      depth: 7.55,
      yard: plot(18.4),
      eaves: 5.4,
      ridge: 7.6,
      wall: warm,
      homes: [
        [
          'w133641316',
          'L',
          {
            eaves: 5.75,
            ridge: 8,
            ...two(0.95),
            ...coat('#edece7'),
            sill: '#e6e5df',
            paint: '#e2e1db',
            patches: [
              [0.2, 0.5, 2.72, 3.12, 'board:#2c3f7a'],
              [0.67, 0.6, 2.72, 3.12, 'board:#2c3f7a'],
            ],
            outrigger: [
              { side: 'left', two: 0, one: 1 },
              { side: 'right', one: 4, low: 2.6 },
            ],
          },
        ],
        [
          'w430553261',
          'R',
          {
            ...two(1.05, 1),
            paint: '#7a2f2b',
            outrigger: room('right', 6.3, 0, { roof: 'shed', eaves: 4.9, ridge: 5.6, wide: 3 }),
          },
        ],
        ['w430553275', 'L', { ...two(1.3, 2), wall: clean, paint: '#d9d6cb', outrigger: room('left', 3.6, 4) }],
        [
          'w430553287',
          'R',
          {
            ...two(1.05, 1),
            eaves: 5.6,
            ridge: 8.15,
            stack: 'door',
            wall: stock,
            paint: '#2e4a66',
            outrigger: room('right', 3, 2.5, { wide: 3 }),
          },
        ],
      ],
    },
    // 25 to 29
    {
      ...west,
      depth: 7.4,
      yard: plot(18.6),
      eaves: 5.5,
      ridge: 7.7,
      wall: clean,
      homes: [
        [
          'w133641323',
          'R',
          {
            ...two(1.25, 2),
            eaves: 5.75,
            ridge: 8.05,
            paint: '#37403a',
            outrigger: [room('left', 3.2, 2.5), room('right', 3.2, 2)],
          },
        ],
        [
          'w430553299',
          'L',
          {
            ...two(1.05),
            ...coat('#e9dfc4'),
            sill: '#dcd2b8',
            paint: '#4b6b57',
            loft: ['box'],
            outrigger: room('left', 2.5, 1.5),
          },
        ],
        [
          'w430553308',
          'R',
          {
            ...two(1.25, 2),
            wall: warm,
            paint: '#1f2f45',
            outrigger: [room('left', 2, 1), { side: 'right', one: 3 }],
          },
        ],
      ],
    },
    // 31 and 33, a narrower pair with a passage beside it
    {
      ...west,
      depth: 7.3,
      yard: plot(18.7),
      eaves: 5.25,
      ridge: 7.6,
      wall: stock,
      homes: [
        [
          'w133641318',
          'R',
          { ...one(), paint: '#6a2b33', outrigger: [room('left', 3, 1), room('right', 4, 1.5)] },
        ],
        [
          'w430553335',
          'L',
          {
            ...one(),
            wall: clean,
            paint: '#e4e2da',
            outrigger: [room('left', 5, 1), { side: 'right', one: 4 }],
          },
        ],
      ],
    },
    // 35 to 39
    {
      ...west,
      depth: 7.45,
      yard: plot(18.6),
      eaves: 5.4,
      ridge: 8,
      wall: clean,
      homes: [
        [
          'w133641301',
          'R',
          {
            ...two(0.98),
            wall: warm,
            paint: '#2b4c4a',
            outrigger: [{ side: 'left', one: 1.5 }, room('right', 3, 1.5)],
          },
        ],
        [
          'w430553355',
          'L',
          { ...two(0.98), ...coat('#efeee9'), paint: '#7b8f86', outrigger: room('left', 2.5, 2) },
        ],
        ['w430553361', 'R', { ...two(1.2, 2), paint: '#39424c', outrigger: room('left', 3, 1.5) }],
      ],
    },
    // 41 to 65, thirteen cottages under one roof. Doors in pairs, chimneys between the pairs.
    {
      ...west,
      depth: 7.95,
      yard: plot(17.9),
      eaves: 5.15,
      ridge: 7.6,
      heads: [2.3, 4.75],
      tall: [1.55, 1.42],
      wall: warm,
      ...one(0.67, 0.9, 0.84),
      homes: [
        [
          'w133641310',
          'RLRLRLRLRLRLR',
          {
            each: {
              0: { wall: stock, paint: '#2d3f33', outrigger: room('right', 4, 1.2) },
              1: { paint: '#7e2d2b', outrigger: room('left', 2.8, 1) },
              2: { wall: clean, paint: '#dcdad1', outrigger: room('right', 4.2, 2.3) },
              3: { ...coat('#e7dcc3'), sill: '#d9ceb4', paint: '#40566e', outrigger: room('left', 2.8, 3.2) },
              4: { wall: stock, paint: '#26282b', outrigger: room('right', 3) },
              5: { paint: '#8a9a90', outrigger: room('left', 2.8) },
              6: { ...coat('#f0efea'), paint: '#29506a', outrigger: room('right', 3, 1.5) },
              7: { ...coat('#ebe9e1'), paint: '#5a2c2a', outrigger: room('left', 2.8, 1) },
              8: { wall: clean, paint: '#33524a', outrigger: room('right', 2.8, 2.6) },
              9: { ...coat('#f1e8d2'), paint: '#1f2226', outrigger: room('left', 2.8, 3.6) },
              10: { wall: stock, paint: '#e3e1d9', outrigger: room('right', 2.8, 1.4) },
              11: { ...coat('#eceae5'), paint: '#3c5f7a', outrigger: room('left', 2.8, 3) },
              12: {
                wall: clean,
                paint: '#593329',
                outrigger: room('left', 6.3, 0, { roof: 'shed', eaves: 4.9, ridge: 5.5 }),
              },
            },
          },
        ],
      ],
    },
    // 12 to 6. The house at the south end is wider than its outline.
    {
      ...east,
      depth: 7.2,
      eaves: 5.45,
      ridge: 7.85,
      wall: pale,
      stackWall: 'gault:#94845f',
      ...one(0.72, 0.9, 0.86),
      homes: [
        [
          'w133636139',
          'RLRL',
          {
            stretch: [0, 1.8],
            yard: { deep: 7.5, kind: 'fence', gate: 'right' },
            at: [3.35, 6.75, 10.2],
            each: {
              0: { paint: '#22357c', panes: [2, 2], stack: 'none', outrigger: room('right', 2.6, 2) },
              1: {
                paint: '#c08a35',
                doorStyle: 'plank',
                lintel: sand,
                outrigger: room('left', 2.7, 2),
              },
              2: {
                wall: clean,
                paint: '#1c1d1f',
                frame: '#7a6552',
                panes: [1, 1],
                stack: 'none',
                outrigger: room('right', 2, 3),
              },
              3: {
                wall: sooty,
                paint: '#2456a8',
                stack: 'none',
                // The end towards the yard is rendered, with two small high windows.
                sides: 'render:#e2d9c0',
                walls: {
                  right: {
                    lower: [
                      [0.5, 0.55, 1, 2.15, 0.34],
                      [0.86, 0.55, 1, 2.15, 0.34],
                    ],
                    upper: [],
                  },
                },
                panes: [2, 1],
                lower: [[0.52, 1.15, 1]],
                upperWindows: [[0.52, 1.05, 1]],
                loft: ['box'],
                outrigger: [room('left', 4.4, 0.8), { side: 'right', one: 5.4, low: 2.9 }],
              },
            },
          },
        ],
      ],
    },
    // 18 and 16
    {
      ...east,
      depth: 7.5,
      yard: plot(9.5),
      eaves: 5.3,
      ridge: 7.7,
      wall: sooty,
      pots: 4,
      homes: [
        [
          'w430553255',
          'R',
          {
            ...coat('#e6d3cc'),
            sill: '#cdbfae',
            paint: '#e8e7e3',
            doorStyle: 'fan',
            lower: [
              [0.52, 0.55, 1],
              [0.76, 0.55, 1],
            ],
            upperWindows: [
              [0.28, 0.72, 1],
              [0.74, 0.72, 1],
            ],
            outrigger: room('right', 2.5, 1),
          },
        ],
        [
          'w133636156',
          'L',
          {
            ...two(1.42, 2, 0.66),
            panes: [2, 1],
            lintel: 'render:#e6e0cf',
            sill: '#e3dccb',
            paint: '#23241f',
            doorStyle: 'long',
            // The end wall towards School Court is patched all over in red brick.
            sides: 'brick:#955b44',
            walls: { right: { lower: [], upper: [] } },
            outrigger: [room('left', 2, 1, { wall: sooty }), { side: 'right', one: 2.4, wall: sooty }],
          },
        ],
      ],
    },
    // 22 and 20, under red ridge tiles
    {
      ...east,
      depth: 6.9,
      yard: plot(11),
      eaves: 5.35,
      ridge: 7.6,
      wall: stock,
      crest: '#93503c',
      homes: [
        [
          'w430553285',
          'R',
          {
            ...two(1.35, 2),
            ...coat('#e8e1cf'),
            sill: '#a59b85',
            panes: [2, 3],
            paint: '#5a3b33',
            outrigger: room('right', 3, 4),
          },
        ],
        [
          'w133636137',
          'L',
          {
            ...two(1.05, 1, 0.76),
            wall: 'gault:#988a6d',
            paint: '#20242a',
            door: 0.8,
            // Boarded way through to the yard beside the front door.
            patches: [
              [0.4, 0.86, 0.06, 2.12, 'plank:#3f3a33'],
              [0.4, 1.06, 2.16, 2.44, white],
            ],
            outrigger: room('left', 3.3, 3),
            fences: [['fence', [4.62, 0.9], [5.6, 0.9], 1.9, '#5f5242']],
          },
        ],
      ],
    },
    // 26 and 24
    {
      ...east,
      depth: 6.6,
      yard: plot(12),
      eaves: 5.5,
      ridge: 7.5,
      wall: stock,
      crest: '#93503c',
      homes: [
        ['w430553295', 'R', { ...two(1.25, 2), wall: warm, paint: '#e6e4dc', outrigger: room('right', 2, 3) }],
        [
          'w133636154',
          'L',
          {
            ...two(1.15, 2, 0.72),
            ...coat('#aba09c', 'render'),
            sill: '#8f8580',
            paint: '#3a3536',
            outrigger: [room('left', 2.3, 3.8), { side: 'right', one: 4.4 }],
          },
        ],
      ],
    },
    // 34 to 28
    {
      ...east,
      depth: 7,
      yard: plot(16),
      eaves: 5.55,
      ridge: 7.85,
      wall: stock,
      homes: [
        [
          'w430553344',
          'R',
          { ...one(0.62, 1.1, 0.86), loft: ['box'], paint: '#e2e0d8', outrigger: room('right', 3) },
        ],
        [
          'w430553328',
          'L',
          {
            ...one(0.62, 1.1, 0.86),
            paint: '#4a5a72',
            outrigger: [room('left', 3), { side: 'right', one: 3 }],
          },
        ],
        [
          'w430553317',
          'R',
          {
            ...two(1),
            wall: warm,
            lintel: sand,
            loft: ['box'],
            paint: '#3a2c26',
            outrigger: room('right', 2.4, 1.5),
          },
        ],
        [
          'w133636161',
          'L',
          { ...two(1.1), paint: '#dddcd6', outrigger: [room('left', 3, 1), room('right', 2.6, 1)] },
        ],
      ],
    },
    // 64 to 40, thirteen homes under one roof. 64 was a corner shop.
    {
      ...east,
      edge: 4,
      depth: 7.4,
      yard: plot(19.8),
      eaves: 5.05,
      ridge: 7.6,
      heads: [2.32, 4.68],
      tall: [1.55, 1.4],
      wall: stock,
      ...one(0.7, 0.98, 0.9),
      homes: [
        [
          'w133636150',
          'LRLRLRLRLRLRL',
          {
            at: [4.55, 9.75, 13.35, 17.8, 22.25, 26.7, 31.15, 35.6, 40.05, 44.5, 48.95, 53.4],
            each: {
              // White timber and boards below and bricks above. The corner is cut off below the first
              // floor only: the kit leaves both floors open, and places/catharineSouth.ts adds the
              // bricks over it, the lead roof and the door.
              0: {
                wall: 'render:#e9e7e0',
                upper: warm,
                split: 2.86,
                splay: { size: 1.2, door: true, parapet: -0.15 },
                doorStyle: 'none',
                paint: '#7d8a99',
                frame: '#efeee9',
                glazing: 'top',
                lintel: 'render:#e9e7e0',
                upperLintel: white,
                lower: [[0.66, 1.75, 3]],
                upperWindows: [[0.58, 1.05, 1]],
                roofLights: [0.4, 0.72],
                loft: ['lights', 'box'],
                rear: [3.3, 5, 'lean'],
                yard: { deep: 14, kind: 'wall', gate: 'none' },
                gardenWall: stock,
                allHeads: true,
                walls: {
                  left: {
                    door: 0.53,
                    lower: [[0.83, 1.5, 3]],
                    upper: [
                      [0.34, 0.84, 1],
                      [0.77, 0.84, 1],
                    ],
                  },
                },
                outrigger: false,
                stack: 'none',
              },
              1: {
                door: 1.75,
                lower: [[0.76, 0.86, 1]],
                upperWindows: [
                  [0.76, 0.86, 1],
                  [0.2, 0.82, 1],
                ],
                paint: '#1d6f66',
                // Teal boards close the way through to the yard.
                patches: [
                  [0.14, 0.86, 0.06, 2.05, 'plank:#2a7a72'],
                  [0.14, 1.05, 2.1, 2.38, white],
                ],
                outrigger: room('left', 3.2, 0.9),
              },
              2: { paint: '#22316e', lintel: sand, outrigger: room('right', 2.5) },
              3: { wall: warm, paint: '#3a3f3c', outrigger: room('left', 2.8, 1.4) },
              4: { wall: sooty, paint: '#6b2c2a', outrigger: room('right', 2) },
              5: { wall: clean, paint: '#dedcd2', outrigger: room('left', 2.4) },
              6: { ...coat('#efeeea'), paint: '#2b4a68', outrigger: room('right', 1.6, 1) },
              7: { ...coat('#efeeea'), paint: '#e6e5df', outrigger: room('left', 2.8) },
              8: { ...coat('#f1efe8'), paint: '#30353a', outrigger: room('right', 2.4) },
              9: {
                ...coat('#edece9'),
                paint: '#7f3530',
                outrigger: [{ side: 'left', one: 1.2 }, room('right', 2.8, 1)],
              },
              10: { ...coat('#eae8e0'), paint: '#466457', outrigger: room('left', 2.8, 3) },
              11: { wall: sooty, paint: '#e4e2da', outrigger: room('right', 1.8, 1) },
              12: { paint: '#46362f', outrigger: room('left', 2.8, 2) },
            },
          },
        ],
      ],
    },
  ],
  // By the end wall of 16 and in front of 40, both on the photographs.
  posts: [
    [0, 1, 34, 'pole'],
    [0, 1, 84.9, 'pole'],
  ],
  // Nearly bumper to bumper on the east side. In the street each car stands half on
  // the pavement. Here all four wheels are on the road, so that walkers get by.
  parking: [
    [0, 43.7, 1.92, 6],
    [0, 49.9, 1.92, 2],
    [0, 55.9, 1.92, 4],
    [0, 65, 1.92, 2],
    [0, 75.4, 1.92, 0],
    [0, 81.4, 1.92, 1],
    [0, 95.4, 1.92, 2],
    [0, 101.5, 1.92, 6],
    [0, 107.6, 1.92, 3],
    [0, 116.2, 1.92, 4],
    [0, 122.4, 1.92, 2],
    [0, 131, 1.92, 6],
    [0, 26.6, -1.92, 6],
    [0, 36.6, -1.92, 0],
    [0, 47.8, -1.92, 2],
    [0, 53.6, -1.92, 4],
    [0, 75, -1.92, 3],
    [0, 86.4, -1.92, 1],
    [0, 97.8, -1.92, 4],
    [0, 104, -1.92, 7],
    [0, 116, -1.92, 2],
    [0, 127.4, -1.92, 5],
  ],
} satisfies StreetStudy
