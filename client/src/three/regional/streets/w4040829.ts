import type { StreetStudy } from '../streetStudies'

// North side of Fitzwilliam Road from Clarendon Road westwards.
// City Council, Brooklands Avenue Conservation Area Appraisal (2013),
// pp. 17–19 and appendix 2: grey and buff brick, slate, tall canted
// bays at 3–9, plainer pair with a lower extension at 11 and 15.
// https://www.greatercambridgeplanning.org/media/1614/brooklands-avenue-conservation-area-appraisal-2013.pdf
// Keep the neighbouring tarmac finish at the Shaftesbury Road end.
// Outlines from OSM at b4224293 and EA 11 Dec 2019 roof fits. Window
// divisions, colour, stack grouping, garden paths, the height of the
// rear store and the exact break at the low extension are estimates.
export default {
  tarmac: true,
  blocks: [
    [
      'w171038687',
      'gardenCourt',
      {
        front: 1,
        floors: 2,
        eaves: 6.6,
        ridge: 9.2,
        wall: 'gault:#c5ad88',
        cover: 'slate:#555c63',
        canopy: 'slab',
        walls: { 0: ['ww'], 1: ['www', 'wDw'], 2: ['wnw'], 3: ['wWw', 'wwW'] },
        sizes: { w: [1.25, 1.56, 2], W: [2.1, 1.61, 3] },
        door: '#364747',
      },
    ],
    // The corner house has windows to both streets, with an occupied roof.
    [
      'w171046412',
      'courtFlats',
      {
        front: 0,
        floors: 2,
        eaves: 7.3,
        ridge: 9.5,
        roof: 'hip',
        cover: 'slate:#555a61',
        wall: 'gault:#cfb996',
        bands: [[3.56, 0.13, 'render:#ded1b5']],
        lintel: 'render:#e1d2b0',
        canopy: 'slab',
        roofLights: 4.8,
        dormers: [8.4, 1.1, 1.2],
        door: '#40564b',
        bars: [
          { edge: 0, deep: 8.8, more: [0, 6.6] },
          { edge: 4, deep: 8.9, more: [2.8, 0.8] },
        ],
        walls: { 0: ['www', 'wDw'], 2: ['ww'], 4: ['wwww', 'wWnw'], 5: ['wWw'], 7: ['wnw'], 8: ['n.'] },
        sizes: { w: [1.19, 1.62, 2], W: [1.87, 1.62, 3] },
      },
    ],
    [
      'w171045220',
      'courtFlats',
      {
        front: 0,
        floors: 3,
        eaves: 10.6,
        ridge: 13.7,
        roof: 'gable',
        cover: 'slate:#545963',
        wall: 'gault:#bcb398',
        lintel: 'render:#dccbaa',
        frame: '#eeeae0',
        bands: [
          [3.51, 0.17, 'render:#d7c6a6'],
          [6.94, 0.14, 'render:#d7c6a6'],
          [10.29, 0.2, 'render:#e2d4b7'],
        ],
        bay: [3.18, 0.88],
        canopy: 'none',
        door: '#33433d',
        glazing: 'bars',
        walls: {
          0: ['CwwCCwwC', 'CddCCddC'],
          1: ['.n.'],
          2: ['wwnwwnwwnwwn', 'wWnwwnwwnWwn'],
          3: ['.n.'],
        },
        widths: { 0: [4, 3, 3, 4, 4, 3, 3, 4] },
        sizes: { w: [1.33, 2.08, 2], n: [0.82, 1.56, 1], W: [1.93, 1.8, 2] },
        stacks: [
          [0.8, 5.1, 4],
          [7.1, 5.1, 6],
          [14.25, 5.1, 6],
          [21.4, 5.1, 6],
          [27.7, 5.1, 4],
        ],
      },
    ],
    [
      'w171046410',
      'courtFlats',
      {
        front: 0,
        floors: 3,
        eaves: 10.2,
        ridge: 12.9,
        wall: 'gault:#c4af8c',
        cover: 'slate:#5f6064',
        bands: [
          [3.39, 0.13, 'render:#d8c9aa'],
          [6.68, 0.14, 'render:#deceb5'],
        ],
        lintel: 'render:#e5d5b7',
        glazing: 'bars',
        canopy: 'none',
        door: '#32434a',
        bars: [
          { at: [0, 9.8, 0, 14.6], eaves: 6.8, ridge: 9.2, ridges: 'across' },
          { at: [6.9, 22.7, -0.2, 10], ridge: 12.9, ridges: 'along' },
        ],
        walls: { 0: ['..CwwC', 'wwCwwC', 'WwCddC'], 1: ['.n.'], 2: ['wwnw'], 4: ['wn'], 5: ['wwn.'] },
        widths: { 0: [3.35, 3.35, 4.15, 3.6, 3.6, 4.15] },
        bay: [3.06, 0.86],
        sizes: { w: [1.31, 1.92, 2], n: [0.75, 1.39, 1], W: [2.1, 1.65, 3] },
        stacks: [
          [8.2, 4.9, 4],
          [14.6, 4.9, 5],
          [21.25, 4.9, 4],
        ],
      },
    ],
    // Small rear outline touching the return of the pair. Leave the shared
    // corner clear and do not assume vehicle access through the house.
    [
      'w1557646449',
      'store',
      {
        front: 3,
        eaves: 2.55,
        ridge: 3.28,
        roof: 'gable',
        wall: 'gault:#bda983',
        cover: 'slate:#595f66',
        door: '#444e4e',
        walls: { 3: ['Ld'], 1: ['s'] },
      },
    ],
  ],
} satisfies StreetStudy
