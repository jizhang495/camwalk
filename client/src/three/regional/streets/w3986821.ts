import type { StreetStudy } from '../streetStudies'

// Christchurch Street, west side, opposite the churchyard. Six plain early Victorian
// cottages of yellow gault brick under one slate roof, straight on the pavement.
//
// Seen on photographs: https://www.geograph.org.uk/photo/8416099 (21 August 2026: brick,
// sashes, white sills, red pots, the red door with a light over it, sage and blue doors)
// and https://www.geograph.org.uk/photo/1022277 (26 October 2008: the passage with its
// white head). Both look along the whole street, so which door belongs to which of these
// six is an estimate, and so are the party lines and all backs.
// Measured: eaves and ridge in the Environment Agency 1 m height survey flown on
// 11 December 2019.
const gault = 'gault:#c2aa77',
  white = '#f1efe9'
export default {
  // Tarmac, as in the report of July 2023. Which bays are taken is an estimate. The kerbs and the old lamp are in
  // places/plans/christchurchStreet.ts.
  tarmac: true,
  parking: [
    [0, 26, 3.81, 1],
    [0, 37, 3.34, 0],
    [0, 42.6, 3.10, 4],
    [0, 61.4, 2.28, 3],
    [0, 78.8, 1.00, 5],
    [0, 84.6, 0.67, 2],
  ],
  homes: [
    {
      type: 'plainRow',
      edge: 5,
      eaves: 5.9,
      ridge: 7.6,
      depth: 8,
      wall: gault,
      stackWall: 'gault:#a8946c',
      lintel: 'gault:#cbb585',
      cover: 'slate:#77767a',
      sill: white,
      frame: white,
      glazing: 'sash',
      panes: [1, 1],
      heads: [2.4, 5.2],
      tall: [1.6, 1.5],
      door: 0.18,
      lower: [[0.66, 1.05, 1]],
      upperWindows: [[0.66, 1.0, 1]],
      stack: 'far',
      stackRows: 1,
      pots: 4,
      potColour: '#b9513a',
      gutter: '#2b2d2f',
      rear: { eaves: 4.7, ridge: 5.4, roof: 'lean' },
      outrigger: false,
      homes: [
        [
          'w171900539',
          'LLLRLR',
          {
            each: {
              0: { paint: '#b4262a', stack: 'none' },
              1: { paint: '#9aa494' },
              2: { paint: '#2f619f', passage: [0.88, 0.95, 'arch'], lower: [[0.52, 1.0, 1]], upperWindows: [[0.52, 0.98, 1]] },
              3: { paint: '#e9e7e0', coat: 'painted:#efede6', stack: 'none' },
              4: { paint: '#3a4048' },
              5: { paint: '#d8d4c8', stack: 'none' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
