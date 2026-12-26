import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Geldart Street. The old houses went by the 1970s. South side: a row of the 1980s,
// 15 to 18, then 14, 14a and 14b of about 2010 in smooth buff brick. North side: low
// flats 1 to 12 behind shrubs. 19 and 20 stand behind the row at the parking court.
//
// Seen on photographs:
// https://www.geograph.org.uk/photo/5309756 (14b and 15 to 18, 13 March 2017)
// https://www.geograph.org.uk/photo/3158841 (14 and 14a, 30 September 2012)
// https://www.geograph.org.uk/photo/734408 (east ends of 15 and of the flats, 23 March 2008)
//
// Measured: eaves, ridges, wings and the lines of the walls, Environment Agency 1 m
// height survey flown on 11 December 2019. The mapped outlines of 14, 14a and 14b lie
// 3 m too near the street and the pair ends 4 m before its mapped east end.
//
// Estimated: every window and door of the flats and of 19 and 20, all rear walls, and
// the colours of doors which the photographs do not show.
const white = '#f0efea',
  red = 'brick:#8b4a3c'

/** The estate of the 1980s in greyish pink brick. */
const row: Omit<HomeRow, 'homes'> = {
  type: 'estateRow',
  edge: 2,
  setBack: 1.2,
  depth: 7.9,
  levels: [11.3, 13.15],
  wall: 'gault:#b7a79a',
  cover: 'concrete:#4b4a4b',
  crest: '#454546',
  trim: white,
  gutter: '#1f2022',
  frame: white,
  sill: '#b9b0a2',
  band: red,
  bandAt: [3.45, 4.95],
  bandHigh: 0.12,
  lintel: 'render:#c3b8a2',
  upperLintel: red,
  heads: [2.15, 4.95],
  tall: [1.75, 1.3],
  door: 3.7,
  doorStyle: 'half',
  // A small window at the outer end, a tall one beside the party wall.
  lower: [
    [0.21, 1.15, 2, 2.15, 0.95],
    [0.8, 0.85, 2],
  ],
  upperWindows: [
    [0.22, 0.95, 2],
    [0.78, 0.95, 2],
  ],
  garden: 'wall',
  gardenWall: 'gault:#8f7f6c',
  divider: 'wall',
}
// Even buff brick, lighter than its old neighbours.
const smooth = 'gault:#dcc59c',
  dressing = 'render:#cfbf9f'
/** The houses of about 2010. */
const newer: Omit<HomeRow, 'homes'> = {
  type: 'townHouse',
  edge: 2,
  setBack: 3.1,
  wall: smooth,
  stackWall: smooth,
  cover: 'slate:#5f656c',
  crest: '#5a5f66',
  trim: '#f2f1ec',
  gutter: '#1f2022',
  frame: white,
  lintel: dressing,
  sill: '#cfbf9f',
  glazing: 'sash',
  porch: 'round',
  doorStyle: 'panel',
  paint: '#1f2123',
  loft: [],
  garden: 'rail',
  railFoot: 0.16,
  gardenWall: smooth,
  divider: 'rail',
}
/** Low flats, two in each outline with their doors side by side. */
const flats: Omit<HomeRow, 'homes'> = {
  type: 'lowSemi',
  edge: 0,
  setBack: 1.1,
  depth: 7.3,
  levels: [10.6, 12.07],
  wall: 'gault:#aa8b6b',
  cover: 'concrete:#6b5a4e',
  crest: '#5d4e44',
  trim: '#54463b',
  gutter: '#2b2623',
  frame: white,
  sill: '#8b4a3c',
  band: red,
  bandAt: [2.55, 4.5],
  bandHigh: 0.12,
  heads: [2.1, 4.45],
  tall: [1.15, 1.1],
  porch: 'lean',
  porchSize: [2.6, 0.8],
  porchShared: true,
  hood: 'concrete:#6b5a4e',
  paint: '#4a3a30',
  lower: [[0.68, 1.25, 2]],
  upperWindows: [[0.68, 1.25, 2]],
  garden: 'beds',
}

export default {
  tarmac: true,
  posts: [
    [0, 1, 31.5, 'lamp'],
    [0, 1, 82, 'lamp'],
  ],
  parking: [
    [0, 50, 1.9, 1],
    [0, 56.2, 1.9, 4],
    [0, 62.6, 1.9, 0],
    [0, 74, 1.9, 3],
  ],
  homes: [
    // A gable at the rear stands over each party wall with the tall windows.
    {
      ...row,
      homes: [
        [
          'w52116757',
          'L',
          {
            paint: '#5a4a80',
            add: [
              { at: [5.3, 7.95, 7.9, 9.5], wing: [5.5, 7.1, 'gable'], under: [5.3, 10.5] },
              // Slated hood over the side door.
              {
                at: [-0.85, 0, 2.9, 5.6],
                wing: { eaves: 2.2, ridge: 2.95, roof: 'lean', open: 2.1, cover: 'slate:#5f656c' },
              },
            ],
            walls: { left: { door: 0.42, upper: [[0.3, 0.6, 1]] } },
          },
        ],
        [
          'w52116756',
          'R',
          {
            paint: '#8fa9bd',
            add: [{ at: [0, 2.6, 7.9, 9.5], wing: [5.5, 7.1, 'gable'], under: [-2.65, 2.6] }],
          },
        ],
        [
          'w52116755',
          'L',
          {
            paint: '#e6e4dc',
            add: [{ at: [5.1, 7.7, 7.9, 9.5], wing: [5.5, 7.1, 'gable'], under: [5.1, 10.3] }],
          },
        ],
        [
          'w52116754',
          'R',
          {
            paint: '#33413c',
            add: [{ at: [0, 2.6, 7.9, 9.5], wing: [5.5, 7.1, 'gable'], under: [-2.6, 2.6] }],
            stack: 'right',
            pots: 1,
            stackLong: 0.45,
            walls: { right: { lower: [], upper: [[0.6, 0.6, 1]] } },
          },
        ],
      ],
    },
    // 14 and 14a are one house of 12.5 m to the street. Its east end is lower and
    // only 4 m deep, with a bay under slates.
    {
      ...newer,
      depth: 7.9,
      levels: [12.2, 15.05],
      heads: [2.45, 5.45],
      tall: [1.85, 1.65],
      door: 0.95,
      upperWindows: [
        [0.17, 0.8, 1],
        [0.62, 0.8, 1],
      ],
      lower: [[0.62, 0.8, 1]],
      homes: [
        [
          'w134633476',
          'R',
          {
            stretch: [-4.1, 3.5, 0, 1.1],
            main: [2.3, 7.2],
            side: false,
            stack: 'left',
            pots: 1,
            stackLong: 0.75,
            loft: ['lights'],
            roofLights: [0.42, 0.52, 0.76, 0.86],
            add: [
              {
                at: [0, 2.3, 0, 3.8],
                wing: { eaves: 5.65, ridge: 7.35, roof: 'gable', walls: { left: { upper: [[0.5, 1.2, 1]] } } },
              },
              { at: [-0.75, 0, 0.75, 3.05], wing: { eaves: 2.2, ridge: 2.75, roof: 'lean' } },
            ],
          },
        ],
        ['w134633475', 'L', { stretch: [-3.5, 1.1, 0, 0.9], walls: { right: { lower: [], upper: [] } } }],
      ],
    },
    {
      ...newer,
      depth: 7.8,
      levels: [11.3, 13.9],
      stretch: [-1.7, 0],
      heads: [2.4, 4.95],
      tall: [1.7, 1.55],
      door: 1.2,
      band: dressing,
      bandAt: [3.05],
      bandHigh: 0.16,
      bay: { shape: 'canted', storeys: 1, wide: 2.3, out: 0.75, top: 'hip', lights: 1, at: 0.7 },
      lower: [],
      upperWindows: [
        [0.2, 0.8, 1],
        [0.7, 0.8, 1],
      ],
      stack: 'left',
      pots: 1,
      stackLong: 1.3,
      homes: [
        [
          'w134633474',
          'L',
          {
            add: [{ at: [0, 3.9, 7.8, 12.3], wing: [5, 6.7, 'gable'] }],
            walls: { left: { lower: [], upper: [] } },
          },
        ],
      ],
    },
    // Behind the row, with the ridge along the front.
    {
      ...flats,
      edge: 2,
      setBack: 1.15,
      depth: 8.1,
      levels: [11.65, 13.3],
      heads: [2.1, 4.7],
      bandAt: [2.6],
      road: 'w52116759',
      door: 1.3,
      porchSize: [1.4, 0.8],
      porchShared: false,
      lower: [[0.68, 1.6, 2]],
      upperWindows: [
        [0.24, 0.9, 2],
        [0.7, 1.25, 2],
      ],
      garden: 'none',
      homes: [
        ['w52116761', 'R', { paint: '#3f5a6b' }],
        ['w52116760', 'L', { paint: '#5b3a31' }],
      ],
    },
    {
      ...flats,
      homes: [
        ['w52116780', 'RL', { walls: { left: { lower: [], upper: [[0.5, 0.6, 1]] } } }],
        ['w52116778', 'RL', { each: { 1: { paint: '#2f4a63' } } }],
        ['w52116762', 'RL'],
        ['w52116801', 'RL', { each: { 0: { paint: '#6b3530' } } }],
        ['w52116799', 'RL'],
        [
          'w52116797',
          'RL',
          {
            stretch: [-0.04, 0],
            lower: [[0.68, 1.05, 2]],
            upperWindows: [[0.68, 1.05, 2]],
            walls: { right: { upper: [[0.4, 0.6, 1]] } },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
