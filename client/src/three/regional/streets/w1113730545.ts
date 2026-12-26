import type { StreetStudy } from '../streetStudies'

// The north-facing terrace immediately west of The Brook. Five divisions
// estimated across the 25.2 m OSM frontage, Dec 2026. Eaves and ridge
// from the EA 1 m regional survey (2022 composite). Infer gault headers,
// red lintels, doors and short paved thresholds beside footway w1485426041.
export default {
  homes: [
    {
      type: 'councilPlain',
      edge: 1,
      road: 'w4241929',
      depth: 8.3,
      eaves: 5.9,
      ridge: 7.8,
      roof: 'gable',
      wall: 'gault:#bfab89',
      cover: 'slate:#55555c',
      glazing: 'sash',
      doorStyle: 'panel',
      porch: 'round',
      stack: 'far',
      stackWall: 'gault:#b7a07d',
      pots: 5,
      trim: '#ece9e0',
      gutter: '#323032',
      garden: 'paved',
      drive: 'none',
      bins: false,
      lintel: 'brick:#9a5547',
      band: 'brick:#9a594a',
      bandAt: [2.82],
      upperWindows: [
        [0.22, 0.87, 2],
        [0.69, 1.15, 2],
      ],
      lower: [[0.68, 1.43, 2]],
      homes: [
        [
          'w132851028',
          'LRLRL',
          {
            each: {
              0: { paint: '#6e2829' },
              1: { paint: '#294149', wall: 'painted:#e3dfd1' },
              2: { paint: '#434849', loft: ['light'] },
              3: { paint: '#2b4738', wall: 'gault:#b09b78' },
              4: { paint: '#573937', walls: { right: { upper: [[0.61, 0.76, 1]] } } },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
