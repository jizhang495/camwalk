import type { StreetStudy } from '../streetStudies'

// High Street, south side at the foot of Union Lane. Pub documented in
// the matching site record. The service track separates the small shop
// from the pub. Keep the other premises unsigned. Wall returns, the shop
// joinery, side entrance and exact roof breaks are estimates from OSM
// and EA composite heights. The pub has a lower return behind the bar.
export default {
  blocks: [
    // Alder Court. The long inner elevation and the short return are in
    // Tylers' sale particulars. Two parallel ridges with a shallow valley
    // show in the EA 1 m composite. High Street openings are estimated.
    // https://media.onthemarket.com/properties/8088028/1300835543/document-0.pdf
    [
      'w62283318',
      'courtFlats',
      {
        front: 4,
        eaves: 7.96,
        ridge: 10.57,
        roof: 'gable',
        ridges: 'along',
        cover: 'slate:#686c72',
        overhang: 0.21,
        wall: 'gault:#cab489',
        lintel: 'brick:#806457',
        bands: [[2.59, 0.1, 'brick:#9c7359']],
        sill: '#9b9390',
        trim: '#e8e4de',
        gutter: '#464442',
        frame: '#efede7',
        glazing: 'plain',
        canopy: 'slab',
        arch: false,
        gablePosts: false,
        door: '#e7e5de',
        walls: {
          0: ['WnWn'],
          1: ['wWWw'],
          2: ['w..w'],
          3: ['ww'],
          4: ['nwWwnnWwnW', 'nwWwnnWwnW', 'nwDwnnWwnW'],
          5: ['.wnw.'],
          6: ['wWwWnnWWnwWnw', 'wWwWnnWWnwWnw', 'wWwWnnWDnwWnw'],
        },
        gablets: [
          [4, 0.25, 2.47, 0.84],
          [4, 0.65, 2.51, 0.86],
          [1, 0.38, 2.38, 0.78],
        ],
        sizes: { n: [0.73, 1.39, 1], w: [1.37, 1.42, 2], W: [1.93, 1.43, 3] },
        finishes: { p: 'render:#e4dfd0' },
        clad: { 4: ['......pp..', '......pp..', '..........'] },
        bars: [
          { at: [-9.12, 28.24, -0.08, 8.43] },
          { at: [-9.14, 28.24, 8.29, 17.33], ridge: 10.96 },
          { at: [-14.51, -0.52, -6.73, 4.96], roof: 'hip', ridge: 9.82 },
          { at: [-14.54, -7.63, 3.84, 15.32], ridges: 'across', roof: 'hip', ridge: 9.79 },
        ],
        paths: false,
      },
    ],
    [
      'w131306510',
      'councilFlats',
      {
        front: 9,
        floors: 2,
        eaves: 5.28,
        ridge: 7.6,
        ground: 2.92,
        wall: 'render:#e5ddbd',
        roof: 'gable',
        cover: 'slate:#61656a',
        overhang: 0.14,
        parapet: 0,
        trim: '#f3ebd8',
        gutter: '#353537',
        frame: '#f5f1e3',
        glazing: 'bars',
        door: '#262627',
        bars: [
          { at: [-0.05, 10.25, 0, 7.58], ridges: 'along' },
          { at: [10.18, 15.63, 0, 7.62], ridges: 'along', eaves: 4.72, ridge: 6.5 },
          { at: [-0.12, 15.65, 7.38, 13.11], ridges: 'along', eaves: 2.86, ridge: 4.59 },
          { at: [-6.36, 0.16, 1.69, 10.15], roof: 'hip', eaves: 2.94, ridge: 4.63 },
        ],
        stacks: [
          [0.67, 3.79, 3],
          [9.61, 3.79, 3],
        ],
        stackWall: 'brick:#a0674e',
        sizes: { w: [1.12, 1.29, 2], n: [0.66, 1.17, 1] },
        canopy: 'none',
        // The nameboard, sashes, entrance and lanterns on edge 9 are drawn
        // by the building model. Leave this surface clear for the joinery.
        walls: {
          0: ['wnwddWw'],
          1: ['.'],
          2: ['s'],
          3: ['.'],
          4: ['n'],
          5: ['w'],
          6: ['w'],
          7: ['wn'],
          8: ['.'],
          9: ['.'],
          10: ['wn', 'wd'],
          11: ['.nw.'],
        },
        paths: [
          [
            [5.12, 0],
            [5.12, -2.02],
          ],
        ],
      },
    ],
    [
      'w131311029',
      'councilFlats',
      {
        front: 2,
        floors: 2,
        eaves: 6.3,
        ridge: 8,
        ridges: 'along',
        ground: 3.28,
        wall: 'gault:#b7a080',
        base: 'painted:#e2ddcb',
        cover: 'slate:#606268',
        door: '#304542',
        frame: '#e7e3d5',
        trim: '#e0dac8',
        gutter: '#373b3b',
        canopy: 'none',
        bands: [[2.77, 0.39, 'board:#395250']],
        walls: { 2: ['wnw', 'XdX'], 1: ['w.n', 'w.s'], 0: ['ww', 'wd'], 3: ['.sn'] },
        widths: { 2: [2.36, 1.33, 2.36] },
        stacks: [[0.41, 4.1, 3]],
        stackWall: 'gault:#b59d75',
      },
    ],
    // Rose Cottage, 6 Chapel Street, west side just north of the
    // former chapel. The May 2022 appraisal §4.4.21 specifies gault,
    // slate, a double front and a modern porch. Resolve the single
    // 6.3 m EA reading as eaves. Estimate the pitch and the lower
    // roof of the return. Leave the premises without a sign.
    // https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=19
    // https://democracy.cambridge.gov.uk/documents/g4339/Public%20reports%20pack%2006th-Dec-2023%2010.00%20Planning.pdf?T=10#page=58
    [
      'w131312099',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 6.3,
        ridge: 8.24,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#bbac8c',
        cover: 'slate:#60666c',
        frame: '#efece5',
        trim: '#d4d1c2',
        gutter: '#494745',
        door: '#3e5b5c',
        glazing: 'plain',
        lintel: 'gault:#ac9b78',
        sill: '#dbd6c8',
        canopy: 'slab',
        walls: { 3: ['wnw', 'wDw'], 4: ['wsn', 'wws'], 5: ['wn'], 0: ['.'], 1: ['s'], 2: ['wn'] },
        sizes: { w: [1.62, 1.74, 1], n: [1.12, 1.62, 1] },
        bars: [{ at: [-0.08, 10.48, 0, 6.05] }, { at: [2.89, 10.47, 5.64, 9.73], eaves: 5.62, ridge: 6.92 }],
        stacks: [
          [0.49, 3.03, 3],
          [9.84, 3.03, 3],
        ],
        stackWall: 'gault:#aa9775',
        fences: [
          ['rail', [0, -3.24], [4.1, -3.24], 0.91],
          ['rail', [6.18, -3.24], [10.27, -3.24], 0.91],
        ],
      },
    ],
  ],
} satisfies StreetStudy
