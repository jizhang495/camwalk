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
// Mr Ignavy, 17 April 2022. Painted arches, broad stack, canted pairs
// and the short verge. The verge limits are fitted from the kerb bend.
// https://www.geograph.org.uk/photo/7162011
// The two groups immediately west of the corner are drawn by
// places/fitzwilliamHomes.ts using the ranges in fitzwilliamRanges.ts.
export default {
  tarmac: true,
  // The raised walk resumes beyond the Glenalmond Avenue crossing and ramp.
  verges: [[2, -1, 6.2, 19.45]],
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
