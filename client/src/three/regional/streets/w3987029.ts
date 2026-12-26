import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Edward Street 2 to 25 without 2A, Upper Gwydir Street 1a to 11 and St Matthew's Street 4 to 16.
//
// Seen in photographs:
// - Edward Street 3 to 7 and the rows beyond, 2 September 2025: https://www.geograph.org.uk/photo/8140159
// - Edward Street 14 to 25, 9 and 10 Upper Gwydir Street, 2 February 2020:
//   https://www.geograph.org.uk/photo/6381670
// - Edward Street 23 and 25, 7 to 10 Upper Gwydir Street, 13 March 2017:
//   https://www.geograph.org.uk/photo/5309778
// - the edge of 1a Upper Gwydir Street, 22 February 2018: https://www.geograph.org.uk/photo/5688018
// Measured: eaves, ridges, the lines of the fronts and the rooms behind in the Environment
// Agency 1 m height survey flown on 11 December 2019. The map holds only the front 6 m of
// Edward Street 3 to 19, whose roofs are 8 m deep.
// Estimates: sizes of openings to about 0.1 m, most paints, and everything at the back.
// No photograph shows Edward Street 2 to 12 squarely, Upper Gwydir Street 1 to 5 or any front in
// St Matthew's Street. Their doors and windows follow the neighbours by type. The round door
// at the edge of the picture of 2025 is set at 8 Edward Street, which is a guess.
const white = 'render:#e9e6dc',
  clean = 'gault:#c2ac78',
  worn = 'gault:#a08d68',
  dark = 'gault:#7f6e52',
  grey = 'gault:#a89f8b'

const one = (at: number, lower = 0.92, upper = 0.85): HomeChange => ({
  lower: [[at, lower, 1]],
  upperWindows: [[at, upper, 1]],
})
const two = (at: number, near: number, far = at, wide = 0.82): HomeChange => ({
  lower: [[at, 0.92, 1]],
  upperWindows: [
    [near, wide, 1],
    [far, wide, 1],
  ],
})
type Rooms = Exclude<HomeOptions['outrigger'], false | undefined | unknown[]>
const left = (tall: number, low = 0, more: Rooms = {}): Rooms => ({
  side: 'left',
  two: tall,
  one: low,
  ...more,
})
const right = (tall: number, low = 0, more: Rooms = {}): Rooms => ({
  side: 'right',
  two: tall,
  one: low,
  ...more,
})

/** What the cottages on the pavement have in common. */
const cottage: HomeChange = {
  arch: 'flat',
  lintel: white,
  sill: '#e6e3d9',
  frame: '#f0eee7',
  reveals: '#e6e3da',
  panes: [1, 1],
  stackRows: 1,
  pots: 4,
  potColour: '#b5714f',
  stackWall: 'gault:#9a8866',
  trim: '#2f3132',
  garden: 'paved',
  heads: [2.35, 4.92],
  tall: [1.45, 1.4],
}
const north: HomeChange = { ...cottage, edge: 3, yard: { deep: 10, kind: 'fence', gate: 'none' } }
/** The main roof is 7.3 m deep. The outlines run on behind it, where the survey has lower rooms. */
const south: HomeChange = {
  ...cottage,
  edge: 1,
  depth: 7.3,
  rear: false,
  yard: { deep: 14, kind: 'fence', gate: 'none' },
}
const gwydir: HomeChange = { ...cottage, edge: 2, road: 'w3987028' }
const matthew: HomeChange = {
  ...cottage,
  edge: 2,
  road: 'w1577199161',
  yard: { deep: 7.5, kind: 'fence', gate: 'none' },
  paving: 'tarmac',
  wall: worn,
  heads: [2.4, 5.1],
  tall: [1.55, 1.45],
}

export default {
  footway: 1.2,
  tarmac: true,
  homes: [
    // Edward Street, north side from St Matthew's Street.
    {
      type: 'lintelRow',
      ...north,
      depth: 8,
      eaves: 5.4,
      ridge: 7.9,
      heads: [2.4, 5],
      tall: [1.5, 1.45],
      homes: [
        // No door on the street. Two blank stones side by side between the upper windows.
        [
          'w52114145',
          'L',
          {
            wall: dark,
            stretch: [0, 0, 0, 2.1],
            doorStyle: 'none',
            sill: '#c9a893',
            reveals: '#cfcbc0',
            lintel: 'render:#dedad0',
            lower: [
              [0.24, 1.05, 1],
              [0.76, 0.88, 1],
            ],
            upperWindows: [
              [0.24, 0.95, 1],
              [0.76, 0.8, 1],
            ],
            plaque: [0.5, 4.35, 0.62, 0.36],
            stack: 'both',
            outrigger: false,
          },
        ],
        [
          'w52114147',
          'R',
          {
            ...two(0.7, 0.24, 0.74),
            wall: dark,
            stretch: [0, 0, 0, 2.1],
            arch: 'scalloped',
            upperArch: 'flared',
            paint: '#eceae3',
            plaque: [0.49, 4.45, 0.42, 0.42],
            stack: 'none',
            outrigger: right(2.8),
          },
        ],
        [
          'w52114148',
          'L',
          {
            ...two(0.7, 0.26, 0.72),
            wall: worn,
            stretch: [0, 0, 0, 2.2],
            arch: 'scalloped',
            upperArch: 'flared',
            paint: '#e4e1d8',
            plaque: [0.49, 4.45, 0.42, 0.42],
            outrigger: false,
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...north,
      depth: 8,
      eaves: 5.2,
      ridge: 7.4,
      wall: worn,
      heads: [2.35, 4.84],
      tall: [1.48, 1.4],
      ...two(0.7, 0.24, 0.74, 0.76),
      homes: [
        ['w52114149', 'R', { stretch: [0, 0, 0.1, 2.3], paint: '#3a4b44', stack: 'left', outrigger: false }],
        [
          'w52114150',
          'L',
          { stretch: [0, 0, 0.1, 2.2], paint: '#7a2f2c', stack: 'none', outrigger: left(2.5) },
        ],
        [
          'w52114151',
          'R',
          { stretch: [0, 0, 0.1, 2.2], paint: '#e4e1d8', stack: 'left', outrigger: right(2.5) },
        ],
        [
          'w52114152',
          'L',
          { stretch: [0, 0, 0.1, 2.3], paint: '#4d6a83', stack: 'none', outrigger: left(2.2) },
        ],
        [
          'w52114153',
          'R',
          { stretch: [0, 0, 0.1, 2.4], paint: '#26334a', stack: 'left', outrigger: right(2.8) },
        ],
        [
          'w52114154',
          'L',
          {
            stretch: [0, 0, 0.1, 2.4],
            paint: '#26334a',
            stepColour: '#c2a583',
            plaque: [0.49, 4.35, 0.32, 0.26],
            stack: 'none',
            outrigger: left(0, 1),
          },
        ],
      ],
    },
    // 21 to 25 stand about a metre nearer the street than the map has them.
    {
      type: 'lintelRow',
      ...north,
      depth: 8,
      eaves: 5,
      ridge: 7.4,
      heads: [2.3, 4.66],
      tall: [1.45, 1.36],
      homes: [
        [
          'w52114155',
          'L',
          {
            ...two(0.6, 0.3, 0.66, 0.78),
            wall: 'painted:#ebe9e3',
            sides: 'painted:#ebe9e3',
            lintel: 'painted:#ebe9e3',
            reveals: '#ebe9e3',
            stretch: [0, 0, 1.05, 0],
            frame: '#5f8f88',
            paint: '#5f8f88',
            pipe: '#5f8f88',
            porch: 'canopy',
            porchSize: [1.05, 0.32],
            porchPaint: '#5b5f61',
            stack: 'left',
            outrigger: [left(0, 3.2), right(0, 2.8)],
          },
        ],
        // The low red door beside the house door is the passage to the yards.
        [
          'w52114156',
          'R',
          {
            wall: clean,
            stretch: [0, 0, 1.05, 0],
            door: 1.95,
            doorStyle: 'half',
            paint: '#3f7f7a',
            storePaint: '#8d1f24',
            lower: [
              [0.86, 0.76, 1],
              [0.18, 0.8, 0],
            ],
            upperWindows: [[0.84, 0.8, 1]],
            stack: 'none',
            outrigger: right(2.5),
          },
        ],
        [
          'w52114157',
          'L',
          {
            ...one(0.56, 1, 0.98),
            wall: clean,
            stretch: [0, 0, 1.05, 0],
            paint: '#6a78b8',
            doorStyle: 'long',
            // Dark boards close the lane between this gable and the next street.
            fences: [['fence', [5.3, 1.2], [8.05, 1.2], 1.9, '#3a3d3c']],
            roofLights: [0.16, 0.74],
            stack: 'right',
            stackWall: clean,
            walls: { right: { lower: [], upper: [] } },
            outrigger: [left(0, 3.2), right(0, 3.8)],
          },
        ],
      ],
    },

    // Edward Street, south side from the workshop at the corner of Upper Gwydir Street.
    {
      type: 'lintelRow',
      ...south,
      eaves: 5.2,
      ridge: 7.6,
      arch: 'flared',
      heads: [2.35, 4.84],
      tall: [1.48, 1.42],
      homes: [
        // A dark passage door stands between the red door and the window.
        [
          'w52114927',
          'R',
          {
            wall: grey,
            stretch: [0, 0, 0.4, 0],
            lintel: 'render:#d2c4a6',
            sill: '#cfc3a8',
            reveals: '#c9b895',
            paint: '#8f2226',
            storePaint: '#3a2f2a',
            lower: [
              [0.7, 0.92, 1],
              [0.37, 0.78, 0],
            ],
            upperWindows: [
              [0.28, 0.82, 1],
              [0.72, 0.82, 1],
            ],
            stack: 'none',
            outrigger: [left(5.6), right(5)],
          },
        ],
        [
          'w52114918',
          'L',
          {
            ...two(0.66, 0.24, 0.7),
            wall: dark,
            stretch: [0, 0, 0.4, 0],
            plinth: 'render:#55524b',
            paint: '#b9cfd6',
            pipe: '#e6e3da',
            outrigger: [left(3.5), right(0, 2.2)],
          },
        ],
      ],
    },
    // 14, 12 and 10 are taller, and the last two have a wide box in the rear slope.
    {
      type: 'lintelRow',
      ...south,
      eaves: 5.7,
      ridge: 8.1,
      arch: 'flared',
      heads: [2.45, 5.3],
      tall: [1.55, 1.5],
      homes: [
        [
          'w52114917',
          'L',
          {
            wall: dark,
            stretch: [0, 0, 0.4, 0],
            paint: '#e3c22e',
            doorStyle: 'panel',
            lower: [[0.68, 1.6, 3]],
            upperWindows: [
              [0.24, 0.85, 1],
              [0.74, 0.85, 1],
            ],
            plaque: [0.49, 4.5, 0.42, 0.24],
            stack: 'none',
            outrigger: left(4.8),
          },
        ],
        [
          'w52114924',
          'R',
          {
            ...one(0.68),
            wall: worn,
            stretch: [0, 0, 0.4, 0],
            paint: '#3d5245',
            loft: ['box'],
            outrigger: left(0, 1.2),
          },
        ],
        [
          'w52114923',
          'L',
          {
            ...one(0.68),
            wall: worn,
            stretch: [0, 0, 0.4, 0],
            paint: '#e4e1d8',
            loft: ['box'],
            stack: 'none',
            outrigger: false,
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...south,
      eaves: 5.3,
      ridge: 7.2,
      wall: worn,
      heads: [2.4, 4.92],
      stretch: [0, 0, 0.2, 0],
      ...two(0.68, 0.24, 0.72),
      homes: [
        [
          'w52114922',
          'R',
          {
            porch: 'round',
            keystone: true,
            ring: white,
            imposts: '#e9e6dc',
            paint: '#2f4356',
            outrigger: [left(0, 3.8), right(4.2)],
          },
        ],
        ['w52114921', 'L', { paint: '#6a2f2a', stack: 'both', outrigger: left(0, 1) }],
      ],
    },
    {
      type: 'lintelRow',
      ...south,
      eaves: 5.3,
      ridge: 7.45,
      wall: worn,
      stretch: [0, 0, 0.2, 0],
      heads: [2.4, 4.92],
      ...two(0.68, 0.24, 0.72),
      homes: [
        ['w52114920', 'R', { paint: '#5a6f62', stack: 'both', outrigger: [left(0, 1), right(3)] }],
        [
          'w52114919',
          'L',
          {
            paint: '#e4e1d8',
            stack: 'none',
            outrigger: [left(2.8), right(0, 0.8)],
          },
        ],
      ],
    },

    // Upper Gwydir Street, east side from the lane behind Edward Street.
    {
      type: 'lintelRow',
      ...gwydir,
      depth: 7,
      eaves: 5.3,
      ridge: 8.1,
      heads: [2.3, 4.94],
      tall: [1.42, 1.3],
      sill: '#e6e3d9',
      homes: [
        [
          'w52114063',
          'R',
          {
            ...two(0.62, 0.3, 0.74, 0.9),
            wall: dark,
            stretch: [0, 0, 0.25, 0],
            paint: '#7fa3c4',
            roofLights: [0.3, 0.66],
            stack: 'left',
            outrigger: left(2.8),
          },
        ],
        [
          'w52114062',
          'R',
          {
            ...two(0.64, 0.24, 0.72, 0.9),
            wall: worn,
            stretch: [0, 0, 0.25, 0],
            paint: '#26282a',
            stack: 'left',
            outrigger: left(2.5),
          },
        ],
      ],
    },
    // 8: plain brick over the upper windows, white stone only below.
    {
      type: 'lintelRow',
      ...gwydir,
      depth: 7,
      eaves: 5.8,
      ridge: 8.3,
      heads: [2.35, 5.3],
      tall: [1.45, 1.45],
      homes: [
        [
          'w52114061',
          'R',
          {
            ...two(0.6, 0.22, 0.74, 0.88),
            wall: clean,
            stretch: [0, 0, 0.25, 0],
            upperArch: 'gauged',
            upperLintel: 'gault:#b89a66',
            reveals: undefined,
            paint: '#4a3a30',
            outrigger: [left(3.5), right(0, 1.5)],
          },
        ],
      ],
    },
    // Frederick Cottages.
    {
      type: 'lintelRow',
      ...gwydir,
      depth: 7,
      eaves: 5.2,
      wall: dark,
      heads: [2.35, 4.84],
      tall: [1.45, 1.38],
      ridge: 7.5,
      homes: [
        [
          'w52114060',
          'L',
          {
            ...two(0.68, 0.24, 0.72, 0.8),
            stretch: [0, 0, 0.25, 0],
            ridge: 8.1,
            paint: '#e4e1d8',
            stack: 'none',
            outrigger: right(2.8),
          },
        ],
        [
          'w52114059',
          'R',
          {
            ...two(0.68, 0.24, 0.72),
            stretch: [0, 0, 0.25, 0],
            paint: '#3a4f63',
            stack: 'left',
            outrigger: left(3.5),
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      ...gwydir,
      depth: 7.2,
      eaves: 5.2,
      ridge: 7.5,
      wall: worn,
      heads: [2.35, 4.84],
      tall: [1.45, 1.38],
      homes: [
        [
          'w52114052',
          'L',
          { ...two(0.68, 0.24, 0.72), paint: '#6a2f2a', stack: 'none', outrigger: [left(4.5), right(3.5)] },
        ],
        ['w52114051', 'R', { ...two(0.68, 0.24, 0.72), paint: '#e4e1d8', stack: 'left', outrigger: false }],
        [
          'w52114056',
          'L',
          { ...two(0.68, 0.24, 0.72), paint: '#3d5245', stack: 'none', outrigger: { side: 'both', two: 5.2 } },
        ],
        [
          'w52114055',
          'R',
          {
            setBack: 0.45,
            ...one(0.7, 0.86, 0.8),
            paint: '#2f4356',
            stack: 'left',
            outrigger: false,
          },
        ],
        [
          'w52114057',
          'L',
          {
            setBack: 0.9,
            ...one(0.7, 0.8, 0.78),
            paint: '#5b3a2f',
            stack: 'right',
            outrigger: { side: 'both', two: 5.8 },
          },
        ],
      ],
    },
    // 1a ends the row: a group of sashes in a cream surround below, one window above.
    {
      type: 'lintelRow',
      ...gwydir,
      edge: 4,
      depth: 7.3,
      eaves: 5.4,
      ridge: 7.7,
      wall: clean,
      heads: [2.4, 5],
      homes: [
        [
          'w52114058',
          'L',
          {
            doorStyle: 'none',
            sill: '#e4dcc4',
            lower: [[0.5, 1.9, 3]],
            upperWindows: [[0.5, 0.95, 1]],
            stack: 'none',
            rear: [5, 5.8],
          },
        ],
      ],
    },
    // 11: lower and newer, white, at the end of the street.
    {
      type: 'infill',
      road: 'w3987028',
      edge: 4,
      roof: 'gable',
      eaves: 5.3,
      ridge: 6.9,
      wall: 'render:#e8e6de',
      cover: 'slate:#6d7178',
      frame: '#3b3f42',
      garden: 'paved',
      stack: 'none',
      homes: [['w52114064', 'L', { paint: '#3b3f42' }]],
    },

    // St Matthew's Street, east side from Edward Street.
    {
      type: 'lintelRow',
      ...matthew,
      depth: 6.6,
      eaves: 5.6,
      ridge: 8,
      homes: [
        [
          'w52115106',
          'R',
          {
            ...two(0.68, 0.24, 0.72, 0.8),
            stretch: [0, 0, 0.5, 0],
            paint: '#2f4a3f',
            stack: 'left',
            walls: { left: { lower: [], upper: [] } },
            outrigger: right(0, 1.2),
          },
        ],
        [
          'w52115105',
          'L',
          { ...one(0.68), stretch: [0, 0, 0.5, 0], paint: '#6c2a2a', stack: 'none', outrigger: left(0, 1.2) },
        ],
        [
          'w52115104',
          'R',
          {
            ...two(0.68, 0.24, 0.72, 0.8),
            stretch: [0, 0, 0.5, 0],
            paint: '#33475c',
            stack: 'left',
            outrigger: right(0, 1.2),
          },
        ],
        [
          'w52115103',
          'L',
          { ...one(0.68), stretch: [0, 0, 0.5, 0], paint: '#e4e1d8', stack: 'none', outrigger: false },
        ],
        [
          'w52115102',
          'R',
          {
            ...two(0.68, 0.24, 0.72, 0.78),
            stretch: [0, 0, 0.5, 0],
            paint: '#46604f',
            stack: 'both',
            outrigger: false,
          },
        ],
      ],
    },
    // A narrow passage parts this taller build from the row.
    {
      type: 'lintelRow',
      ...matthew,
      depth: 7.8,
      eaves: 5.7,
      ridge: 8.6,
      heads: [2.45, 5.2],
      ...two(0.68, 0.24, 0.72),
      outrigger: false,
      homes: [
        ['w52115110', 'R', { paint: '#5a3d2c', stack: 'left' }],
        ['w52115109', 'L', { paint: '#3a5470', stack: 'none' }],
        ['w52115108', 'R', { paint: '#e2dfd6', stack: 'both' }],
      ],
    },
  ],
} satisfies StreetStudy
