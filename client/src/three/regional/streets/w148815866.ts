import type { StreetStudy } from '../streetStudies'

// Northern terraces on Chesterton Road. The 2016 appraisal identifies
// local gault and slate with red details, basements and attics, then
// red brick and stone trim at Arundel House.
// https://www.greatercambridgeplanning.org/media/udehpked/chesterton-road.pdf#page=6
// OSM footprints and EA regional composite (774e0cc2a, 26 Dec 2026).
// The street side is edge 0 even on the two corners where a closer
// side road runs past the gable. Leave the mapped walk w1426200052
// outside the gardens. Divisions, steps, rear ranges and colours inferred.
// No verified current tenant for the small commercial corner.
const red = 'brick:#a85442'
const stone = 'render:#ded1b9'
export default {
  homes: [
    {
      type: 'shopRow',
      edge: 0,
      eaves: 6.1,
      ridge: 8.5,
      footway: 10,
      garden: 'paved',
      outrigger: false,
      wall: 'gault:#c0b18e',
      homes: [
        [
          'w136607940',
          'L',
          { shop: { paint: '#3c5045', door: 'right', round: 1.8 }, paint: '#263e32', lintel: red },
        ],
      ],
    },
    {
      type: 'tallBayRow',
      edge: 0,
      footway: 10,
      eaves: 6.8,
      ridge: 10.3,
      garden: 'wall',
      outrigger: false,
      bay: { wide: 3.03, out: 0.85, moulded: true },
      heads: [2.91, 5.95],
      porch: 'round',
      dormers: [{ at: 0.64, wide: 1.8, lights: 2, up: 0.44 }],
      homes: [['w136607943', 'R', { paint: '#454c62', band: red, bandAt: [3.18, 6.45], panes: [2, 1] }]],
    },
    {
      type: 'tallTownRow',
      edge: 0,
      footway: 10.4,
      garden: 'rail',
      gardenWall: 'gault:#b5a281',
      heads: [3.31, 6.47],
      tall: [2.07, 1.89],
      raise: 0.71,
      porch: 'round',
      scraper: true,
      paving: 'flags',
      outrigger: false,
      lintel: stone,
      band: red,
      bandAt: [3.71, 7.05],
      bandHigh: 0.16,
      stackWall: 'gault:#a89774',
      stackBand: red,
      dormers: [{ at: 0.48, wide: 1.54, lights: 2, up: 0.6, roof: 'gable' }],
      homes: [
        [
          'w136607945',
          'RLRLRL',
          {
            eaves: 10,
            ridge: 13.9,
            wall: 'gault:#c6b491',
            each: {
              0: { paint: '#344555' },
              1: { paint: '#293831', loft: ['light'] },
              2: { paint: '#464440', panes: [1, 1] },
              3: { paint: '#602e27', dormers: [] },
              4: { paint: '#4b5142', loft: ['lights'] },
              5: { paint: '#302c28', lintel: red },
            },
          },
        ],
        [
          'w136607941',
          'L',
          {
            eaves: 11.8,
            ridge: 14.4,
            // The Hertford Street footway crosses the corner of this plot.
            garden: 'none',
            wall: 'gault:#bfad8b',
            paint: '#1f354d',
            raise: 0.88,
            heads: [3.55, 7.33],
            bandAt: [4, 7.75],
            lower: [
              [0.54, 1.21, 1],
              [0.82, 1.21, 1],
            ],
            upperWindows: [
              [0.18, 1.14, 1],
              [0.54, 1.21, 1],
              [0.82, 1.21, 1],
            ],
          },
        ],
        [
          'w136607942',
          'RL',
          {
            eaves: 12.3,
            ridge: 14.6,
            depth: 8.95,
            wall: 'gault:#bda988',
            paint: '#3b4840',
            raise: 0.87,
            heads: [3.57, 7.39],
            bandAt: [4, 7.75],
            each: { 0: { paint: '#513e30', loft: ['light'] } },
          },
        ],
        [
          'w136607944',
          'RL',
          {
            eaves: 10.2,
            ridge: 13.3,
            wall: 'gault:#bbaa8b',
            paint: '#474143',
            each: { 1: { paint: '#583530', panes: [3, 2] } },
          },
        ],
        [
          'w136607947',
          'R',
          {
            eaves: 8.3,
            ridge: 13.1,
            stack: 'middle',
            pots: 4,
            heads: [2.79, 5.27],
            tall: [1.66, 1.51],
            bandAt: [3.13, 5.71],
            wall: 'gault:#baa981',
            paint: '#2e4240',
            raise: 0.4,
            porch: 'hood',
            dormers: [{ at: 0.5, wide: 2.06, lights: 3, up: 0.85 }],
          },
        ],
      ],
    },
  ],
  blocks: [
    // Long hotel range. Three linked roof ridges, the narrow service wing
    // on the right and a deeper return at the back of the west rooms.
    [
      'w148815859',
      'store',
      {
        front: 1,
        floors: 3,
        eaves: 12.2,
        ridge: 15.7,
        roof: 'gable',
        wall: 'brick:#a95844',
        cover: 'slate:#52565a',
        bars: [
          { at: [-0.3, 53.3, 0, 13.8] },
          { at: [51.9, 63.65, 0, 10.4] },
          { at: [58.5, 63.65, 6.4, 33], ridge: 14.3 },
          { at: [8.2, 24.1, 9, 21.1], roof: 'hip', ridge: 15 },
        ],
        stacks: [
          [1.3, 6.84, 3],
          [12, 6.9, 4],
          [24.2, 6.86, 4],
          [39.1, 6.86, 3],
          [50.8, 6.86, 3],
          [61.9, 5.2, 3],
        ],
        stackWall: 'brick:#984d38',
        gablets: [
          [1, 0.071, 4.54, 2.87],
          [1, 0.214, 4.54, 2.87],
          [1, 0.357, 4.54, 2.87],
          [1, 0.643, 4.54, 2.87],
          [1, 0.786, 4.54, 2.87],
          [1, 0.929, 4.54, 2.87],
        ],
        frame: '#f2e9d8',
        lintel: stone,
        sill: '#d9cbb2',
        bands: [
          [0.54, 0.28, stone],
          [3.93, 0.27, stone],
          [8.06, 0.18, stone],
          [11.8, 0.22, stone],
        ],
        sizes: { w: [1.38, 2.05, 2], n: [0.92, 1.73, 1] },
        head: 3.07,
        glazing: 'top',
        bay: [2.87, 0.75],
        usual: ['w'],
        pitch: 3.48,
        door: '#412e25',
        canopy: 'none',
        walls: {
          1: [
            '.w..w..w.....w..w..w.',
            'wCwwCwwCwnwnwCwwCwwCw',
            'wCwwCwwCwnwnwCwwCwwCw',
            'wCwwCwwCwnDnwCwwCwwCw',
          ],
          2: ['wnwnwwnwnw', 'wwnwwnwwnd'],
          4: ['swnwnws', 'wsswdws'],
          8: ['wwnwwnnww'],
          10: ['sn'],
          15: ['ww', 'dw'],
        },
      },
    ],
    // Yard behind the high fronts. Keep the narrow access w224261560 clear.
    [
      'w224261558',
      'store',
      {
        front: 2,
        floors: 2,
        eaves: 5.9,
        ridge: 7.9,
        roof: 'hip',
        wall: 'brick:#a9634a',
        cover: 'slate:#585a5f',
        bands: [[3, 0.18, stone]],
        walls: { 2: ['wwwnwwnwww', 'wWwdwwdwWw'], 0: ['wnwwnwwnw'], 1: ['wsww'], 3: ['wnnw', 'wwdw'] },
        sizes: { w: [1.28, 1.58, 2] },
        frame: '#eae6dc',
        door: '#493125',
      },
    ],
    [
      'w224261561',
      'store',
      {
        front: 1,
        floors: 2,
        eaves: 6,
        ridge: 7.4,
        roof: 'gable',
        cover: 'slate:#5d5b5a',
        wall: 'gault:#baaa87',
        stacks: [
          [4, 3.1, 2],
          [22, 3.1, 2],
        ],
        frame: '#f4eee1',
        walls: { 1: ['wwnnwwwnw', 'wdwwwdwnw'], 2: ['ws', 'wd'], 3: ['wswwswsw'], 0: ['w'] },
      },
    ],
    [
      'w224261563',
      'store',
      {
        front: 0,
        eaves: 3.8,
        ridge: 5.1,
        roof: 'hip',
        cover: 'concrete:#6e5c50',
        wall: 'brick:#945943',
        frame: '#c3baaa',
        garageDoor: '#384e41',
        walls: { 0: ['GGdG'], 1: ['ss'], 2: ['nwLw'], 3: ['s'] },
      },
    ],
  ],
} satisfies StreetStudy
