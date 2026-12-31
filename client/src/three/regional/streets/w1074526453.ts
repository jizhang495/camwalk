import type { StreetStudy } from '../streetStudies'

// Mill Road north, from Sedgwick to Catharine. Fronts and side returns
// follow the OSM plots at 774e0cc2a. EA 2022 composite, with estimates
// at the Sedgwick corner and the little gabled house on Catharine.
// 175 and 175A as in the 2015–16 Mill Road History Project survey
// https://capturingcambridge.org/wp-content/uploads/2016/01/175_Mill_Road_1st-ed-2016-01-12.pdf#page=7
// John Sutton, 19 January 2026. The slate roof runs over both shops.
// No. 175 has three upper casements on Mill Road. The two roof lights
// belong to 175A, with its upper windows in the Catharine Street gable.
// The shared eaves, ridge and string course heights are estimates.
// https://www.geograph.org.uk/photo/8236578
export default {
  homes: [
    {
      type: 'shopRow',
      edge: 3,
      road: 'w143755556',
      outrigger: false,
      doorStyle: 'none',
      wall: 'gault:#bda983',
      eaves: 4.95,
      ridge: 7.15,
      stack: 'none',
      heads: [2.5, 4.69],
      glazing: 'top',
      homes: [
        [
          'w133641317',
          'L',
          {
            upperWindows: [
              [0.19, 0.87, 1, 4.69, 1.19],
              [0.5, 0.87, 1, 4.69, 1.19],
              [0.81, 0.87, 1, 4.69, 1.19],
            ],
            frame: '#392d29',
            wall: 'painted:#61bbab',
            paint: '#218d83',
            shop: {
              paint: '#218d83',
              fascia: '#f6f2e7',
              ink: '#992d2d',
              door: 'left',
              high: 2.94,
              stall: 0.48,
              text: 'CUT PRICE CARPETS',
            },
          },
        ],
        [
          'w133641320',
          'R',
          {
            upperWindows: [],
            loft: ['lights'],
            roofLights: [0.35, 0.745],
            band: 'gault:#9d8058',
            bandAt: [3.82],
            bandHigh: 0.13,
            cogged: 'band',
            paint: '#155842',
            shop: { paint: '#155842', fascia: '#155842', door: 'right', high: 2.94, round: 2.6 },
            sides: 'gault:#c4ad83',
            walls: {
              right: {
                door: 0.607,
                gable: [
                  [0.287, 1.04, 1, 5.11, 1.11],
                  [0.649, 0.68, 1, 5.11, 1.11],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 0,
      road: 'w143755554',
      outrigger: false,
      homes: [
        [
          'w133641319',
          'R',
          { eaves: 5.6, ridge: 7.34, panes: [2, 1], paint: '#364749', wall: 'gault:#b8a382', scraper: true },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w133502080',
      'courtFlats',
      {
        front: 4,
        floors: 2,
        eaves: 5.85,
        ridge: 7.9,
        wall: 'gault:#b9a481',
        bands: [[2.99, 0.13, 'brick:#915540']],
        cover: 'slate:#5a616a',
        door: '#40535b',
        walls: { 4: ['wnwwn', 'wdwws'], 5: ['WW', 'WW'], 3: ['w', 's'] },
        usual: ['.'],
        paths: false,
      },
    ],
    [
      'w133641302',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 5.8,
        ridge: 5.8,
        wall: 'gault:#b4a17d',
        door: '#354444',
        cover: 'felt:#595d60',
        parapet: 0.16,
        walls: { 0: ['nw', 'dW'], 2: ['nw', 'ww'] },
      },
    ],
    [
      'w133641304',
      'courtFlats',
      {
        front: 2,
        floors: 2,
        eaves: 5.3,
        ridge: 6.4,
        wall: 'gault:#c5b18d',
        bands: [[2.62, 0.14, 'brick:#965a4c']],
        door: '#485045',
        cover: 'slate:#595d63',
        canopy: 'hood',
        walls: { 2: ['WnnW', 'WddW'], 4: ['wwsw', 'ww.w'], 3: ['.nw.', '.sw.'] },
        usual: ['.'],
        paths: false,
      },
    ],
  ],
  parade: [
    ['w133641322', { edge: 3, wall: 'stock:#ccba96', heights: [6, 8.2], shops: ['pine'] }],
    [
      'w133641313',
      { edge: 3, wall: 'paintedStock:#dedbd2', heights: [5.8, 8.1], shops: ['cycle'], casements: true },
    ],
    ['w133641311', { edge: 3, wall: 'stock:#c1ad87', heights: [5.8, 7.8], shops: ['slate'] }],
  ],
} satisfies StreetStudy
