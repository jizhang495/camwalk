import type { StreetStudy } from '../streetStudies'

// Sun Street. Dukes Court has a long street elevation and short
// projecting brick wings towards Wellington Court. The path w237684848
// passes under the block around 9.1 m from the east end of the long
// frontage. Keep the return clear there when arranging ground-floor lights.
// Glazing divisions are estimated from the 2019 EA profile and frontage
// photograph of 2 Dukes Court. No identification of the occupants.
// https://pocock-shaw-residential-lettings-estate-agents-cambridge.wheree.com/
// https://democracy.cambridge.gov.uk/documents/s4489/11-0055-FUL.pdf

// The smaller Sun Street plots face the slip lane. Separate the shop lights from the office and the deep
// commercial returns. Colours and contents suggest the type of unit only.
// The western shop lacks EA coverage. Its heights follow its neighbours.
// Survey and OSM footprints at 774e0cc2a.
export default {
  parade: [
    ['w977365162', { edge: 6, heights: [6.3, 8.62], wall: 'stock:#b6a177', shops: ['black'] }],
    ['w977365161', { edge: 2, heights: [6.5, 8.8], wall: 'stock:#bcab88', shops: ['pine'], casements: true }],
  ],
  blocks: [
    [
      'w137144558',
      'councilFlats',
      {
        front: 16,
        floors: 4,
        eaves: 11.1,
        ridge: 13.6,
        roof: 'hip',
        ground: 3.05,
        wall: 'brick:#9c6855',
        base: 'brick:#875545',
        cover: 'slate:#5d5b5b',
        gutter: '#393534',
        trim: '#dedacf',
        frame: '#e3dfd4',
        sill: '#e2dbcb',
        bands: [
          [3.08, 0.19, 'render:#d9d2c2'],
          [8.15, 0.15, 'brick:#815141'],
        ],
        bars: [
          { at: [-0.06, 41.37, -0.12, 12.12] },
          { at: [-7.51, 8.49, -1.38, 12.37] },
          { at: [-5.24, 8.44, 2.3, 28.05] },
          { at: [20.68, 27.57, 5, 17.08] },
          { at: [39.96, 47.13, 2.59, 17.15] },
        ],
        walls: {
          16: ['WwwnWwwWWwwWww', 'WXDTWXwWWXDXWW'],
          14: ['Ww', 'XD'],
          18: ['ww', 'wW'],
          19: ['wnww', 'WnWW'],
          6: ['wWWn', 'ww..'],
          8: ['wWWw', 'nWWw'],
          2: ['WwwW'],
          13: ['wnWw', 'wnWw'],
        },
        widths: { 16: [2.9, 2.9, 2.65, 2.2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3.35] },
        sizes: { T: [2.07, 2.55, 0], W: [2.05, 1.44, 3], w: [1.42, 1.44, 2] },
        canopy: 'none',
        arch: true,
        usual: ['wW'],
        pitch: 3.16,
      },
    ],
    [
      'w137144593',
      'councilFlats',
      {
        front: 2,
        floors: 2,
        eaves: 6.02,
        ridge: 8.4,
        ridges: 'along',
        ground: 3.22,
        overhang: 0.13,
        cover: 'slate:#585b5f',
        wall: 'gault:#b39f7d',
        trim: '#ddd7c9',
        gutter: '#333432',
        lintel: 'render:#dedacb',
        walls: { 2: ['wnw', 'XDX'], 1: ['.wwnw.', '..www.'], 0: ['wnw', 'WnW'] },
        canopy: 'none',
        frame: '#41484b',
        usual: ['n'],
        pitch: 3.6,
      },
    ],
  ],
} satisfies StreetStudy
