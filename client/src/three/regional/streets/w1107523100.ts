import type { StreetStudy } from '../streetStudies'

// New Street east of Abbey Street, small housing of the 1990s and 2000s, and the row
// between Occupation Road and Abbey Street.
//
// Seen on photographs:
// https://www.geograph.org.uk/photo/1989337 (122 to 128 and the house beside it, 31 July 2010)
// https://www.geograph.org.uk/photo/1090899 (two homes of the group 158 to 172 York Street,
// 12 December 2008)
// https://www.geograph.org.uk/photo/4078268 (west end of the row at Occupation Road, August 2014)
//
// Measured: eaves, ridges and the lines of the walls, Environment Agency 1 m height
// survey flown on 11 December 2019.
//
// Estimated: how many homes the outlines hold, the south front of the row, the doors of
// the house at the drive, all rear walls and the colours of most doors.
const white = '#f0efea'
export default {
  tarmac: true,
  posts: [[0, 1, 45.5, 'lamp']],
  homes: [
    // Four flats which look like a pair of semis, with one door in the middle.
    {
      type: 'townHouse',
      edge: 2,
      stretch: [0, 0, 0.3],
      depth: 8.9,
      rear: false,
      levels: [14.5, 16.86],
      thrift: true,
      wall: 'gault:#cbb07c',
      cover: 'slate:#4d5157',
      crest: '#45494f',
      trim: '#f2f1ec',
      gutter: '#e9e7e0',
      frame: white,
      glazing: 'sash',
      lintel: 'render:#f0efe9',
      sill: '#f0efe9',
      heads: [2.25, 5.25],
      tall: [1.6, 1.5],
      wideMiddle: true,
      lower: [
        [0.17, 2.1, 3],
        [0.83, 2.1, 3],
      ],
      upperWindows: [
        [0.17, 2.1, 3],
        [0.5, 0.6, 1],
        [0.83, 2.1, 3],
      ],
      porch: 'hood',
      porchSize: [1.7, 0.7],
      hood: '#7d8388',
      doorStyle: 'half',
      paint: '#2b3a35',
      loft: [],
      stack: 'middle',
      stackLong: 0.95,
      stackWall: 'render:#e6dbbd',
      pots: 4,
      potColour: '#a4532f',
      garden: 'hedge',
      gardenWall: 'gault:#cbb07c',
      homes: [['w134662689', 'C', { walls: { right: { lower: [[0.3, 0.6, 1]], upper: [[0.3, 0.6, 1]] } } }]],
    },
    {
      type: 'infill',
      edge: 2,
      setBack: 0.5,
      depth: 7.3,
      levels: [13.4, 15.3],
      wall: 'gault:#a98f69',
      cover: 'slate:#45474b',
      crest: '#3d3f43',
      trim: '#3b3a38',
      gutter: '#232424',
      frame: white,
      sill: '#8a4d3f',
      lintel: 'brick:#8a4d3f',
      heads: [2.1, 4.9],
      tall: [1.2, 1.15],
      porch: 'lean',
      porchSize: [1.4, 0.8],
      hood: 'slate:#4a4d52',
      porchPaint: '#5d4029',
      paint: '#3b4b43',
      lower: [[0.66, 1.5, 2]],
      upperWindows: [
        [0.24, 0.85, 2],
        [0.72, 1.2, 2],
      ],
      garden: 'picket',
      homes: [['w134662673', 'LR', { each: { 1: { paint: '#6b3530' } } }]],
    },
    // Corner of York Street. The last home stands on the corner and its long wing
    // behind holds the homes with their doors on York Street.
    {
      type: 'infill',
      edge: 4,
      depth: 8.85,
      levels: [13.2, 15.2],
      wall: 'gault:#c0ab84',
      cover: 'slate:#4f535a',
      crest: '#474b52',
      trim: '#57493c',
      gutter: '#1f2022',
      frame: white,
      sill: '#8a4d3f',
      lintel: 'brick:#a58d66',
      // Red bricks on end below each upper window.
      patches: [
        [0.26, 0.96, 3.4, 3.73, 'brick:#7d4c40'],
        [0.72, 1.26, 3.4, 3.73, 'brick:#7d4c40'],
      ],
      heads: [2.1, 4.95],
      tall: [1.35, 1.15],
      porch: 'lean',
      porchSize: [1.7, 0.95],
      porchPaint: '#6b4327',
      hood: 'slate:#555b63',
      paint: '#7a2424',
      doorStyle: 'half',
      lower: [[0.62, 1.4, 2]],
      upperWindows: [
        [0.26, 0.9, 2],
        [0.72, 1.2, 2],
      ],
      garden: 'picket',
      homes: [
        [
          'w134662676',
          'LRL',
          {
            at: [4.95, 9.9],
            roof: ['gable', 'hip'],
            each: {
              1: { paint: '#5b3a2a' },
              2: {
                paint: '#33413c',
                patches: [
                  [0.14, 0.96, 3.4, 3.73, 'brick:#7d4c40'],
                  [0.42, 1.26, 3.4, 3.73, 'brick:#7d4c40'],
                  [0.78, 1.26, 3.4, 3.73, 'brick:#7d4c40'],
                ],
                // Canopy over the first door in York Street.
                add: [
                  {
                    at: [10.5, 11.45, 2.75, 4.45],
                    wing: { eaves: 2.3, ridge: 3.15, roof: 'lean', open: 2.2, cover: 'slate:#555b63' },
                  },
                ],
                lower: [
                  [0.36, 1.4, 2],
                  [0.76, 1.4, 2],
                ],
                upperWindows: [
                  [0.14, 0.9, 2],
                  [0.42, 1.2, 2],
                  [0.78, 1.2, 2],
                ],
                walls: {
                  right: {
                    lower: [[0.72, 1.4, 2]],
                    upper: [
                      [0.3, 0.9, 2],
                      [0.72, 1.2, 2],
                    ],
                    door: 0.3,
                  },
                },
                rear: {
                  eaves: 5.6,
                  ridge: 7.7,
                  roof: 'gable',
                  paint: '#7a2424',
                  walls: {
                    right: {
                      lower: [[0.6, 1.4, 2]],
                      upper: [
                        [0.2, 0.9, 2],
                        [0.62, 1.2, 2],
                      ],
                      door: 0.16,
                    },
                  },
                },
              },
            },
          },
        ],
      ],
    },
    {
      type: 'infill',
      edge: 0,
      stretch: [0, 0, 0.3],
      depth: 9.6,
      road: 'w3987006',
      levels: [13, 15.9],
      wall: 'gault:#c2a56c',
      cover: 'slate:#45484d',
      crest: '#3d4045',
      trim: '#e9e7e0',
      gutter: '#232424',
      frame: white,
      sill: '#b9a274',
      lintel: 'brick:#9c6b4c',
      band: 'brick:#9c6b4c',
      bandAt: [2.75],
      heads: [2.15, 5.2],
      tall: [1.25, 1.2],
      roof: ['half', 'half'],
      porch: 'gable',
      hood: 'slate:#4a4d52',
      lower: [[0.68, 1.4, 2]],
      upperWindows: [
        [0.24, 0.85, 2],
        [0.72, 1.2, 2],
      ],
      garden: 'wall',
      gardenWall: 'gault:#c2a56c',
      homes: [
        [
          'w103374901',
          'LRLRLRL',
          {
            walls: { left: { lower: [], upper: [], gable: [[0.5, 1.1, 2]] } },
            each: {
              0: { paint: '#2f4a63' },
              1: { paint: '#6b3530' },
              2: { paint: '#33413c' },
              3: { paint: '#eceae2' },
              4: { paint: '#33413c' },
              5: { paint: '#5a3f2c' },
              6: { paint: '#2f4a63' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
