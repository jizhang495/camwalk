import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// West of Brooks Road, in order southwards. The gap to the carriageway
// widens from 21 to 32 m. Leave grass beyond the drives of the last row.
// The 1930s housing and six-house grouping have a local precedent at
// 114–124 (Cambridge 2000). No numbers assigned to these footprints.
// https://www.cambridge2000.com/cambridge2000/html/date_built/1900.html
// OSM Dec 2026 and EA 1 m roof ranges, 2022 composite. Use a common
// roof for each connected run. Estimate the first missing half from
// w430755198 and w132571531 from the adjacent end pair. Finishes, small
// additions, bays, garden boundaries and door positions are estimates.
const stock = 'gault:#bcaa86'
const light = 'render:#dedacc'
const buff = 'brick:#ab826b'
const cream = 'render:#e9e2ca'
const row = {
  edge: 0,
  wall: stock,
  cover: 'plain:#574b42',
  gutter: '#3a3735',
  porch: 'hood',
  screen: false,
  drive: 'none',
  footway: 12,
  crossing: 6.1,
  garden: 'hedge',
  stackWall: 'brick:#855649',
  glazing: 'top',
  doorStyle: 'panel',
} satisfies HomeChange

export default {
  homes: [
    {
      ...row,
      type: 'councilPlain',
      depth: 7.6,
      eaves: 5.8,
      ridge: 7.65,
      homes: [
        [
          'w430755180',
          'L',
          { roof: 'gable', eaves: 6.1, ridge: 7.8, wall: cream, paint: '#3e5751', garden: 'picket' },
        ],
        ['w132571528', 'R', { upper: light, drive: 'front', paving: 'gravel', paint: '#683632' }],
        ['w430755189', 'L', { wall: 'painted:#e6e2d5', porch: 'glazed', drive: 'side', paint: '#265262' }],
      ],
    },
    {
      ...row,
      type: 'hoodedRow',
      depth: 7.7,
      eaves: 5.35,
      ridge: 7.9,
      wall: buff,
      upper: 'dash:#bcae98',
      garden: 'privet',
      homes: [
        ['w132571522', 'R', { bay: { wide: 2.12 }, paint: '#39443a', paving: 'flags' }],
        [
          'w430755198',
          'L',
          { upper: light, bay: { wide: 2.12 }, drive: 'front', paving: 'block', paint: '#682d24' },
        ],
      ],
    },
    {
      ...row,
      type: 'councilPlain',
      depth: 7.6,
      eaves: 5.75,
      ridge: 7.55,
      footway: 13,
      homes: [
        ['w132571534', 'R', { wall: buff, paint: '#435660', drive: 'side', garden: 'open' }],
        ['w430755209', 'L', { wall: stock, porch: 'lean', paint: '#51372c', loft: ['light'] }],
      ],
    },
    // Six plots sharing shallow pitched eaves. Pair the entrances and let
    // the upper sashes stand over a continuous course in the brickwork.
    {
      ...row,
      type: 'councilPlain',
      depth: 7.35,
      eaves: 5.95,
      ridge: 7.8,
      wall: buff,
      footway: 14.1,
      band: 'brick:#845949',
      bandAt: [2.85],
      doorStyle: 'half',
      stack: 'far',
      pots: 3,
      lower: [[0.66, 2.04, 3]],
      upperWindows: [
        [0.24, 0.92, 2],
        [0.68, 1.65, 3],
      ],
      homes: [
        ['w132571515', 'L', { paint: '#29483c', garden: 'picket', porch: 'recess' }],
        ['w430755216', 'R', { paint: '#335b78', garden: 'wall', drive: 'front', paving: 'block' }],
        ['w430755220', 'L', { wall: light, drive: 'front', paving: 'gravel', paint: '#56575a' }],
        ['w430755226', 'R', { wall: 'brick:#99715b', paint: '#823628', garden: 'beds', loft: ['light'] }],
        ['w430755230', 'L', { wall: 'painted:#d7d3c4', paint: '#283543', garden: 'open' }],
        ['w430755234', 'R', { drive: 'side', paint: '#722d35', porch: 'glazed' }],
      ],
    },
    {
      ...row,
      type: 'councilRow',
      wall: stock,
      depth: 7.48,
      eaves: 5.8,
      ridge: 7.8,
      footway: 17.5,
      homes: [
        ['w132571512', 'R', { paint: '#23463b', drive: 'side', garden: 'fence' }],
        ['w430755240', 'L', { paint: '#6c403c', upper: cream, garden: 'ranch' }],
        [
          'w430755243',
          'R',
          { paint: '#3a3c42', upper: cream, bay: false, lower: [[0.66, 2.03, 3]], garden: 'open' },
        ],
        ['w430755247', 'L', { paint: '#2b5362', porch: 'glazed', drive: 'front', paving: 'block' }],
      ],
    },
    // Wider final pair at the garage access. The two extra ground-floor
    // lights and the end-wall stair lights are inferred from the extra width.
    {
      ...row,
      type: 'councilPlain',
      depth: 7.45,
      eaves: 5.65,
      ridge: 7.8,
      footway: 18,
      wall: 'brick:#a57460',
      drive: 'front',
      lower: [
        [0.44, 1.26, 2],
        [0.8, 2.21, 4],
      ],
      upperWindows: [
        [0.16, 1.08, 2],
        [0.44, 1.26, 2],
        [0.8, 1.82, 3],
      ],
      homes: [
        [
          'w132571513',
          'R',
          { garden: 'privet', paint: '#394439', walls: { right: { upper: [[0.48, 0.86, 1]] } } },
        ],
        [
          'w430755254',
          'L',
          { garden: 'open', paint: '#272e36', paving: 'block', walls: { left: { upper: [[0.51, 0.86, 1]] } } },
        ],
      ],
    },
    // Broader detached outline behind the service court.
    {
      type: 'lowSemi',
      edge: 0,
      depth: 8,
      wall: 'brick:#a58168',
      eaves: 5.25,
      ridge: 7.23,
      garden: 'open',
      drive: 'none',
      screen: false,
      porch: 'recess',
      lower: [
        [0.1, 1.92, 3],
        [0.27, 2.02, 3],
        [0.78, 2.02, 3],
        [0.91, 1.56, 2],
      ],
      upperWindows: [
        [0.1, 1.83, 3],
        [0.27, 1.8, 3],
        [0.5, 1.21, 2],
        [0.78, 1.8, 3],
        [0.91, 1.44, 2],
      ],
      homes: [
        [
          'w132571531',
          'C',
          {
            paint: '#313d40',
            walls: {
              rear: {
                lower: [
                  [0.18, 1.6, 2],
                  [0.41, 2.3, 4],
                  [0.8, 2.1, 3],
                ],
                door: 0.62,
              },
            },
          },
        ],
      ],
    },
    // Two distinct square footprints at the Brookfields crossing. The
    // flight dates are unknown. Keep the unverified uses anonymous.
    {
      type: 'detached',
      edge: 0,
      depth: 8.7,
      garden: 'open',
      drive: 'none',
      screen: false,
      wall: 'brick:#99644e',
      homes: [
        [
          'w132837258',
          'R',
          {
            eaves: 5.5,
            ridge: 7.15,
            bay: false,
            lower: [
              [0.44, 1.3, 2],
              [0.77, 2, 3],
            ],
            paint: '#3a3c3b',
          },
        ],
        [
          'w132837261',
          'L',
          {
            eaves: 6.5,
            ridge: 9.1,
            depth: 9.9,
            porch: 'round',
            garden: 'none',
            wall: light,
            stack: 'both',
            walls: {
              left: {
                lower: [
                  [0.35, 1.54, 2],
                  [0.74, 1.54, 2],
                ],
                upper: [
                  [0.35, 1.35, 2],
                  [0.74, 1.35, 2],
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
