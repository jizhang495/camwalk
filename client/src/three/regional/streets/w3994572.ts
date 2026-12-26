import type { StreetStudy } from '../streetStudies'

// Hertford Street, south-west side of the bend and both sides of the
// Magrath link. The 2012 appraisal records gault, occasional white paint,
// front gardens, ground-floor canted bays and carved motifs on lintels.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/CASTLE%20CAA.pdf#page=26
// OSM and EA 1 m roof ranges at 774e0cc2a. Keep the rear wings of the
// mapped terraces. Pairing and subdivision of the wider outlines follows
// the spacing of the returns and is estimated, as are all openings, paint,
// garden details and bay depths. No unrecorded basement access.

const gault = 'gault:#b7aa8b'
const white = 'painted:#ebe7db'
const blue = '#34434b'
const red = '#783f39'
const green = '#3b4b3b'

export default {
  homes: [
    {
      // About 61 m of straight frontage. Five pairs of rear projections
      // and a deeper end section. Keep the roof continuous at the front.
      type: 'stoneBayRow',
      edge: 19,
      eaves: 5.9,
      ridge: 8,
      depth: 7.03,
      wall: gault,
      gardenWall: gault,
      divider: 'wall',
      rear: [5.08, 6.45, 'gable'],
      outrigger: false,
      motif: true,
      panes: [2, 1],
      bay: { wide: 2.19, out: 0.61 },
      homes: [
        [
          'w175421675',
          'RLRLRLRLRLRL',
          {
            paint: green,
            each: {
              0: { paint: blue },
              1: { paint: red, coat: white },
              2: { panes: [1, 1] },
              3: { paint: '#514239', garden: 'rail' },
              4: { paint: blue },
              5: { paint: '#463c32', wall: 'gault:#c2ae89' },
              6: { paint: '#785541', scraper: true },
              7: { paint: '#3b3d45', panes: [1, 1] },
              8: { paint: red },
              9: { coat: white },
              10: { paint: '#434c52' },
              11: { paint: '#563d38', garden: 'rail' },
            },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 1,
      eaves: 6.7,
      ridge: 8.6,
      depth: 8.46,
      wall: 'gault:#c6b694',
      garden: 'wall',
      gardenWall: gault,
      heads: [2.56, 5.78],
      motif: true,
      lower: [[0.7, 1.38, 2]],
      outrigger: false,
      rear: [5.7, 7.1, 'cross'],
      homes: [['w175421678', 'R', { paint: blue }]],
    },
    // Stepped plots either side of the lower pair. The deep returns
    // narrow sharply at the party wall, leaving the small yards open.
    {
      type: 'stoneBayRow',
      edge: 3,
      eaves: 6.2,
      ridge: 8.5,
      depth: 8.8,
      wall: gault,
      heads: [2.55, 5.4],
      panes: [2, 1],
      gardenWall: gault,
      bay: { wide: 2.8, at: 0.73, out: 0.78, lights: 2 },
      lower: [[0.37, 0.92, 1]],
      upperWindows: [
        [0.16, 1.08, 1],
        [0.39, 1.16, 1],
        [0.73, 1.71, 2],
      ],
      rear: [
        [4.1, [5.45, 6.5, 'gable']],
        [3.6, [2.52, 3.43, 'lean']],
      ],
      outrigger: false,
      homes: [['w175420005', 'L', { paint: '#493832' }]],
    },
    {
      type: 'redArchRow',
      edge: 1,
      eaves: 4.85,
      ridge: 8,
      depth: 7.92,
      wall: gault,
      heads: [2.17, 4.44],
      tall: [1.35, 1.24],
      garden: 'wall',
      divider: 'wall',
      gardenWall: gault,
      outrigger: false,
      rear: [4.49, 5.78, 'gable'],
      panes: [2, 1],
      homes: [
        ['w175420013', 'R', { paint: green }],
        ['w175419995', 'L', { paint: blue, coat: white }],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 3,
      eaves: 6.3,
      ridge: 9.2,
      depth: 8.41,
      wall: 'gault:#bcad8a',
      gardenWall: gault,
      panes: [2, 1],
      motif: true,
      heads: [2.61, 5.5],
      bay: { wide: 2.63, out: 0.78, lights: 2 },
      upperWindows: [
        [0.21, 1.04, 1],
        [0.7, 1.68, 2],
      ],
      outrigger: false,
      rear: [5.45, 7.18, 'gable'],
      homes: [
        ['w175420007', 'R', { paint: red }],
        [
          'w175420009',
          'L',
          { eaves: 5.8, ridge: 9, heads: [2.47, 5.05], paint: green, side: [2.7, 3.44, 'lean'] },
        ],
      ],
    },
    // Three groups of villas, including the short return behind the
    // main line at the southern end of the first group.
    {
      type: 'stoneBayRow',
      edge: [7, 9],
      eaves: 6.7,
      ridge: 8.9,
      depth: 8.5,
      wall: gault,
      heads: [2.58, 5.69],
      motif: true,
      outrigger: false,
      gardenWall: gault,
      bay: { wide: 2.52, out: 0.71, lights: 2 },
      rear: [5.4, 6.71, 'gable'],
      homes: [
        [
          'w175421673',
          'LRL',
          { at: [5.68, 12.18], paint: blue, each: { 1: { paint: red }, 2: { paint: green, coat: white } } },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 5,
      eaves: 6.5,
      ridge: 8.8,
      depth: 7.49,
      wall: 'gault:#c1af8a',
      gardenWall: gault,
      panes: [2, 1],
      heads: [2.63, 5.67],
      outrigger: false,
      rear: [5.21, 6.71, 'cross'],
      homes: [['w175420001', 'RLR', { paint: '#453537', each: { 1: { paint: green }, 2: { paint: blue } } }]],
    },
    {
      type: 'stoneBayRow',
      edge: 3,
      eaves: 6,
      ridge: 8.9,
      depth: 7.78,
      wall: gault,
      heads: [2.5, 5.21],
      gardenWall: gault,
      motif: true,
      bay: { wide: 2.24, out: 0.58 },
      outrigger: false,
      rear: [4.8, 6.24, 'gable'],
      homes: [['w175420003', 'LRL', { paint: blue, each: { 1: { paint: red }, 2: { paint: '#493934' } } }]],
    },
    // House within the back plot, with no mapped through-route.
    {
      type: 'lintelRow',
      edge: 3,
      eaves: 5.7,
      ridge: 6.9,
      wall: 'gault:#c8b793',
      cover: 'slate:#5b6166',
      frame: '#e2ddcf',
      porch: 'hood',
      garden: 'none',
      drive: 'none',
      outrigger: false,
      depth: 6.1,
      homes: [['w175419998', 'R', { paint: green }]],
    },
  ],
} satisfies StreetStudy
