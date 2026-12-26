import type { StreetStudy } from '../streetStudies'

// South of the Derby Road junction, either side of the private court.
// Use the two building heights from the EA 1 m composite of 2022.
// Gables, window groupings, brick dressings and door locations
// are inferred from the offsets on the mapped walls. No tenant inferred.
const stock = 'gault:#c7ae80'
const red = 'brick:#a2644b'
const grey = 'concrete:#61564f'
export default {
  blocks: [
    // w1150286099 and w1150286098 mark the private drive through the
    // street block. Give the car opening the second bay of edge 21. The
    // tunnel projects square from the north facade, so offset it slightly
    // east within the mapped gap between the projecting garden wings.
    [
      'w172228385',
      'courtFlats',
      {
        front: 21,
        floors: 4,
        ground: 3.32,
        eaves: 10.7,
        ridge: 14.4,
        roof: 'hip',
        wall: stock,
        cover: grey,
        bands: [
          [3.18, 0.16, red],
          [8.07, 0.13, red],
        ],
        lintel: red,
        frame: '#eae7d9',
        door: '#36463e',
        sizes: { T: [3.72, 3.03, 0], w: [1.13, 1.34, 2], W: [2.15, 1.36, 3] },
        arch: true,
        canopy: 'hood',
        // Keep separate ridges over the outer wings, the long centre
        // and the garden projections instead of spanning the cut-outs.
        bars: [
          { at: [-11.04, 0.09, 2.67, 16.57] },
          { at: [-12.13, -4.8, 5.17, 15.22], ridge: 12.69 },
          { at: [-3.2, 2.1, 12.7, 19.31], ridge: 12.38 },
          { at: [-0.05, 19.46, 0, 17.23] },
          { at: [8.87, 18.09, 10.7, 22.22], ridge: 13.26 },
          { at: [19.32, 25.95, 1.68, 17.07], ridge: 12.68 },
          { at: [21.52, 29.11, -0.43, 15.33], ridge: 12.8 },
          { at: [25.88, 35.64, 1.68, 16.65], ridge: 13.17 },
          { at: [31.97, 37.14, 0.11, 14.06], ridge: 12.28 },
        ],
        gablets: [
          [19, 0.5, 4.03, 2.02],
          [25, 0.5, 4.42, 2.26],
          [7, 0.5, 4.1, 1.9],
        ],
        widths: { 21: [2.19, 4.1, 2.62, 2.62, 2.62, 2.62, 2.63] },
        walls: {
          1: ['wWw', 'wDw'],
          3: ['w'],
          5: ['wn'],
          6: ['n.'],
          7: ['wWw', 'wFw'],
          8: ['.n'],
          9: ['wWn', '...'],
          11: ['Ww', 'Dw'],
          13: ['wWw', 'wFw'],
          16: ['wnWw', 'wnww'],
          18: ['n'],
          19: ['wWwWw', 'wWwWw'],
          21: ['wWwnwWw', 'wTwnwWw'],
          23: ['g', 'D'],
          25: ['wWw'],
          27: ['n'],
          29: ['Ww'],
          30: ['wWnnW', 'wWnnw'],
        },
        usual: ['.'],
        paths: false,
      },
    ],
    // Set the garden block's recessed end walls between the longer
    // north and south faces. The central stair looks back into the court.
    [
      'w172228377',
      'courtFlats',
      {
        front: 7,
        floors: 3,
        eaves: 8.8,
        ridge: 11.4,
        roof: 'hip',
        wall: stock,
        cover: grey,
        bands: [
          [2.82, 0.16, red],
          [5.71, 0.14, red],
        ],
        door: '#455550',
        canopy: 'gable',
        gablets: [
          [7, 0.5, 4.29, 1.82],
          [1, 0.5, 4.45, 1.8],
        ],
        walls: { 1: ['WwWwW', 'WwFwW'], 4: ['wWw', 'wDw'], 7: ['wWngnWw', 'wWnDnWw'], 10: ['wWw'] },
        usual: ['.'],
        paths: false,
      },
    ],
  ],
  homes: [
    // Along the main road again. The long wings at the back have
    // separate lower roofs. The fourth door shares the end stack.
    {
      type: 'bandedRow',
      road: 'w44367572',
      edge: 5,
      depth: 9.22,
      eaves: 7.6,
      ridge: 10.9,
      floors: 3,
      heads: [2.26, 4.74],
      tall: [1.46, 1.25],
      wall: 'gault:#b2a077',
      band: red,
      bandAt: [2.62, 5.05],
      rear: [
        [4.76, [5.06, 5.98, 'gable']],
        [5.6, 2.62],
      ],
      garden: 'wall',
      homes: [
        [
          'w172228378',
          'RLRL',
          {
            at: [4.82, 9.69, 14.57],
            each: {
              0: { paint: '#314956', garden: 'rail' },
              1: { paint: '#79392d', loft: ['light'] },
              2: { paint: '#3b4a42', doorStyle: 'fan' },
              3: { paint: '#684738', garden: 'beds' },
            },
          },
        ],
      ],
    },
    {
      type: 'stoneBayVilla',
      road: 'w44367572',
      edge: 4,
      eaves: 6.18,
      ridge: 8.81,
      depth: 10.58,
      wall: 'gault:#baa57c',
      bay: { wide: 2.94, lights: 2 },
      band: red,
      bandAt: [3.08],
      garden: 'beds',
      rear: [5.12, 5.99, 'gable'],
      paint: '#304348',
      homes: [['w172228390', 'L']],
    },
  ],
} satisfies StreetStudy
