import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Thoday Street from Mill Road to St Philip's Road, 1 to 70, and the low house 66a
// and 66b Catharine Street on the lane north of the crossing. School Court and the
// corner with Mill Road have models of their own. The street runs on in w3959590.ts.
// Left and right are as seen from the street: the odd numbers rise from left to
// right, the even ones fall.
//
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019:
// eaves, ridges, chimneys, rooms behind the houses and boxes on the rear roofs.
// Seen in photographs:
//   https://www.geograph.org.uk/photo/6499520 (5 June 2020), 34 to 42: red courses,
//   three narrow sashes below, heads painted white or of yellow bricks, stacks with
//   red and buff pots
//   https://capturingcambridge.org/romsey/thoday-street/ (September 2021), 8, 10 and
//   12 in plain dark brick with white heads, 18, the rendered front of 20 with its
//   stone of 1887, and 50 with the arched passage and the stone of 1902
//   https://www.geograph.org.uk/photo/4956311 (19 February 2016), the end wall of 39
// Estimated: the fronts of 1 to 11, 13 to 37, 24 to 32, 52 to 70, 6A and 22, which no
// free photograph shows. They follow the houses beside them. A front door stands on
// the side of the rooms behind the house, away from the chimney, as in every
// photograph of the street. The doors of 6A and 22 and all of 66a and 66b are guesses.
const white = 'render:#efede6',
  yellow = 'gault:#cda75f'
const brown = 'gault:#a28f68',
  dark = 'gault:#93825f',
  sooty = 'gault:#87795c',
  smoked = 'gault:#7a6d5a',
  clean = 'gault:#c5b07d'
const red = 'brick:#a4553f'
const black = '#1e2023',
  navy = '#26384d',
  green = '#23402f',
  wine = '#7c2528',
  pale = '#e9e8e3',
  teal = '#8db3ac',
  grey = '#5d7484'

const terrace = {
  roof: 'gable',
  lintel: white,
  sill: '#eceae2',
  frame: '#f1f0ea',
  trim: '#3a3a38',
  gutter: '#26282a',
  cover: 'slate:#66686c',
  stackRows: 1,
  pots: 6,
  garden: 'paved',
} satisfies HomeChange
/** Before 1890: dark brick, white heads, one sash over another and blank wall over the door. */
const plain = {
  ...terrace,
  type: 'lintelRow',
  wall: dark,
  sides: dark,
  heads: [2.4, 4.85],
  tall: [1.58, 1.46],
  lower: [[0.66, 0.95, 1]],
  upperWindows: [[0.66, 0.95, 1]],
  door: 0.7,
  scraper: true,
} satisfies HomeChange & { type: 'lintelRow' }
/** About 1902: two pairs of red courses, a cogged cornice, three sashes below, two and one above. */
const banded = {
  ...terrace,
  type: 'bandedRow',
  wall: brown,
  sides: brown,
  band: red,
  bandAt: [2.46, 2.66, 3.24],
  bandHigh: [0.075, 0.075, 0.15],
  bandOn: 'front',
  dentil: red,
  cogged: 'eaves',
  heads: [2.46, 4.9],
  tall: [1.66, 1.48],
  lower: [[0.67, 1.6, 3]],
  upperWindows: [
    [0.2, 0.66, 1],
    [0.69, 1.22, 2],
  ],
  door: 0.72,
} satisfies HomeChange & { type: 'bandedRow' }
/** Yellow gauged bricks over the openings, as at 36 and 40. */
const unpainted = { lintel: yellow, arch: 'gauged' } as const
/** One coat over the bricks of the front. */
const coat = (colour: `#${string}`, finish: 'painted' | 'render' = 'painted'): HomeChange => ({
  coat: `${finish}:${colour}`,
})
/** Rooms on two floors under a falling roof with a scullery behind. */
const wing = { two: 2.5, one: 2 }
/** Board fences round the gardens, which end half way to those of the next street. Their lines are estimates. */
const plot = (deep: number): HomeChange['yard'] => ({ deep, kind: 'fence', gate: 'none' })

export default {
  tarmac: true,
  // Poles on the east pavement between the front doors. Their places are estimates.
  // Lamps, kerbs and cars are in places/plans/thodaySouth.ts.
  posts: [
    [0, -1, 17, 'pole'],
    [1, -1, 21.3, 'pole'],
    [1, -1, 69, 'pole'],
    [2, -1, 9.2, 'pole'],
  ],
  homes: [
    // 1 to 11.
    {
      ...plain,
      edge: 0,
      eaves: 5.7,
      ridge: 7.8,
      depth: 7.85,
      outrigger: { two: 2.2, one: 1 },
      yard: plot(20.5),
      homes: [
        [
          'w133631867',
          'LRLRLR',
          {
            each: {
              0: { paint: navy },
              1: { paint: wine, outrigger: { two: 2.2, one: 3 } },
              2: { ...coat('#e6e2d6'), paint: black },
              3: { wall: sooty, paint: green },
              4: { paint: pale },
              5: { paint: grey, loft: ['light'] },
            },
          },
        ],
      ],
    },
    // 13 to 39. Boxes on the rear roofs of 17, 25 and 37.
    {
      ...banded,
      edge: 0,
      eaves: 5.7,
      ridge: 7.8,
      depth: 7.6,
      outrigger: wing,
      // A shared path runs between these fences and those of Catharine Street.
      yard: plot(20.5),
      homes: [
        [
          'w133631860',
          'RLRLRLRLRLRLRL',
          {
            each: {
              0: { paint: black },
              1: { ...unpainted, paint: green },
              2: { paint: wine, loft: ['box'] },
              3: { ...unpainted, wall: clean, paint: navy },
              4: { wall: sooty, paint: pale },
              5: { ...coat('#e9e5d9'), paint: grey },
              6: { ...unpainted, paint: black, loft: ['box'] },
              7: { paint: teal },
              8: { ...unpainted, wall: sooty, paint: navy },
              9: { paint: wine, loft: ['light'] },
              10: { wall: clean, paint: green },
              11: { ...coat('#ddd7c7', 'render'), paint: black },
              12: { ...unpainted, paint: pale, loft: ['box'] },
              // 39 on the corner: a wide sash between two narrow ones, one above it, and a
              // window beside the corner in the wall to St Philip's Road.
              13: {
                paint: teal,
                reveals: '#efede6',
                lower: [[0.64, 1.45, 3]],
                wideMiddle: true,
                upperWindows: [
                  [0.2, 0.66, 1],
                  [0.64, 0.95, 1],
                ],
                walls: { right: { lower: [[0.2, 0.85, 1]], upper: [] } },
                outrigger: { two: 3.4, one: 1 },
                yard: { deep: 17, gate: 'left', kind: 'fence' },
              },
            },
          },
        ],
      ],
    },
    // 8 to 20. 20 is Limetree Cottage, wider than the rest, with its door at the side.
    {
      ...plain,
      edge: 2,
      at: [4.9, 8.65, 12.4, 16.15, 19.9, 23.65],
      eaves: 5.3,
      ridge: 7.5,
      depth: 7.7,
      roof: ['hip', 'gable'],
      heads: [2.36, 4.82],
      tall: [1.55, 1.42],
      outrigger: { two: 2.1, one: 1 },
      yard: plot(21.5),
      homes: [
        [
          'w133631865',
          'RRLRLRL',
          {
            each: {
              0: {
                coat: 'render:#e9e6da',
                sides: 'render:#e9e6da',
                plinth: 'render:#2b2c2d',
                doorStyle: 'none',
                scraper: false,
                glazing: 'top',
                heads: [2.3, 4.85],
                tall: [1.28, 1.2],
                lower: [[0.5, 1.9, 2]],
                upperWindows: [[0.5, 1.75, 2]],
                lintel: 'render:#e9e6da',
                sill: '#5b5148',
                plaque: [0.5, 3.0, 0.8, 0.36, 'LIMETREE COTTAGE. 1887.'],
                stack: 'none',
                outrigger: { side: 'left', two: 2.5, one: 4.5 },
              },
              1: { paint: green },
              2: { wall: sooty, paint: navy },
              3: { ...coat('#e4dfd0'), paint: grey },
              4: { paint: wine },
              // Patterned glass over panels at 10, small panes at 8.
              5: { paint: black, doorStyle: 'tall' },
              6: {
                paint: '#232528',
                doorStyle: 'half',
                lower: [[0.66, 1.3, 2]],
                upperWindows: [[0.66, 1.2, 2]],
              },
            },
          },
        ],
      ],
    },
    // 22, narrow, between two gaps. Its ridge runs back from the street.
    {
      ...plain,
      type: 'lintelRow',
      edge: 4,
      ridges: 'across',
      roof: 'hip',
      eaves: 5.6,
      ridge: 8,
      depth: 7.9,
      wall: brown,
      sides: brown,
      lower: [[0.66, 1.1, 1]],
      upperWindows: [
        [0.2, 0.68, 1],
        [0.68, 1, 1],
      ],
      rear: [3.5, 4.2, 'gable'],
      outrigger: false,
      yard: plot(21.5),
      homes: [['w133631874', 'L', { paint: navy }]],
    },
    // 24 to 30, with a box on the rear roof of 28.
    {
      ...plain,
      edge: 2,
      eaves: 5.8,
      ridge: 8,
      depth: 7.35,
      wall: brown,
      sides: brown,
      outrigger: { two: 2.7, one: 1 },
      yard: plot(21.5),
      homes: [
        [
          'w133631868',
          'RLRL',
          {
            each: {
              0: { paint: black },
              1: { paint: teal, loft: ['box'] },
              2: { ...coat('#ebe7dc'), paint: green },
              3: { wall: sooty, paint: wine },
            },
          },
        ],
      ],
    },
    // 32 to 42, the tallest chimneys of the street. The roof runs on to 44: the survey has
    // the ridge and a chimney where the outlines leave 1.3 m open.
    {
      ...banded,
      edge: 2,
      stretch: [0.65, 0],
      eaves: 5.8,
      ridge: 8.1,
      depth: 7.6,
      outrigger: { two: 3, one: 1 },
      stackHigh: 1.15,
      yard: plot(21),
      homes: [
        [
          'w133631857',
          'RLRLRL',
          {
            each: {
              0: { paint: navy },
              1: { ...unpainted, paint: '#a3262b' },
              2: { wall: clean, ...unpainted, frame: '#2b2c2e', paint: black },
              3: { ...unpainted, paint: '#a9c3a5' },
              4: { paint: black },
              5: { wall: sooty, paint: green },
            },
          },
        ],
      ],
    },
    // 44 to 70, with the passage and the stone of 1902 at 50.
    {
      ...banded,
      edge: 2,
      stretch: [0, 0.65],
      eaves: 5.8,
      ridge: 8.1,
      depth: 7.9,
      outrigger: wing,
      // The path to Ross Street runs behind the gardens.
      yard: { deep: 19, gate: 'left', kind: 'fence' },
      stackHigh: 1.15,
      homes: [
        [
          'w133631871',
          'RLRLRLRLRLRLRL',
          {
            each: {
              0: { paint: green, loft: ['box'] },
              1: { ...unpainted, paint: black },
              2: { wall: sooty, paint: navy },
              3: { ...coat('#e8e4d8'), paint: wine },
              4: { ...unpainted, paint: pale },
              5: { paint: grey },
              6: { wall: clean, ...unpainted, paint: green, loft: ['light'] },
              7: { paint: black },
              8: { ...coat('#e2dccc', 'render'), paint: navy },
              9: { ...unpainted, wall: sooty, paint: teal },
              // 50 and 48 are of the darkest brick of the row.
              10: {
                wall: smoked,
                passage: [0.86, 1.1, 'arch'],
                plaque: [0.86, 4.3, 0.62, 0.34, '1902'],
                lower: [[0.48, 1.5, 3]],
                upperWindows: [
                  [0.14, 0.95, 1],
                  [0.48, 0.95, 1],
                ],
                paint: black,
              },
              11: { wall: smoked, paint: wine },
              12: { ...unpainted, paint: navy },
              13: { paint: pale },
            },
          },
        ],
      ],
    },
    // 6A, a small house of the late twentieth century beside 8.
    {
      type: 'infill',
      edge: 4,
      eaves: 5.1,
      ridge: 7.5,
      depth: 8.5,
      roof: 'gable',
      wall: 'gault:#b8a478',
      gutter: '#26282a',
      garden: 'paved',
      drive: 'none',
      lower: [[0.68, 1.35, 2]],
      upperWindows: [[0.6, 1.35, 2]],
      rear: 5,
      homes: [['w133631853', 'R', { paint: navy }]],
    },
    // 66a and 66b Catharine Street. The first floor lies in the roof.
    {
      type: 'infill',
      road: 'w962623429',
      edge: 0,
      eaves: 3.9,
      ridge: 5.9,
      roof: 'gable',
      wall: 'gault:#b8a478',
      garden: 'none',
      lower: [[0.68, 1.3, 2]],
      upperWindows: [],
      loft: ['lights'],
      homes: [['w962623430', 'RL', { each: { 0: { paint: green }, 1: { paint: navy } } }]],
    },
  ],
} satisfies StreetStudy
