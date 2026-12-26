import type { StreetStudy } from '../streetStudies'

// Victoria Road, the corner at Corona Road and the gyratory island.
// OSM, EA regional 1 m profile ranges (774e0cc2a, 26 Dec 2026).
// https://greatercambridgeplanning-uat.azurewebsites.net/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf
// https://www.cambridge.gov.uk/media/2423/final_mitchams_corner_development_framework_100816_low_res__0.pdf#page=54
// https://democracy.cambridge.gov.uk/documents/s25298/14-0506-FUL%20-%20121%20Chesterton%20Road%20Report.pdf#page=2
// 2014 report on 121 Chesterton Road describes a concealed parking deck,
// mansard to the street and single-storey sheds on the return. Follow the
// existing outline. Leave the former bank and retail signs unlettered.
// Window counts, terrace door sides, rear details and roof colours inferred.
export default {
  homes: [
    {
      type: 'stoneBayRow',
      edge: 3,
      eaves: 6.65,
      ridge: 8.52,
      heads: [2.91, 5.72],
      depth: 7.91,
      wall: 'gault:#bfa97f',
      band: 'brick:#a15641',
      bandAt: [3.12, 6.11],
      stack: 'door',
      stackWall: 'gault:#ac976f',
      garden: 'rail',
      paving: 'tiles',
      porch: 'round',
      panes: [2, 1],
      outrigger: false,
      homes: [
        ['w176496583', 'R', { paint: '#395149', bay: { wide: 2.58, out: 0.59 } }],
        ['w176496585', 'L', { paint: '#783e3a', loft: ['light'], bay: { wide: 2.71, out: 0.64 } }],
      ],
    },
    {
      type: 'bandedRow',
      edge: 9,
      eaves: 5.8,
      ridge: 8.3,
      heads: [2.54, 5.12],
      depth: 7.38,
      garden: 'paved',
      outrigger: false,
      roof: ['hip', 'gable'],
      rear: [4.54, 6.18, 'hip'],
      wall: 'gault:#baa783',
      stackWall: 'gault:#a18d6e',
      band: 'brick:#a25543',
      lintel: 'brick:#a25543',
      porch: 'round',
      homes: [
        [
          'w176496591',
          'LRLRL',
          {
            each: {
              0: { paint: '#2f3638', walls: { left: { lower: [[0.42, 1.12, 1]], upper: [[0.42, 1.09, 1]] } } },
              1: { paint: '#56332c' },
              2: { paint: '#2b4654', loft: ['light'] },
              3: { paint: '#283a35', coat: 'painted:#ebe2d1' },
              4: { paint: '#623b2a', paving: 'flags', panes: [3, 2] },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    // Façade of the Portland Arms modelled separately on edge 0, flanked by
    // two narrower hip roofs which run back along the splayed wings.
    [
      'w166369101',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 7.1,
        ridge: 9.5,
        ground: 3.5,
        roof: 'hip',
        wall: 'brick:#a05640',
        cover: 'plain:#834932',
        stackWall: 'brick:#884531',
        stacks: [
          [0.33, 3.49, 3],
          [13.86, 3.49, 3],
        ],
        bars: [
          { edge: 0, deep: 6.89, more: [1.42, 1.47] },
          { edge: 1, deep: 7.22, more: [2, 0] },
          { edge: 7, deep: 7.43, more: [0, 2] },
        ],
        frame: '#ece1c9',
        sill: '#dbc9a6',
        glazing: 'bars',
        door: '#304136',
        walls: {
          0: ['.'],
          1: ['wwn', 'Wwd'],
          2: ['ns', 'dL'],
          3: ['ww', 'ws'],
          4: ['ns', 'ds'],
          5: ['ws', 'wd'],
          6: ['nw', 'wn'],
          7: ['nww', 'dwW'],
        },
      },
    ],
    [
      'w110256314',
      'store',
      {
        front: 2,
        floors: 2,
        eaves: 6.2,
        ridge: 8,
        roof: 'hip',
        crown: 3.68,
        wall: 'brick:#ac694e',
        cover: 'plain:#6e4436',
        frame: '#f4ebd9',
        door: '#313d3a',
        glazing: 'top',
        lintel: 'render:#d6c9b2',
        bands: [[3.15, 0.2, 'render:#d1c4ac']],
        walls: {
          2: ['www', 'WFW'],
          0: ['ww', 'FD'],
          5: ['www', 'FFW'],
          8: ['wn', 'dw'],
          10: ['w'],
          12: ['nww', 'nws'],
        },
      },
    ],
    [
      'w3993012',
      'store',
      {
        front: 1,
        eaves: 4,
        ridge: 8,
        roof: 'mansard',
        knee: [3.38, 1.49],
        cover: 'plain:#705147',
        wall: 'brick:#ac6e54',
        frame: '#484e50',
        door: '#354449',
        ground: 3.94,
        head: 3.08,
        piers: 0.09,
        bars: [
          { edge: 1, deep: 9.91, more: [4.6, 0] },
          { edge: 0, deep: 9.87, more: [0, 4.6], ridge: 7.82 },
        ],
        sizes: { X: [3.1, 2.59, 3], F: [2.31, 2.49, 2] },
        bands: [[3.47, 0.55, 'zinc:#5c6361']],
        walls: {
          1: ['XXDXXXXXXDXXX'],
          0: ['FXXDF'],
          4: ['L..L'],
          5: ['..sL.sL..'],
          9: ['.ss..L'],
          10: ['G.L'],
          11: ['L.L.s..sLd.'],
        },
      },
    ],
  ],
} satisfies StreetStudy
