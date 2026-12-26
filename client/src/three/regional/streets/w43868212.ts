import type { Outrigger } from '../homeTerraceTypes'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Sedgwick Street around St Philip's Road: 42 to 56 south of it, 58 to 90 and
// 75 to 93 north of it. Small two-storey houses of the 1880s straight on the
// pavement. Left is the higher number on the east side and the lower one on the
// west side.
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019:
// eaves, ridges, box lofts, chimneys, the hipped corner of 56 and the rooms behind
// each house. The survey shows the east fronts about 1.6 m further east than the
// outlines, which are kept because the road and the next homes follow them.
// Seen in photographs:
//   https://capturingcambridge.org/romsey/sedgwick-street/60-sedgwick-street-1-danesbury-terrace/
//   (online by September 2021), 64 to 58 with the end wall of 58
//   https://www.geograph.org.uk/photo/7638895 (28 October 2023), the walls of 56 and
//   58 along St Philip's Road
//   https://www.homebuilding.co.uk/features/why-i-chose-sips-for-my-project (23 October
//   2020), the front of 75 beside the new house at 73
// Estimated: all other fronts, their paint and door colours, the front of 56 and all
// windows at the rear. Doors without a photograph follow the chimneys and the rooms
// behind. House numbers in the long outlines come from counting both. The seventeen
// homes of the long row are drawn equally wide.

/** Board fences round the gardens, which meet those of the next street half way. Their lines are estimates. */
const plot = (deep: number): HomeChange['yard'] => ({ deep, kind: 'fence', gate: 'none' })

const sooty = 'gault:#766b55',
  brown = 'gault:#94866a',
  stock = 'gault:#a08f6c',
  warm = 'gault:#ab996f',
  clean = 'gault:#bba77a',
  pale = 'gault:#c0b594'
const white = 'render:#eceae2',
  red = 'brick:#93503f'
const slates = '#5e5f62',
  black = '#1f2022'

/** One sash over another, away from the door. */
const one = (at = 0.68, low = 0.92, up = 0.84): HomeChange => ({
  lower: [[at, low, 1]],
  upperWindows: [[at, up, 1]],
})
/** Two sashes upstairs over one or a pair. */
const two = (low = 1.05, lights = 1, at = 0.67): HomeChange => ({
  lower: [[at, low, lights]],
  upperWindows: [
    [0.25, 0.76, 1],
    [0.73, 0.8, 1],
  ],
})
/** The front under one coat, with its heads and sills. */
const coat = (colour: `#${string}`, finish: 'painted' | 'render' = 'painted'): HomeChange => ({
  coat: `${finish}:${colour}`,
  lintel: `render:${colour}`,
})
/** Rooms behind one side of the house, half of a gable shared with the next home. */
const half = (side: 'left' | 'right', two: number, one = 0, about: Outrigger = {}): Outrigger => ({
  side,
  two,
  one,
  roof: 'shed',
  eaves: 4.7,
  ridge: 6.2,
  low: 2.5,
  ...about,
})
/** Lower rooms whose roof falls away from the house. */
const lean = (side: 'left' | 'right', two: number, one = 0, about: Outrigger = {}): Outrigger => ({
  side,
  two,
  one,
  roof: 'lean',
  eaves: 4.4,
  ridge: 5.1,
  low: 2.3,
  ...about,
})

const row = {
  type: 'lintelRow',
  heads: [2.34, 4.84],
  tall: [1.58, 1.46],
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
const west = { ...row, edge: 0 },
  east = { ...row, edge: 2 }

/** Roof over 90 to 84, and the one over 68 to 58. */
const north = { eaves: 5.35, ridge: 7.9 },
  danesbury = { eaves: 5.55, ridge: 7.95 }

export default {
  footway: 1.5,
  tarmac: true,
  homes: [
    // 90 to 58, seventeen homes in one row. The doors stand in pairs below the chimneys.
    // 66 to 60 are Danesbury Terrace. The roof steps down over the seven
    // homes in the middle.
    {
      ...east,
      depth: 7.8,
      yard: plot(18.7),
      eaves: 5.2,
      ridge: 7.45,
      wall: brown,
      stack: 'door',
      stackWall: 'gault:#776b57',
      ...one(),
      homes: [
        [
          'w133491530',
          'RLRLLRLRLRRLRLRLR',
          {
            each: {
              0: { ...north, paint: '#6f2f2b', outrigger: lean('left', 4.4, 0, { eaves: 4.9, ridge: 5.4 }) },
              1: { ...north, wall: stock, paint: '#2f4a58', loft: ['box'], outrigger: lean('right', 3.6, 2.3) },
              2: {
                ...north,
                ...coat('#ece7da'),
                paint: '#33453c',
                loft: ['box'],
                outrigger: lean('left', 3.6, 1.2),
              },
              3: { ...north, paint: '#dedbd0', outrigger: lean('right', 3, 1.5) },
              4: {
                wall: stock,
                paint: '#25344a',
                outrigger: [{ side: 'left', one: 2.2, low: 2.4 }, lean('right', 2.6)],
              },
              5: { wall: warm, paint: '#5b2c33', outrigger: lean('left', 2.6) },
              6: { paint: '#e4e2da', outrigger: lean('right', 2.3) },
              7: { ...coat('#f0eee7'), paint: '#4b6a7a', outrigger: lean('left', 2.3, 1) },
              8: { wall: stock, paint: '#2d3b33', outrigger: lean('right', 2.2) },
              9: { paint: '#26282b', doorStyle: 'half', outrigger: lean('left', 2.7, 4.3) },
              10: { wall: stock, paint: '#74332c', outrigger: lean('left', 3.4, 2) },
              11: {
                ...danesbury,
                ...coat('#e9dfc8'),
                sill: '#dcd2ba',
                paint: '#3c4f63',
                outrigger: lean('right', 3.6),
              },
              12: { ...danesbury, arch: 'scalloped', paint: '#d9d6cb', outrigger: lean('left', 3.6) },
              // Brick red paint with brown casements
              13: {
                ...danesbury,
                ...coat('#ad5747'),
                sill: '#7c3d31',
                frame: '#5b3026',
                glazing: 'plain',
                lower: [[0.66, 1.05, 2]],
                upperWindows: [[0.66, 0.98, 2]],
                plinth: 'render:#2a2a2b',
                paint: '#5b3026',
                gutter: '#5a372d',
                outrigger: lean('right', 3.2, 3.5),
              },
              14: {
                ...danesbury,
                wall: sooty,
                arch: 'scalloped',
                panes: [1, 1],
                paint: black,
                doorStyle: 'half',
                lintel: 'render:#d6d5cf',
                sill: '#c5c1b6',
                plinth: 'render:#8b857a',
                outrigger: lean('left', 2.6, 4.4),
              },
              15: {
                ...danesbury,
                wall: sooty,
                arch: 'scalloped',
                reveals: black,
                panes: [1, 1],
                paint: black,
                doorStyle: 'fan',
                sill: '#26272a',
                plinth: 'render:#2b2b2d',
                outrigger: lean('right', 2.7, 3),
              },
              // 58 cuts the corner under a raised front of brick. Its door is in the end wall.
              16: {
                ...danesbury,
                wall: sooty,
                arch: 'scalloped',
                reveals: black,
                splay: { size: 1.1, ground: true, window: true, parapet: 0.8 },
                // Its walls are in places/plans/sedgwickMiddle.ts.
                yard: false,
                panes: [1, 1],
                sill: '#26272a',
                plinth: 'render:#2b2b2d',
                doorStyle: 'none',
                paint: black,
                stack: 'none',
                lower: [[0.47, 1, 1]],
                upperWindows: [[0.47, 0.92, 1]],
                roofLights: [0.72],
                walls: {
                  right: {
                    door: 0.5,
                    lower: [
                      [0.19, 0.98, 1],
                      [0.77, 0.95, 1],
                    ],
                    upper: [
                      [0.45, 0.5, 1],
                      [0.71, 0.8, 1],
                    ],
                  },
                },
                outrigger: lean('left', 2.5, 0, { wide: 3.7 }),
              },
            },
          },
        ],
      ],
    },
    // 56 to 48. Red bands and heads as on the side wall of 56, which turns the corner
    // below a hipped roof and runs on along St Philip's Road.
    {
      ...east,
      depth: 7.75,
      yard: plot(17.8),
      eaves: 5.25,
      ridge: 7.75,
      wall: pale,
      sides: pale,
      lintel: red,
      arch: 'gauged',
      band: red,
      bandAt: [0.8, 2.38, 2.58],
      bandHigh: 0.075,
      cogged: 'none',
      ...two(1.2, 2),
      homes: [
        [
          'w430553411',
          'R',
          {
            roof: ['hip', 'gable'],
            doorStyle: 'none',
            paint: '#e9e8e3',
            stack: 'none',
            // The fence behind it is in places/plans/sedgwickMiddle.ts, as is the wall of 93.
            yard: false,
            lower: [[0.5, 1.35, 2]],
            upperWindows: [
              [0.27, 0.8, 1],
              [0.72, 0.8, 1],
            ],
            walls: {
              left: { door: 0.41, lower: [[0.08, 0.86, 1]], upper: [] },
            },
            outrigger: {
              side: 'left',
              wide: 4.2,
              two: 4.5,
              one: 3,
              roof: 'gable',
              eaves: 5.2,
              ridge: 6.95,
              low: 2.3,
            },
          },
        ],
        [
          'w430553408',
          'R',
          {
            wall: clean,
            paint: '#2c3d4f',
            outrigger: [{ side: 'left', one: 4.2, low: 2.5 }, half('right', 3.4, 2.6)],
          },
        ],
        [
          'w430553405',
          'L',
          { paint: '#7a322c', loft: ['box'], outrigger: half('left', 5.2, 1, { wide: 2.9 }) },
        ],
        [
          'w430553400',
          'R',
          {
            ...coat('#ece9df'),
            paint: '#36503f',
            outrigger: [{ side: 'left', one: 4.5, low: 2.5, wide: 1.6 }, half('right', 5.3)],
          },
        ],
        ['w133491533', 'L', { wall: clean, paint: '#26282b', outrigger: half('left', 3.4, 2.3, { wide: 3 }) }],
      ],
    },
    // 46 and 44
    {
      ...east,
      depth: 7.75,
      yard: plot(17.8),
      eaves: 5.35,
      ridge: 7.85,
      wall: warm,
      ...two(1.05),
      homes: [
        [
          'w430553389',
          'R',
          { paint: '#dfddd3', loft: ['box'], outrigger: lean('right', 2.8, 2.2, { wide: 2.6 }) },
        ],
        [
          'w133491493',
          'L',
          {
            ...coat('#e3d8c4'),
            sill: '#d6cbb5',
            paint: '#3f5a68',
            outrigger: lean('left', 2.8, 1.8, { wide: 3 }),
          },
        ],
      ],
    },
    // 42, the left half of a pair with 40
    {
      ...east,
      depth: 7.7,
      yard: plot(17.8),
      eaves: 5.3,
      ridge: 7.8,
      wall: stock,
      ...two(1.2, 2),
      homes: [
        [
          'w430553378',
          'R',
          { paint: '#5c2f2c', loft: ['box'], outrigger: half('right', 4.8, 1.6, { ridge: 5.7 }) },
        ],
      ],
    },
    // 75 and 77, a pair with bays, red courses and red cogging under the eaves. The front
    // of 77 is taken from its other half.
    {
      ...west,
      depth: 7.5,
      yard: plot(18),
      eaves: 5.35,
      ridge: 7.75,
      wall: stock,
      sides: brown,
      lintel: 'render:#dfdacb',
      heads: [2.4, 4.92],
      tall: [1.58, 1.42],
      band: red,
      bandAt: [0.62, 2.77, 3.4, 4.2],
      bandHigh: 0.075,
      bandOn: 'front',
      dentil: red,
      cogged: 'eaves',
      potColour: '#a4543b',
      bay: {
        shape: 'canted',
        storeys: 1,
        wide: 2.1,
        out: 0.55,
        top: 'hip',
        lights: 1,
        at: 0.68,
        base: 'gault:#8f8064',
        paint: '#ebe5d5',
      },
      lower: [],
      upperWindows: [
        [0.33, 0.76, 1],
        [0.77, 0.76, 1],
      ],
      homes: [
        [
          'w133504443',
          'R',
          { paint: '#4b3350', pipes: 'corner', loft: ['box'], outrigger: half('right', 3.6, 3.2, { wide: 3 }) },
        ],
        ['w430553435', 'L', { wall: warm, paint: '#e2e0d7', outrigger: half('left', 3.7, 3.2) }],
      ],
    },
    // 79 stands by itself.
    {
      ...west,
      depth: 7.8,
      yard: plot(18),
      eaves: 5.45,
      ridge: 8.4,
      wall: stock,
      ...two(1.3, 2),
      homes: [
        [
          'w133504440',
          'R',
          {
            paint: '#233a56',
            loft: ['box'],
            outrigger: {
              side: 'right',
              wide: 4.1,
              two: 4.8,
              one: 2.8,
              roof: 'gable',
              eaves: 4.75,
              ridge: 6.1,
              low: 2.5,
            },
          },
        ],
      ],
    },
    // 81 and 83, with the chimney between them
    {
      ...west,
      depth: 7.8,
      yard: plot(18),
      eaves: 5.3,
      ridge: 7.95,
      wall: brown,
      ...one(0.64, 1.05, 0.95),
      homes: [
        [
          'w133504447',
          'L',
          { paint: '#6d3b2e', loft: ['box'], outrigger: lean('left', 3.2, 1, { wide: 2.4 }) },
        ],
        [
          'w430553444',
          'R',
          {
            ...coat('#f0ede4'),
            paint: '#59707c',
            outrigger: [{ side: 'left', one: 1.2 }, half('right', 3, 4.4, { ridge: 5.9, low: 2.6, wide: 2.8 })],
          },
        ],
      ],
    },
    // 85 to 93, one roof, with deep rooms in pairs behind it.
    {
      ...west,
      depth: 7.3,
      // The place paves up to the walls.
      garden: 'none',
      eaves: 5.4,
      ridge: 7.9,
      wall: stock,
      ...two(1.05),
      homes: [
        [
          'w133504436',
          'LRLRL',
          {
            each: {
              0: { paint: '#3b4a3d', outrigger: half('left', 4.8, 3.2, { eaves: 4.6, ridge: 5.8 }) },
              1: {
                wall: warm,
                paint: '#dcd9ce',
                outrigger: half('right', 5, 4.2, { ridge: 6.4, low: 2.7, wide: 3 }),
              },
              2: {
                ...coat('#e8e2d3'),
                paint: '#6e2f2f',
                outrigger: half('left', 5, 4.2, { ridge: 6.4, low: 2.7, wide: 2.9 }),
              },
              3: { paint: '#2b3444', outrigger: half('right', 5, 4.5, { ridge: 6.4, low: 2.7, wide: 2.9 }) },
              4: {
                wall: clean,
                paint: '#8c4a35',
                outrigger: half('left', 5, 4.5, { ridge: 6.4, low: 2.7, wide: 2.9 }),
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
