import type { StreetStudy } from '../streetStudies'

// Mill Road north, from Sedgwick to Catharine. Fronts and side returns
// follow the OSM plots at 774e0cc2a. EA 2022 composite, with estimates
// at the Sedgwick corner and the little gabled house on Catharine.
// 175 and 175A as in the 2015–16 Mill Road History Project survey
// https://capturingcambridge.org/wp-content/uploads/2016/01/175_Mill_Road_1st-ed-2016-01-12.pdf#page=7
// Buff brick, two upper casements, paired roof lights, string course
// and pale gable. Colours and rear windows approximate. No tenant signs.
export default {
  homes: [
    {
      type: 'shopRow',
      edge: 3,
      road: 'w143755556',
      outrigger: false,
      doorStyle: 'none',
      wall: 'gault:#bda983',
      heads: [2.5, 5.1],
      band: 'brick:#9d654d',
      bandAt: [3.02],
      bandHigh: 0.13,
      glazing: 'top',
      upperWindows: [
        [0.25, 1.26, 2],
        [0.75, 1.26, 2],
      ],
      homes: [
        [
          'w133641317',
          'L',
          {
            eaves: 5.5,
            ridge: 7.6,
            shop: { paint: '#314e6b', fascia: '#294d76', door: 'left', high: 2.94, stall: 0.48 },
            loft: ['lights'],
          },
        ],
        [
          'w133641320',
          'R',
          {
            eaves: 5.6,
            ridge: 7.6,
            shop: { paint: '#37544a', fascia: '#e0d8c7', door: 'right', awning: '#325543', high: 2.94 },
            sides: 'painted:#e4decf',
            walls: { right: { upper: [[0.45, 1.16, 2]] } },
            stack: 'door',
            pots: 4,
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
    ['w133641313', { edge: 3, wall: 'brick:#ac7959', heights: [5.8, 8.1], shops: ['red'], casements: true }],
    ['w133641311', { edge: 3, wall: 'stock:#c1ad87', heights: [5.8, 7.8], shops: ['slate'] }],
  ],
} satisfies StreetStudy
