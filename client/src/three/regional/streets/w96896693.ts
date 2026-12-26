import type { StreetStudy } from '../streetStudies'

// The former county police station of 1879 is Italianate, yellow brick,
// with two storeys facing Castle Street. No current occupier assumed.
// https://capturingcambridge.org/castle/county-police-station/
// https://www.realestate.bnpparibas.co.uk/property/listing/193076-shire-hall-site-castle-street
// The taller corner house has three mapped storeys and a splayed east
// wall along the way into the grounds. Edge lengths, the stepped rear
// roofs and parapet heights use OSM and EA 1 m at 774e0cc2a. The bays,
// stacks, upper sash sizes and stone courses are estimates on both.
const pale = 'render:#e1d6bf'
const slate = 'slate:#5c626a'
const cream = '#f0ece4'

export default {
  blocks: [
    [
      'w235464569',
      'councilFlats',
      {
        front: 8,
        eaves: 11,
        ridge: 13.1,
        floors: 3,
        roof: 'hip',
        cover: slate,
        ground: 3.98,
        head: 2.95,
        overhang: 0.18,
        bars: [{ at: [-0.23, 11.95, -0.05, 22.55] }, { edge: 1, deep: 6.84, ridge: 12.36, more: [0.39, 4.17] }],
        wall: 'gault:#baa784',
        bands: [
          [0.38, 0.21, pale],
          [3.93, 0.23, pale],
          [10.63, 0.33, pale],
        ],
        door: '#37413e',
        canopy: 'none',
        lintel: 'gault:#aa956e',
        sill: '#e6ddce',
        glazing: 'bars',
        frame: cream,
        pitch: 3.05,
        usual: ['wnw'],
        sizes: { w: [1.32, 1.97, 1], n: [0.84, 1.52, 1] },
        walls: { 8: ['www', 'wdw'], 0: ['n'], 1: ['www.ww', 'www.dw'], 5: ['wwnw'], 7: ['.'] },
        stacks: [
          [1.42, 6.35, 4],
          [9.38, 16.4, 4],
        ],
        paths: false,
      },
    ],
    [
      'w130065913',
      'councilFlats',
      {
        front: 11,
        eaves: 7.7,
        ridge: 8.9,
        floors: 2,
        roof: 'hip',
        cover: slate,
        bars: [
          { at: [-0.04, 14.99, -0.02, 9.4] },
          { at: [-0.03, 9.71, 5.7, 18.41] },
          { at: [8.58, 19.31, 2.13, 11.62], ridge: 8.69 },
          { at: [8.6, 12.51, 10.84, 14], ridge: 8.08 },
        ],
        wall: 'gault:#d0bb8f',
        bands: [
          [0.52, 0.28, pale],
          [3.96, 0.23, pale],
          [7.12, 0.14, pale],
          [7.56, 0.25, pale],
        ],
        frame: cream,
        glazing: 'bars',
        piers: 0.107,
        ground: 4.02,
        head: 3.01,
        overhang: 0.36,
        door: '#233631',
        lintel: pale,
        sill: '#eee5d4',
        canopy: 'hood',
        gutter: '#373637',
        usual: ['ww'],
        pitch: 3.1,
        walls: { 11: ['wwwww', 'wwDww'], 10: ['www.ww', 'www.nw'], 9: ['wnw'], 4: ['ww'], 2: ['ws'] },
        sizes: { w: [1.47, 2.03, 2], n: [0.95, 1.82, 1] },
        stacks: [
          [2, 4.8, 3],
          [12.73, 4.8, 3],
          [4.81, 15.81, 2],
        ],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
