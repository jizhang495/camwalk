import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Warwick Road. The 24 February 2011 West Central Area Committee report
// describes the 1960s cul-de-sac and the short terraces of four and three
// opposite the school, immediately beside the cycle link to Windsor Road.
// https://democracy.cambridge.gov.uk/documents/g386/Public%20reports%20pack%2024th-Feb-2011%2019.30%20West%20Central%20Area%20Committee.pdf?T=10#page=89
// OSM outlines, names, paths and EA 1 m roofs at 60b48e4c. Roof heights
// of the two small unsurveyed houses, porch positions, cladding, drives
// and divisions of both terraces are estimated. OSM records street
// lighting. Lamp positions are estimated clear of the two access roads.
const warm = 'brick:#9f7156'
const grey = 'concrete:#554e47'
const buff = 'gault:#b39e7a'
// The hung tiles stop short of the outer brick piers.
const hanging: HomeChange['patches'] = [
  [0.5, 6.13, 2.39, 3.96, 'tile:#665d55'],
  [0.019, 0.25, 0.02, 5.32, 'gault:#b89176'],
  [0.981, 0.25, 0.02, 5.32, 'gault:#b89176'],
]

export default {
  tarmac: true,
  posts: [
    [0, -1, 25, 'lamp'],
    [2, -1, 10, 'lamp'],
    [3, 1, 14, 'lamp'],
    [4, -1, 10, 'lamp'],
    [6, 1, 11, 'lamp'],
  ],
  homes: [
    // Carisbrooke Road 61–65 face the footpaths beside Warwick Road.
    // The 2023 and 2025 listing photos show red tile hanging behind deep
    // warm brick piers, small top lights and timber fences at the paths.
    // https://www.rightmove.co.uk/house-prices/details/a6c9a3cd-846e-4876-b788-ec21ac258702
    // https://www.rightmove.co.uk/house-prices/details/bb2bfc26-f38a-4955-bbe6-3659431ee509
    {
      type: 'lowSemi',
      edge: 3,
      eaves: 5.5,
      ridge: 7.23,
      cover: 'concrete:#554c42',
      crest: '#6a6153',
      gutter: '#d7d4c8',
      trim: '#e9e5da',
      wall: 'brick:#b68460',
      sides: 'brick:#9c5842',
      patches: [
        [0.497, 4.13, 2.49, 5.44, 'tile:#964132'],
        [0.053, 0.55, 0.06, 5.44, 'brick:#8e4838'],
        [0.953, 0.49, 0.06, 5.44, 'brick:#8e4838'],
      ],
      glazing: 'mixed',
      porch: 'none',
      doorStyle: 'half',
      door: 1.12,
      drive: 'none',
      paving: 'flags',
      garden: 'fence',
      divider: 'fence',
      dividerHigh: 1.23,
      plot: 4.48,
      lower: [[0.692, 2.28, 3, 2.21, 1.18]],
      upperWindows: [
        [0.245, 1.16, 1, 4.94, 1.05],
        [0.745, 1.67, 2, 4.94, 1.12],
      ],
      stack: 'left',
      stackWall: 'brick:#8d5844',
      stackHigh: 0.65,
      pots: 1,
      homes: [
        ['w906588818', 'R', { paint: '#413839', garden: 'hedge', cover: 'concrete:#80654b' }],
        [
          'w906588817',
          'L',
          {
            paint: '#473733',
            doorStyle: 'panel',
            garden: 'open',
            fences: [
              ['fence', [1.98, -2.08], [5.16, -2.08], 1.04, '#78634f'],
              ['fence', [5.16, -2.08], [5.16, -0.84], 1.11, '#78634f'],
            ],
          },
        ],
        [
          'w906588816',
          'L',
          {
            paint: '#e9e7dd',
            wall: 'brick:#ceaa83',
            // The footpath w932155231 turns at w119563851. Cut across
            // the corner of the garden and leave the public fork open.
            fences: [
              ['fence', [1.98, -2.06], [2.47, -2.06], 1.12, '#725948'],
              ['fence', [2.47, -2.06], [4.76, -0.46], 1.12, '#725948'],
            ],
            patches: [
              [0.498, 4.17, 2.49, 5.44, 'tile:#aa4b35'],
              [0.053, 0.55, 0.06, 5.44, 'brick:#925340'],
              [0.953, 0.49, 0.06, 5.44, 'brick:#925340'],
            ],
            flank: 'fence',
            plot: 2.54,
          },
        ],
      ],
    },
    // Nos. 22 and 23 continue the white boarding of Belmore Close 20–21
    // on w1069421948. The entrances of 21 and 22 share a flat canopy.
    // https://www.rightmove.co.uk/house-prices/details/e65ae6e3-f079-4e47-9c2a-7bd08c74d59c
    {
      type: 'lowSemi',
      edge: 3,
      eaves: 5.41,
      ridge: 7.24,
      cover: 'concrete:#61594d',
      wall: 'brick:#9f7a56',
      gutter: '#d5d1c9',
      trim: '#dedcd4',
      patches: [[0.51, 4.79, 2.56, 5.37, 'board:#dcded8']],
      glazing: 'mixed',
      porch: 'hood',
      porchSize: [4.64, 1.56],
      porchShared: true,
      porchFoot: 'far',
      door: 1.01,
      lower: [[0.667, 2.39, 3, 2.26, 1.31]],
      upperWindows: [
        [0.221, 1.31, 2],
        [0.682, 1.91, 2],
      ],
      garden: 'picket',
      divider: 'hedge',
      drive: 'none',
      paving: 'concrete',
      homes: [
        [
          'w906588790',
          'R',
          { paint: '#404f52', stack: 'far', pots: 2, add: [{ at: [0.13, 5.21, 8.7, 11.47], wing: 2.56 }] },
        ],
        ['w906588788', 'L', { paint: '#e3e4de', leaves: '#52613b', garden: 'hedge', porchSize: [1.98, 1.23] }],
      ],
    },
    // The school bungalow faces the independent service drive rather
    // than presenting a second public entrance on Carisbrooke Road.
    {
      type: 'lowBungalow',
      edge: 3,
      road: 'w126289949',
      depth: 9.15,
      eaves: 2.85,
      ridge: 4.4,
      wall: buff,
      cover: grey,
      porch: 'hood',
      garden: 'beds',
      drive: 'none',
      paving: 'concrete',
      homes: [['w1234018757', 'L', { crossing: 2, paint: '#36494b' }]],
    },
    // Small end against the older corner block. Leave the joined wall
    // clear and open towards the path off Warwick Road.
    {
      type: 'lowSemi',
      edge: 1,
      depth: 6.05,
      eaves: 5.35,
      ridge: 6.65,
      wall: buff,
      cover: grey,
      porch: 'canopy',
      garden: 'beds',
      drive: 'none',
      paving: 'flags',
      lower: [
        [0.45, 1.5, 2],
        [0.79, 2.05, 3],
      ],
      upperWindows: [
        [0.16, 1.25, 2],
        [0.45, 1.45, 2],
        [0.79, 2.1, 3],
      ],
      homes: [['w136276434', 'L', { crossing: 4.51, paint: '#343e42' }]],
    },
    {
      type: 'lowBungalow',
      edge: 1,
      depth: 10.6,
      eaves: 3.1,
      ridge: 4.6,
      wall: buff,
      cover: 'concrete:#69554b',
      roof: 'hip',
      porch: 'hood',
      lower: [
        [0.13, 1.8, 3],
        [0.32, 1.3, 2],
        [0.69, 1.25, 2],
        [0.87, 2.25, 3],
      ],
      garden: 'hedge',
      drive: 'front',
      plot: 4.7,
      paving: 'block',
      homes: [['w162923915', 'C', { paint: '#355453' }]],
    },
    // Nos. 30, 28, 26 face the school. Keep one ridge behind three
    // different front additions. No. 28's mapped step predates its
    // full-width lean-to. The lower surface in TL4060 and the two
    // photographs support the dimensions approved in September 2014.
    // https://democracy.cambridge.gov.uk/documents/s25883/14-1134-FUL%20Report.pdf
    // https://www.rightmove.co.uk/house-prices/details/19951da7-3528-4877-9759-6e5f0f63858a
    {
      type: 'steppedRow',
      edge: [2, 8],
      fill: true,
      setBack: 3.86,
      depth: 7.14,
      ridgeAt: 4.21,
      eaves: 5.3,
      ridge: 6.5,
      wall: 'render:#e8e7de',
      cover: 'concrete:#6b554a',
      porch: 'none',
      doorStyle: 'none',
      glazing: 'top',
      frame: '#edebe4',
      paint: '#eae9e1',
      trim: '#efede6',
      drive: 'none',
      garden: 'open',
      paving: 'flags',
      flatBacks: true,
      upperWindows: [
        [0.277, 1.89, 2, 5.04, 1.08],
        [0.753, 1.69, 2, 5.04, 1.08],
      ],
      homes: [
        [
          'w126946567',
          'RLL',
          {
            crossing: 6.01,
            at: [6.3, 12.36],
            each: {
              0: {
                paint: '#394a54',
                garden: 'beds',
                door: 1.69,
                lower: [[0.697, 2.21, 3, 2.22, 1.12]],
                add: [
                  {
                    at: [3.91, 6.3, -0.7, 0],
                    wing: {
                      eaves: 2.54,
                      roof: 'flat',
                      walls: {
                        front: { door: 0.292, lower: [[0.775, 0.63, 1, 2.06, 0.63]] },
                        left: {},
                        right: {},
                      },
                    },
                  },
                ],
              },
              1: {
                door: 1.21,
                lower: [],
                cover: 'concrete:#554e46',
                add: [
                  {
                    at: [0, 6.06, -3.3, 0],
                    wing: {
                      eaves: 2.7,
                      ridge: 3.7,
                      roof: 'lean',
                      paint: '#44554e',
                      walls: {
                        front: {
                          door: 0.2,
                          lower: [
                            [0.379, 0.418, 1, 2.21, 1.85],
                            [0.721, 2.42, 3, 2.22, 1.23],
                          ],
                        },
                        left: {},
                        right: {},
                      },
                    },
                  },
                ],
              },
              2: {
                door: 3.72,
                lower: [],
                glazing: 'mixed',
                upperWindows: [
                  [0.247, 1.74, 2, 5.01, 0.97],
                  [0.727, 1.65, 2, 5.01, 0.97],
                ],
                add: [
                  {
                    at: [0, 2.6, -2.5, 0],
                    wing: {
                      eaves: 2.66,
                      ridge: 3.71,
                      roof: 'lean',
                      walls: { front: { lower: [[0.508, 2.05, 3, 2.18, 1.05]] }, left: {}, right: {} },
                    },
                  },
                  {
                    at: [2.6, 6.78, -3.8, 0],
                    wing: {
                      eaves: 2.67,
                      ridge: 3.72,
                      roof: 'lean',
                      walls: {
                        front: { door: 0.268, lower: [[0.742, 1.18, 2, 2.16, 1.04]] },
                        left: {},
                        right: {},
                      },
                    },
                  },
                ],
              },
            },
          },
        ],
      ],
    },
    // Nos. 24 to 18. The raised view shows the window and door
    // positions at 24 and 22, including the left-hand doors
    // on both fronts. Keep the existing two rear wings.
    // https://www.hockeys.co.uk/properties/sale/uncategorized/cambridge/warwick-road-cambridge-cb4/
    {
      type: 'steppedRow',
      edge: 10,
      depth: 8.2,
      eaves: 5.4,
      ridge: 6.5,
      wall: 'gault:#b69175',
      cover: 'concrete:#4c4c47',
      upper: 'board:#e7e7e0',
      split: 3.94,
      patches: hanging,
      frame: '#e8e8e1',
      paint: '#eae9df',
      trim: '#e5e4da',
      glazing: 'plain',
      porch: 'none',
      rear: [2.45, 3.05, 'lean'],
      upperWindows: [
        [0.282, 1.77, 2, 5.14, 1.12],
        [0.735, 2.31, 3, 5.14, 1.12],
      ],
      drive: 'none',
      garden: 'open',
      paving: 'flags',
      flatBacks: true,
      homes: [
        [
          'w126946674',
          'LLRL',
          {
            crossing: 6.07,
            each: {
              0: {
                wall: 'painted:#ecece5',
                door: 1.89,
                doorStyle: 'sunburst',
                stack: 'middle',
                stackHigh: 0.52,
                stackLong: 0.43,
                stackWall: 'gault:#997352',
                pots: 1,
                lower: [
                  [0.163, 0.39, 1, 1.98, 1.93],
                  [0.415, 0.39, 1, 1.98, 1.93],
                  [0.703, 2.99, 3, 2.28, 1.03],
                ],
              },
              1: {
                door: 1.46,
                doorStyle: 'half',
                glazing: 'mixed',
                stack: 'middle',
                stackHigh: 0.57,
                stackLong: 0.46,
                stackWall: 'gault:#9e8462',
                pots: 1,
                patches: [...hanging, [0.708, 2.91, 0.21, 1.08, 'painted:#e4ded0']],
                lower: [
                  [0.378, 0.78, 1, 2.05, 1.95],
                  [0.708, 2.94, 3, 2.26, 1.12],
                ],
              },
              2: { paint: '#4f514e', porch: 'glazed' },
              3: { paint: '#283b47', garden: 'hedge', flank: 'fence', porch: 'hood' },
            },
          },
        ],
      ],
    },
  ],
  // Separate L-shaped teaching block by the Windsor gardens. The
  // 13 December 2007 committee report describes a prefabricated
  // timber preschool with a shallow pitch here. The group records a
  // September 2008 move. Keep the shorter mapped footprint and fit
  // shallow gables to the two perpendicular TL4060 peaks. Window bays,
  // timber stain and door positions are estimates.
  // https://democracy.cambridge.gov.uk/Data/West%20Central%20Area%20Committee/20071213/Agenda/Agenda.pdf#page=48
  // https://underfivesroundabout.org.uk/wp-content/uploads/2022/09/WP-22-23.pdf#page=4
  blocks: [
    [
      'w366456253',
      'store',
      {
        front: 1,
        eaves: 2.62,
        ridge: 3.47,
        roof: 'gable',
        wall: 'board:#b38b66',
        cover: 'felt:#696e70',
        frame: '#ecede7',
        glazing: 'top',
        trim: '#466274',
        walls: { 0: ['wW'], 1: ['WWdWW'], 2: ['s'], 3: ['wW'], 4: ['WWs'], 5: ['WWwWWwW'] },
        sizes: { W: [2.35, 1.5, 3], w: [1.65, 1.5, 2] },
        piers: 0.085,
      },
    ],
  ],
} satisfies StreetStudy
