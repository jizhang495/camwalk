import type { StreetStudy } from '../streetStudies'

// Richmond Terrace and both sides of the Cam at Jesus Lock.
// OSM outlines, private steps w137975143/4, riverside walk w48650737
// and EA 1 m composite roof ranges (774e0cc2a, 26 Dec 2026).
// Across the water, TL 44784 59196 locates the four cottages in the
// long outline. Historic England lists eight windows, eight gabled
// dormers and four panelled doors. The 2016 appraisal records a mix of
// plain tiles and pantiles. Approximate with a single tile finish and
// put the bend of the mansard at the measured 5 m shoulder.
// https://historicengland.org.uk/listing/the-list/list-entry/1126238
// https://www.greatercambridgeplanning.org/media/udehpked/chesterton-road.pdf#page=2
// https://greatercambridgeplanning-uat.azurewebsites.net/media/udehpked/chesterton-road.pdf#page=5
// Door sides, flues and the garden elevations are estimates.
export default {
  homes: [
    {
      type: 'plainRow',
      edge: [5, 6],
      fill: true,
      road: 'w1426200048',
      floors: 1,
      depth: 6.29,
      eaves: 3.17,
      knee: [1.83, 0.74],
      ridge: 6.4,
      cover: 'plain:#935539',
      roof: 'gable',
      crest: '#a46245',
      wall: 'render:#eee4d2',
      door: 1.38,
      doorStyle: 'panel',
      porch: 'none',
      paint: '#314543',
      frame: '#f2ede1',
      glazing: 'bars',
      lower: [
        [0.45, 1.17, 2],
        [0.8, 1.17, 2],
      ],
      upperWindows: [],
      tall: [1.45, 1.16],
      heads: [2.35, 4.63],
      garden: 'paved',
      stack: 'door',
      pots: 3,
      stackHigh: 1.09,
      stackWall: 'gault:#a4926d',
      outrigger: false,
      dormers: [
        { at: 0.26, wide: 1.45, high: 1.06, up: 0.38, roof: 'gable', lights: 2, wall: 'render:#dfd7c6' },
        { at: 0.75, wide: 1.45, high: 1.06, up: 0.38, roof: 'gable', lights: 2, wall: 'render:#dfd7c6' },
      ],
      walls: {
        rear: {
          lower: [
            [0.24, 1.3, 2],
            [0.76, 1.3, 2],
          ],
          door: 0.5,
        },
      },
      homes: [
        [
          'w136604664',
          'RLRL',
          {
            each: {
              1: { paint: '#444d4e' },
              2: { paint: '#38312b', wall: 'render:#e9e0ce' },
              3: { paint: '#334350' },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    // Audley Cottage. Two storeys of render with pantiles and casements.
    // The path climbs to the river elevation in two places at the ends.
    [
      'w136604662',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 6.6,
        ridge: 9.2,
        roof: 'gable',
        wall: 'render:#e8dcca',
        cover: 'pantile:#a05538',
        stacks: [
          [0.62, 3.31, 3],
          [12.39, 3.29, 2],
        ],
        stackWall: 'gault:#a79572',
        frame: '#f4f0e1',
        door: '#405348',
        glazing: 'top',
        walls: { 0: ['nWwWn', 'dWwWd'], 1: ['ww', 'wn'], 2: ['wwww', 'wddw'] },
        sizes: { W: [1.95, 1.69, 3], w: [1.47, 1.59, 2] },
        widths: { 0: [0.85, 1.18, 1.12, 1.18, 0.85] },
      },
    ],
    // The projections along the shorter side are already in the outline.
    // Building levels from OSM. Glazing, railings and ridge breaks inferred.
    [
      'w136605785',
      'courtFlats',
      {
        front: 7,
        floors: 3,
        eaves: 11,
        ridge: 13.9,
        roof: 'hip',
        wall: 'gault:#c2a879',
        cover: 'slate:#615e5d',
        frame: '#eee8d9',
        paths: false,
        bands: [
          [3.54, 0.15, 'brick:#9d5441'],
          [7.28, 0.15, 'brick:#9d5441'],
        ],
        gablets: [
          [7, 0.23, 4.22, 2.18],
          [7, 0.76, 4.22, 2.18],
        ],
        walls: {
          7: ['wWnWw', 'wWDWw'],
          8: ['Wwn'],
          9: ['.'],
          0: ['W'],
          1: ['w'],
          4: ['W'],
          5: ['w'],
        },
        sizes: { W: [2.08, 1.87, 3] },
      },
    ],
    // On the south bank, keep projections high above the timber walk.
    [
      'w172407010',
      'gardenCourt',
      {
        front: 6,
        floors: 4,
        eaves: 12.4,
        ridge: 16.1,
        roof: 'hip',
        paths: false,
        wall: 'gault:#b5a081',
        cover: 'slate:#595959',
        frame: '#ebe9e3',
        rail: 'bars',
        slab: '#d6cec0',
        bands: [
          [3.02, 0.16, 'brick:#8f5143'],
          [9.27, 0.19, 'brick:#8f5143'],
        ],
        balcony: [0.94],
        canopy: 'hood',
        walls: {
          6: ['WwnW', 'WwDW'],
          9: ['WJJW', 'WwwW'],
          11: ['Wnw'],
          13: ['Jw', 'ww'],
          14: ['WBwWBwW', 'WFwWFwW'],
          15: ['Wn'],
          1: ['wnWw'],
          3: ['Wn'],
        },
        usual: ['w'],
      },
    ],
    // Byron's Bear. Two active fronts meet at the corner by Jesus Green.
    // The bracket sign, lamp and painted boards are in the building model.
    [
      'w172407012',
      'store',
      {
        front: 2,
        floors: 2,
        eaves: 6.4,
        ridge: 8.5,
        roof: 'hip',
        crown: 4.8,
        wall: 'gault:#c5b28c',
        cover: 'slate:#58595a',
        stacks: [
          [2.2, 3.82, 3],
          [11.6, 9.75, 3],
        ],
        stackWall: 'gault:#aa936c',
        trim: '#e7e1d0',
        gutter: '#343a37',
        glazing: 'top',
        frame: '#224536',
        door: '#1c4333',
        ground: 3.36,
        head: 2.47,
        sizes: { w: [1.16, 1.55, 2], W: [2.43, 1.93, 3], F: [1.82, 2.24, 2] },
        walls: {
          2: ['wwnww', 'WWDWW'],
          3: ['www.ww', 'WFFdFW'],
          4: ['www', 'WdW'],
          5: ['nw', 'wW'],
          0: ['wn', 'wL'],
          1: ['nwn', 'Wdw'],
        },
      },
    ],
  ],
} satisfies StreetStudy
