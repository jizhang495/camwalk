import type { StreetStudy } from '../streetStudies'

// The older, detached house has a drive on its NE side. EA flight P_10771
// (11 Dec 2019) gives 5.5 m to eaves and 8.6 m to ridge. Hips, entrances,
// stacks and the spacing of the windows are estimates. No public approach.
//
// To the south the last three Ayrton houses complete the north side of the
// bend. Continue the 4.8 m gables and paired flat wings of w1302322125.
// Jo Cowen, 15 Nov 2021, sheets 22–30 and council elevations 17 Aug 2022.
// https://eddington-cambridge.co.uk/wp-content/uploads/211115_CG_Present-Made_S1S2_web.pdf
// https://democracy.cambridge.gov.uk/documents/s60042/Eddington%20S1S2%20drawing%20Pack%201.pdf
// These houses postdate the height flight. Doors, paving and tints estimated.
export default {
  blocks: [
    [
      'w119245450',
      'gardenCourt',
      {
        front: 1,
        floors: 2,
        roof: 'hip',
        eaves: 5.5,
        ridge: 8.6,
        cover: 'plain:#755244',
        wall: 'brick:#b88668',
        frame: '#e7e2d2',
        door: '#334841',
        canopy: 'gable',
        stacks: [
          [4.8, 5, 3],
          [14.45, 5, 3],
        ],
        walls: {
          0: ['w.w', 'wws'],
          1: ['wwwww', 'wwDww'],
          2: ['.sw', 's.w'],
          3: ['wwsww', 'WwwwW'],
        },
      },
    ],
  ],
  homes: [
    {
      type: 'ownGable',
      road: 'w1360908054',
      depth: 10,
      ridge: 8.5,
      eaves: 6.05,
      overhang: 0.025,
      cover: 'slate:#474a50',
      crest: '#555358',
      gableWindows: [],
      wall: 'brick:#cbb796',
      upper: 'brick:#d5c2a6',
      split: 3.1,
      band: 'brick:#bca688',
      bandAt: [2.69, 2.91],
      bandHigh: 0.19,
      trim: '#685344',
      gutter: '#534b43',
      sill: '#886746',
      frame: '#8c633a',
      paint: '#a2713e',
      doorStyle: 'tall',
      porch: 'recess',
      door: 1.06,
      sideLight: true,
      juliet: '#926c46',
      heads: [2.44, 5.51],
      tall: [1.74, 2.2],
      flatBacks: true,
      drive: 'none',
      paving: 'block',
      garden: 'paved',
      lower: [[0.685, 1.86, 2]],
      upperWindows: [
        [0.226, 1.22, 1],
        [0.685, 1.86, 2],
      ],
      walls: {
        left: {},
        right: {},
        rear: {
          lower: [[0.5, 3.55, 3, 2.45, 2.33]],
          upper: [
            [0.25, 1.35, 1],
            [0.71, 1.74, 2],
          ],
        },
      },
      side: {
        eaves: 5.99,
        roof: 'flat',
        cover: 'felt:#79805e',
        wall: 'brick:#c4b293',
        trim: '#8f795d',
        walls: {
          left: {},
          right: {},
          front: { lower: [[0.5, 1.17, 1, 2.44, 1.67]], upper: [[0.5, 1.23, 1, 5.51, 1.75]] },
          rear: { lower: [[0.5, 1.48, 1, 2.44, 2.31]], upper: [[0.5, 1.24, 1]] },
        },
      },
      homes: [
        ['w1302322124', 'L', { edge: 1 }],
        ['w1302322122', 'R', { edge: 7 }],
        ['w1302322123', 'L', { edge: 1, paint: '#926939' }],
      ],
    },
  ],
} satisfies StreetStudy
