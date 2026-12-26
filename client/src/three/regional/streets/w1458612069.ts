import type { StreetStudy } from '../streetStudies'

// East side of Girton Road south of the bend and the two fronts facing
// each other across the first straight part of w238312626. The end of
// that lane also serves the L plans recorded in w10566418.
// OSM edges and EA 1 m roof ranges as at b4224293. The fifth to ninth
// metre of frontage here can belong to a single storey and a loft. Both
// detached houses and bungalows occur in the CB3 0LJ Land Registry and
// listing data (checked 26 December 2026). No house-number matches assumed.
// https://www.primelocation.com/house-prices/cambridgeshire/girton/girton-road/
// https://www.onthemarket.com/uk-house-prices/girton-road-cambridge/
// Five unclassified outlines treated as residential estimates. Openings,
// roof direction, materials, hedge lines and private drives inferred.

export default {
  homes: [
    {
      type: 'postWarSemi',
      edge: 2,
      eaves: 5.2,
      ridge: 6.5,
      ridges: 'across',
      wall: 'brick:#af835f',
      cover: 'concrete:#645248',
      frame: '#f0e9d8',
      porch: 'hood',
      stack: 'none',
      screen: false,
      drive: 'front',
      garden: 'beds',
      paving: 'gravel',
      homes: [
        [
          'w925168463',
          'L',
          {
            lower: [[0.68, 2.1, 3]],
            upperWindows: [
              [0.24, 1.08, 2],
              [0.71, 1.72, 3],
            ],
            paint: '#474538',
          },
        ],
        [
          'w204826644',
          'R',
          {
            eaves: 5.4,
            ridge: 6.9,
            wall: 'brick:#a06e52',
            paint: '#594535',
            porch: 'canopy',
            panels: 'board:#e2e2d4',
            lower: [[0.66, 2.72, 4]],
            upperWindows: [
              [0.19, 1.26, 2],
              [0.67, 2.48, 3],
            ],
            garden: 'privet',
            paving: 'block',
          },
        ],
      ],
    },
    {
      type: 'bungalow',
      cover: 'concrete:#645348',
      roof: 'gable',
      ridges: 'across',
      wall: 'brick:#ae8866',
      frame: '#eae8da',
      trim: '#e4dbce',
      porch: 'hood',
      lower: [
        [0.19, 1.88, 3],
        [0.81, 1.92, 3],
      ],
      garden: 'open',
      drive: 'front',
      homes: [
        [
          'w204826652',
          'C',
          {
            edge: 4,
            eaves: 3.6,
            ridge: 6,
            depth: 9.55,
            rear: [2.8, 4.15, 'gable'],
            gableWindows: [[0.5, 1.45, 2, 4.85, 1.12]],
            paint: '#424d43',
            paving: 'gravel',
          },
        ],
        [
          'w204826645',
          'C',
          {
            edge: 2,
            eaves: 3.5,
            ridge: 5.6,
            gableWindows: [[0.5, 1.32, 2, 4.58, 1.04]],
            wall: 'brick:#9e7357',
            paint: '#604934',
            paving: 'concrete',
            garden: 'beds',
            porch: 'recess',
          },
        ],
      ],
    },
    {
      type: 'detached',
      edge: 2,
      eaves: 4.8,
      ridge: 7,
      wall: 'brick:#98624d',
      upper: 'render:#ddd6c6',
      cover: 'plain:#614739',
      frame: '#eee9d9',
      bay: { shape: 'square', at: 0.8, wide: 3, out: 0.75, top: 'hip' },
      stack: 'door',
      porch: 'arch',
      lower: [[0.2, 2.54, 4]],
      upperWindows: [
        [0.2, 2.18, 3],
        [0.48, 1.16, 2],
        [0.8, 2.39, 3],
      ],
      drive: 'front',
      garden: 'hedge',
      paving: 'gravel',
      homes: [['w204826649', 'C', { paint: '#51372a' }]],
    },
    {
      type: 'detached',
      road: 'w238312626',
      edge: 5,
      eaves: 5.3,
      ridge: 7.9,
      depth: 5,
      rear: [5.27, 7.38, 'gable'],
      wall: 'brick:#9a6a53',
      upper: 'dash:#d9ccb4',
      cover: 'plain:#654d44',
      porch: 'round',
      bay: { wide: 2.66, at: 0.81, top: 'hip' },
      lower: [[0.18, 2.15, 3]],
      upperWindows: [
        [0.18, 2.1, 3],
        [0.5, 1.02, 2],
        [0.81, 2.2, 3],
      ],
      drive: 'none',
      garden: 'beds',
      paving: 'flags',
      homes: [['w204826639', 'C', { paint: '#3e4938' }]],
    },
    {
      type: 'detached',
      road: 'w238312626',
      edge: 1,
      eaves: 6.5,
      ridge: 8.6,
      ridges: 'across',
      roof: 'hip',
      wall: 'brick:#8d5140',
      upper: 'render:#e0d8c4',
      stack: 'both',
      stackWall: 'brick:#8d5140',
      cover: 'plain:#6b4938',
      glazing: 'bars',
      gutter: '#403733',
      porch: 'recess',
      bay: false,
      lower: [
        [0.21, 2.28, 3],
        [0.79, 2.28, 3],
      ],
      upperWindows: [
        [0.21, 2.23, 3],
        [0.5, 1.05, 2],
        [0.79, 2.23, 3],
      ],
      walls: {
        left: {
          lower: [
            [0.19, 2.55, 4],
            [0.5, 1.56, 2],
            [0.81, 2.55, 4],
          ],
          upper: [
            [0.19, 2.2, 3],
            [0.5, 1.56, 2],
            [0.81, 2.2, 3],
          ],
        },
      },
      drive: 'none',
      garden: 'open',
      paving: 'gravel',
      homes: [['w204826643', 'C', { paint: '#303e39' }]],
    },
  ],
} satisfies StreetStudy
