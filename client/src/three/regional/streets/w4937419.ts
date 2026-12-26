import type { StreetStudy } from '../streetStudies'

// Abbey Street, New Street and Simpers Walk. Committee report 23 Feb
// 2005 §2 (C/99/0314/FP) gives a U around a private parking court, nine
// dwellings to the south and seven fronting the former allotments.
// https://democracy.cambridge.gov.uk/Data/Planning/20050223/Agenda/Item%204.8%20-%20Land%20At%20Abbey%20Street%20And%20New%20Street%20Cambridge%20Cambridgeshire.pdf
// The later report 16/0608/FUL describes the northern range of two
// storeys plus attic, including its four undercroft spaces.
// https://democracy.cambridge.gov.uk/documents/s34879/16-0608-FUL%20Harvest%20House.pdf
// Mapped sides, spans and drive lines from OSM at 774e0cc2a, roof ranges
// from the EA 2022 composite. Divisions within terraces, facing brick,
// rear additions, precise doors and heights without a fit are estimates.
export default {
  homes: [
    // Older two-storey houses on the west side with alternating rear
    // wings. The western part of each footprint follows the yard line.
    {
      type: 'redArchRow',
      edge: 1,
      wall: 'gault:#b3a07c',
      depth: 8.44,
      eaves: 6.72,
      ridge: 8.4,
      garden: 'wall',
      paving: 'flags',
      outrigger: false,
      rear: [4.88, 5.83, 'shed'],
      homes: [
        ['w69200854', 'R', { edge: 3, paint: '#4b3532', garden: 'rail' }],
        ['w25775401', 'L', { paint: '#33483e', panes: [1, 1] }],
        [
          'w69200853',
          'R',
          {
            edge: 3,
            paint: '#535762',
            coat: 'painted:#dbd8ce',
            eaves: 7.85,
            ridge: 7.85,
            parapet: 0.24,
            stack: 'none',
          },
        ],
        ['w69200855', 'L', { paint: '#623b2b', garden: 'open', keys: true }],
      ],
    },
    // The six close-spaced fronts on the east have their own thresholds.
    // Continue round the chamfer to the two separately mapped end plots.
    {
      type: 'buffHouse',
      edge: 3,
      wall: 'gault:#ccb18c',
      cover: 'concrete:#685750',
      eaves: 6.42,
      ridge: 8.73,
      garden: 'open',
      drive: 'none',
      paving: 'block',
      frame: '#f2ece1',
      homes: [
        [
          'w137311267',
          'RLLRRL',
          {
            each: {
              0: { paint: '#344055', band: 'brick:#a5674d' },
              1: { paint: '#47605c' },
              2: { paint: '#643e3c', loft: ['light'] },
              3: { paint: '#42484c' },
              4: { paint: '#4f6657' },
              5: { paint: '#643b2e', band: 'brick:#a5674d' },
            },
          },
        ],
        [
          'w137318926',
          'L',
          { edge: 3, eaves: 6.1, ridge: 8.5, ridges: 'each', roof: 'hip', paint: '#555347', garden: 'none' },
        ],
        [
          'w137318925',
          'R',
          { edge: 2, road: 'w3987009', eaves: 6.1, ridge: 8.5, ridges: 'each', paint: '#34485c' },
        ],
      ],
    },
    {
      // The path runs close to these fronts. No projecting gate or
      // garden rail along Simpers Walk.
      type: 'buffHouse',
      edge: 1,
      road: 'w69200852',
      eaves: 6.5,
      ridge: 8.7,
      garden: 'none',
      drive: 'none',
      porch: 'none',
      wall: 'gault:#c2aa85',
      cover: 'concrete:#675650',
      frame: '#eae7d9',
      homes: [
        [
          'w137311270',
          'RLRLLRL',
          {
            each: {
              0: { paint: '#563435' },
              1: { paint: '#344d54' },
              2: { paint: '#3d5048' },
              3: { paint: '#76382a', loft: ['light'] },
              4: { paint: '#4a4340' },
              5: { paint: '#31524f' },
              6: { paint: '#503546' },
            },
          },
        ],
      ],
    },
    // Detached pairs across New Street, with significantly deeper plots.
    {
      type: 'stoneBayRow',
      edge: 2,
      road: 'w4937416',
      wall: 'gault:#b4a077',
      eaves: 5.89,
      ridge: 7.81,
      bay: { wide: 2.56 },
      garden: 'wall',
      homes: [
        [
          'w137314632',
          'RL',
          { each: { 0: { paint: '#3a4846', garden: 'privet' }, 1: { paint: '#643d37', garden: 'rail' } } },
        ],
      ],
    },
    {
      type: 'bandedRow',
      edge: 2,
      road: 'w4937416',
      eaves: 5.8,
      ridge: 7.7,
      garden: 'wall',
      panes: [2, 1],
      homes: [
        [
          'w137314633',
          'LR',
          {
            each: {
              0: { paint: '#363d4a' },
              1: { paint: '#38544d', coat: 'painted:#e7e3d8' },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    // Beside the four older houses. Cut w149561514 from the rear where
    // wall 5 faces it squarely. The front jambs span the survey kink at 10.
    [
      'w103374904',
      'courtFlats',
      {
        front: 10,
        eaves: 6.1,
        ridge: 8.25,
        floors: 2,
        ground: 3.35,
        wall: 'gault:#b5a37f',
        cover: 'slate:#68666a',
        frame: '#e4e2da',
        door: '#3a4642',
        lintel: 'brick:#a36148',
        usual: ['.'],
        canopy: 'none',
        bars: [
          { edge: 10, deep: 8.56, more: [4.9, 0.03] },
          { edge: 11, deep: 10.94, ridge: 7.94 },
        ],
        walls: {
          5: ['w', 'T'],
          9: ['ww', 'w.'],
          10: ['wwwwwwww', '.wdwwddw'],
          11: ['w.w'],
          12: ['www', 'wdw'],
        },
        sizes: { T: [3.1, 2.94, 0], w: [1.13, 1.45, 2] },
        stacks: [
          [4.91, 4.22, 4],
          [14.53, 4.22, 4],
        ],
      },
    ],
    // New Street, front looking south-east with the mapped private drive
    // w149561521 midway along. Its endpoints project to 25.33 and 25.54 m.
    [
      'w149308686',
      'courtFlats',
      {
        front: 0,
        eaves: 5.47,
        ridge: 8.7,
        floors: 2,
        ground: 3.01,
        wall: 'gault:#c5ad87',
        cover: 'concrete:#69544b',
        frame: '#f3ede2',
        lintel: 'brick:#a86c4c',
        door: '#3e514b',
        canopy: 'slab',
        walls: {
          0: ['nwwnnwwnwnwwnnwwnnw', 'dwwddwwdTdwwddwwddw'],
          1: ['.s.'],
          2: ['wwwwwwwwwwwwww', 'wdwwdww.wwdwdw'],
          3: ['s.'],
        },
        widths: {
          0: [2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 4.48, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1],
        },
        sizes: { T: [3.55, 2.65, 0], w: [1.36, 1.17, 2] },
        bands: [[2.8, 0.14, 'brick:#a5624a']],
      },
    ],
    // The north block with its communal entrance on Harvest Way. The
    // parking court is to the rear at the head of w149561518.
    [
      'w137314637',
      'courtFlats',
      {
        front: 2,
        floors: 2,
        eaves: 6.54,
        ridge: 9.51,
        ground: 3.36,
        wall: 'gault:#c9ae89',
        frame: '#e8e3dc',
        cover: 'concrete:#65514a',
        door: '#46524e',
        canopy: 'gable',
        usual: ['.s.'],
        walls: { 0: ['wWwwwWw', 'wUUUULw'], 2: ['wWwnwWw', 'wwWDWww'] },
        widths: { 0: [3.35, 2.7, 2.7, 2.7, 2.7, 3.44, 3.1] },
        dormers: [4.65, 1.44, 1.25],
        parking: 4.86,
        lintel: 'brick:#ab6949',
      },
    ],
  ],
} satisfies StreetStudy
