import type { StreetStudy } from '../streetStudies'

// The last three houses on the south-east side of the Ridgeway, before
// the service track from Bunkers Hill. The track itself has no access.
// Continue the paired type B gables and inset links of w501347149. The
// 4.8 m fronts alternate with 2.2 m returns on the OSM plan at b4224293.
// Jo Cowen Architects, 15 November 2021, sheets 22–30 and JDCC, 17 August
// 2022, §§10.57–60. Neither the allocation to type B nor the openings are
// certain. Heights follow the adjoining range as the regional EA survey
// predates this row. Garden gates, colours and rear lights are estimates.
// https://eddington-cambridge.co.uk/wp-content/uploads/211115_CG_Present-Made_S1S2_web.pdf
// https://democracy.cambridge.gov.uk/documents/s60021/21.04036.REM-EddingtonS1S2-JDCC-Report.pdf

export default {
  homes: [
    {
      type: 'ownGable',
      road: 'w1458822967',
      eaves: 6.05,
      ridge: 8.5,
      depth: 10,
      overhang: 0.025,
      cover: 'slate:#474a50',
      crest: '#555358',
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
      doorStyle: 'tall',
      porch: 'recess',
      door: 1.06,
      sideLight: true,
      juliet: '#926c46',
      heads: [2.44, 5.51],
      tall: [1.74, 2.2],
      patches: [[0.22, 1.5, 0.13, 2.55, 'zinc:#a17b55']],
      lower: [[0.685, 1.86, 2]],
      upperWindows: [
        [0.226, 1.22, 1],
        [0.685, 1.86, 2],
      ],
      gableWindows: [],
      flatBacks: true,
      drive: 'none',
      paving: 'block',
      garden: 'hedge',
      divider: 'picket',
      footway: 2.2,
      crossing: 1.63,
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
        ['w1463172923', 'R', { edge: 4, paint: '#a2713e' }],
        ['w1463172926', 'L', { edge: 6, paint: '#895b35' }],
        ['w1463172929', 'R', { edge: 4, paint: '#985f34' }],
      ],
    },
  ],
} satisfies StreetStudy
