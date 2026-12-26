import type { StreetStudy } from '../streetStudies'

// Brooklands Avenue. City Council conservation appraisal (June 2013),
// pp. 23–25 and 42–43, describes the seven houses on the south, Nos 16/18
// west of the junction, and the much altered villas along the north side.
// https://www.greatercambridgeplanning.org/media/1614/brooklands-avenue-conservation-area-appraisal-2013.pdf
// Regional OSM at b4224293 and Environment Agency 1 m composite ranges.
// Ranges can include dormers and trees. Ridge directions, rear heights,
// colours, paths and the divisions of larger houses are approximations.
// The existing cycleways w87285857 and w1113730544 stay continuous.
export default {
  homes: [
    {
      // Looking south. The high return at the eaves includes the attic.
      type: 'gaultTallBay',
      edge: 2,
      depth: 9.7,
      eaves: 8.1,
      ridge: 12.7,
      wall: 'gault:#b8a67e',
      cover: 'slate:#555a61',
      lintel: 'brick:#995541',
      band: 'brick:#a06047',
      bandAt: [3.99, 7.64],
      dentil: 'brick:#9d614a',
      heads: [3.35, 7.15],
      tall: [2.18, 2.18],
      split: 4.05,
      bay: { at: 0.68, wide: 2.94, out: 0.77, lights: 1, apron: 'gault:#c1ab83', moulded: true },
      door: 0.19,
      porch: 'round',
      doorStyle: 'fan',
      stackHigh: 1.63,
      stackRows: 2,
      pots: 6,
      dormers: [{ at: 0.68, wide: 1.72, lights: 2, high: 1.37, roof: 'gable', wall: 'gault:#b5a27d' }],
      flatBacks: true,
      garden: 'paved',
      drive: 'full',
      footway: 5.8,
      screen: false,
      bins: false,
      homes: [
        [
          'w171041245',
          'LRLRLRL',
          {
            paint: '#454c4d',
            each: {
              1: { wall: 'gault:#c2b18d' },
              2: { paint: '#394954' },
              3: { paint: '#783d32', doorHead: 'brick:#994734', jambs: 'brick:#914633', keystone: true },
              4: { wall: 'gault:#aa9876' },
              5: { paint: '#504141' },
              6: { paint: '#314b42', garden: 'rail', drive: 'none' },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    // B1, at the east end of the older row. End window on the avenue,
    // series of cross ridges facing the new garden. The office heights are
    // estimates based on the completed redevelopment.
    // https://www.archdaily.com/1036524/brooklands-workplace-campus-allies-and-morrison (2025)
    [
      'w1436922597',
      'cityFlats',
      {
        front: 5,
        floors: 2,
        eaves: 8.15,
        ridge: 11,
        roof: 'zigzag',
        bars: [{ at: [-0.32, 44.49, -0.4, 11.3] }],
        gables: 6,
        ridges: 'along',
        cover: 'zinc:#716b60',
        parapet: 0,
        overhang: 0.12,
        wall: 'gault:#c8b18e',
        trim: '#685748',
        frame: '#584b40',
        piers: 0.13,
        head: 3.5,
        walls: { 4: ['FFF', 'XDX'], 5: ['...FFFFFFFFFF', '...FFFFFDFFFF'] },
        usual: ['F'],
        sizes: { F: [2.72, 2.98, 3] },
        bands: [[3.96, 0.25, 'gault:#b19a7a']],
        pitch: 3.35,
        // Front walk to the south cycleway and the garden leg to the
        // B2 forecourt in w4040830. Estimated paving, no route change.
        mitrePaths: true,
        paths: [
          [
            [0, 5.44],
            [-16.35, 5.44],
          ],
          [
            [28.82, 0],
            [28.82, -18.35],
            [47.662, -18.444],
          ],
        ],
      },
    ],
    // Corner house, east of its more elaborate neighbour.
    [
      'w171042096',
      'gardenCourt',
      {
        front: 2,
        eaves: 11.65,
        ridge: 14.6,
        floors: 3,
        roof: 'hip',
        wall: 'gault:#b7a37a',
        frame: '#ece7db',
        glazing: 'bars',
        canopy: 'hood',
        street: ['wwww', 'wwDw'],
        usual: ['w'],
        sizes: { w: [1.3, 2.06, 2] },
        bands: [
          [3.82, 0.18, 'gault:#d3c3a7'],
          [7.62, 0.15, 'gault:#ccbb9b'],
        ],
        stacks: [
          [2, 5.26, 4],
          [10.8, 5.26, 4],
        ],
      },
    ],
    // Wymondham House. The return on the east is lower than the main
    // range. Two-storey stone bays below the upper sashes.
    [
      'w171042093',
      'gardenCourt',
      {
        front: 6,
        floors: 3,
        eaves: 9.1,
        ridge: 12.7,
        roof: 'hip',
        cover: 'plain:#745344',
        bars: [{ at: [-0.2, 10.7, -0.1, 14.95] }, { at: [-6.84, 3.7, 5.85, 14.95], eaves: 6.4, ridge: 9.55 }],
        wall: 'gault:#b8ab94',
        frame: '#e5ddcb',
        lintel: 'render:#d3c8b2',
        sill: '#d8cdb8',
        trim: '#c7bca5',
        glazing: 'bars',
        canopy: 'gable',
        gablePosts: false,
        walls: { 6: ['www', 'CwC', 'CDC'], 4: ['ww'], 5: ['ns'], 3: ['www'] },
        widths: { 6: [1.2, 0.83, 1.2] },
        usual: ['w'],
        bay: [2.77, 0.78],
        gablets: [[6, 0.5, 2.65, 2.2]],
        dormers: [5.8, 1.08, 1.06],
        stacks: [
          [1.8, 6.5, 4],
          [8.6, 6.5, 3],
        ],
        bands: [
          [3.03, 0.15, 'render:#d0c4ac'],
          [6.05, 0.17, 'render:#cec1aa'],
        ],
      },
    ],
    // West to east along the north side, from the deep L to the
    // narrower frontage and the separate outbuilding to its rear.
    [
      'w171041250',
      'gardenCourt',
      {
        front: 0,
        floors: 2,
        eaves: 7.5,
        ridge: 9.5,
        wall: 'gault:#af9e80',
        canopy: 'hood',
        walls: { 0: ['wwwww', 'wCDww'] },
        usual: ['w'],
        glazing: 'bars',
        bay: [2.6, 0.75],
        pitch: 3.55,
        sizes: { w: [1.34, 1.8, 2] },
        stacks: [
          [3, 6, 3],
          [11, 6, 3],
        ],
      },
    ],
    [
      'w171041249',
      'gardenCourt',
      {
        front: 2,
        floors: 2,
        eaves: 7.2,
        ridge: 11.5,
        wall: 'gault:#ad9d82',
        walls: { 2: ['wwww', 'CwDw'] },
        usual: ['w'],
        pitch: 3.5,
        cover: 'slate:#575d63',
        dormers: [5.3, 1.28, 1.27],
        gablets: [[2, 0.14, 3.1, 2.7]],
        canopy: 'gable',
        sizes: { w: [1.25, 1.83, 2] },
        stacks: [
          [2.1, 8, 4],
          [9, 8, 4],
        ],
      },
    ],
    [
      'w171041248',
      'gardenCourt',
      {
        front: 0,
        floors: 3,
        eaves: 9,
        ridge: 11.6,
        wall: 'gault:#b9a77f',
        cover: 'slate:#5f6064',
        walls: { 0: ['wwwwwww', 'wCwDwCw'] },
        bay: [2.46, 0.67],
        usual: ['w'],
        canopy: 'hood',
        glazing: 'bars',
        stacks: [
          [3, 6, 3],
          [16, 6, 3],
        ],
        bands: [
          [2.87, 0.13, 'gault:#d3c2a1'],
          [5.87, 0.13, 'gault:#cab997'],
        ],
      },
    ],
    [
      'w171041246',
      'gardenCourt',
      {
        front: 4,
        floors: 2,
        eaves: 5.8,
        ridge: 8.3,
        wall: 'gault:#bba783',
        bars: [{ at: [-0.4, 14.4, -0.25, 7.55] }, { at: [-0.3, 10.75, 4, 35], eaves: 5.65, ridge: 8.15 }],
        walls: { 4: ['wwwww', 'WwDwW'] },
        usual: ['wws'],
        pitch: 3.34,
        canopy: 'slab',
        stacks: [
          [2.4, 3.6, 3],
          [7.5, 17.5, 2],
        ],
        frame: '#e0e1d8',
      },
    ],
    // No survey fit. A low side range with a stepped rear, facing the
    // private yard. Avoid drawing a path through the house to the avenue.
    [
      'w171042092',
      'councilFlats',
      {
        front: 0,
        eaves: 4.95,
        ridge: 6.95,
        floors: 2,
        roof: 'hip',
        wall: 'gault:#bba586',
        walls: { 0: ['wwww', 'wwdw'] },
        usual: ['sW'],
        pitch: 3.1,
        cover: 'slate:#606266',
        paths: [],
      },
    ],
  ],
} satisfies StreetStudy
