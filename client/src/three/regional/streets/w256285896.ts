import type { StreetStudy } from '../streetStudies'

// Behind the south Mill Road shops. These three small lane outlines lack
// sampled heights. Use two-storey stock infill, shallow slate and simple
// timber doors as estimates. Follow the lane round the dog-leg at its
// blind end. No boundary across its turning space.
export default {
  homes: [
    {
      type: 'infill',
      edge: 1,
      eaves: 5.25,
      ridge: 7.06,
      wall: 'gault:#bba785',
      cover: 'slate:#565d63',
      frame: '#dee0d6',
      garden: 'none',
      drive: 'none',
      porch: 'none',
      homes: [
        [
          'w256285893',
          'RL',
          {
            each: {
              0: { paint: '#30505a', lower: [[0.68, 1.55, 2]] },
              1: { paint: '#465a49', loft: ['light'] },
            },
          },
        ],
        [
          'w256285895',
          'R',
          {
            edge: 3,
            depth: 5.95,
            rear: 2.9,
            eaves: 5.42,
            ridge: 7.25,
            paint: '#624442',
            lower: [
              [0.43, 1.26, 2],
              [0.77, 1.38, 2],
            ],
            upperWindows: [
              [0.17, 0.76, 1],
              [0.44, 1.22, 2],
              [0.78, 1.4, 2],
            ],
          },
        ],
        [
          'w256285894',
          'L',
          {
            edge: 2,
            depth: 6.05,
            side: 2.88,
            eaves: 5.4,
            ridge: 7.7,
            wall: 'gault:#b49f79',
            paint: '#364550',
            loft: ['lights'],
          },
        ],
      ],
    },
  ],
  // Shop widths, roof forms and storeys from the mapped plots at
  // 774e0cc2a. EA 2022 composite heights except w133151966, matched
  // to the next eaves. Fascias, contents and leases are illustrative.
  parade: [
    ['w133151966', { edge: 1, wall: 'stock:#b8a783', heights: [5.6, 7.85], shops: ['pine'] }],
    ['w133151967', { edge: 1, wall: 'stock:#a39473', heights: [5.2, 7.8], shops: ['slate', 'ochre'] }],
    ['w133151983', { edge: 1, wall: 'plaster:#dfd9cb', heights: [5.8, 7.6], shops: ['blue'] }],
    ['w133151981', { edge: 3, wall: 'stock:#b09d78', heights: [5.7, 7.7], shops: ['plum'] }],
    [
      'w1074526448',
      { edge: 1, wall: 'brick:#99684f', heights: [6.5, 8.6], shops: ['gallery'], casements: true },
    ],
    ['w133151971', { edge: 1, wall: 'stock:#bba788', heights: [7.7, 8.7], shops: ['berry'] }],
    ['w133151976', { edge: 3, wall: 'stock:#c2af8d', heights: [7.6, 8.6], shops: ['black'], casements: true }],
  ],
} satisfies StreetStudy
