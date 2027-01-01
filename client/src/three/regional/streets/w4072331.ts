import type { StreetStudy } from '../streetStudies'

// Courtney Way, D12 B261/B245. David Purchase, 14 March 2012:
// https://www.geograph.org.uk/photo/2855610. The road points away
// from the school, so the white semis and the verge birches are on its
// right. EA 1 m composite, TL4560, 2022 edition, still shows paired
// hipped roofs broken by a single-storey range, with upper crowns at
// about 10 and 46 m from the southern junction. Keep the two roof
// starts either side of the step in w168021475. Colours behind the
// trees, garden divisions, doors and the positions of cars are estimates.
const red = 'brick:#905443'
const chalk = 'render:#e5dfd0'
const tile = 'plain:#844c38'

export default {
  footway: 1.72,
  tarmac: true,
  verges: [
    [0, 1, 73.8, 78.35, 8.5],
    [0, 1, 110.8, 114.5, 11.9],
  ],
  posts: [
    [0, 1, 62.3, 'pole', 0.27, 7.45],
    [0, 1, 91.3, 'lamp', 0.23, 5.1],
  ],
  parking: [
    [0, 33.1, -2.69, 3],
    [0, 39.3, -2.72, 4],
    [0, 52.4, -2.66, 1],
    [0, 67.3, -2.7, 2],
    [0, 75.1, -2.72, 5],
    [0, 81.6, -2.7, 0],
    [0, 90.3, -2.71, 3],
    [0, 107.57, -2.68, 5],
    [0, 29.8, 2.71, 3],
    [0, 48.7, 2.65, 1],
    [0, 76.4, 2.7, 5],
    [0, 88.7, 2.7, 6],
    [0, 95.1, 2.7, 0],
    [0, 109.4, 2.68, 4],
  ],
  homes: [
    {
      type: 'tallBaySemi',
      wall: red,
      upper: chalk,
      split: 2.83,
      cover: tile,
      gutter: '#54473e',
      eaves: 5.38,
      ridge: 8.77,
      depth: 9.04,
      stack: 'far',
      stackWall: red,
      bay: { shape: 'square', wide: 3.03, out: 0.67, lights: 4, top: 'roof', apron: chalk },
      upperWindows: [[0.19, 1.1, 2]],
      garden: 'hedge',
      drive: 'side',
      screen: true,
      homes: [
        ['w189216291', 'L', { edge: 0, paint: '#4a6653', paving: 'gravel' }],
        ['w168021464', 'R', { edge: 0, paint: '#754c38', paving: 'block' }],
      ],
    },
    {
      type: 'wingPair',
      eaves: 5.36,
      ridge: 8.43,
      cover: 'plain:#8f5341',
      wall: red,
      upper: 'dash:#dfd6bf',
      split: 2.88,
      front: [5.32, 6.31, 'hip'],
      garden: 'privet',
      drive: 'side',
      glazing: 'top',
      upperWindows: [[0.23, 1.12, 2]],
      homes: [
        ['w168021456', 'L', { edge: [0, 2], paint: '#4d6269' }],
        ['w189216295', 'R', { edge: [0, 2], paint: '#5f4431' }],
      ],
    },
    {
      type: 'tiledSemi',
      homes: [
        [
          'w165622086',
          'LR',
          {
            edge: [0, 4],
            eaves: 5.18,
            ridge: 7.62,
            cover: 'concrete:#674b41',
            depth: 8.34,
            wall: 'brick:#8c5441',
            upper: 'render:#e1ddcf',
            split: 2.74,
            garden: 'hedge',
            drive: 'side',
            rear: 2.62,
            porch: 'hood',
            each: {
              0: { paint: '#e2e4df' },
              // The mapped projection occupies the full width of the right bay.
              1: {
                paint: '#354950',
                paving: 'concrete',
                bay: false,
                front: { eaves: 2.64, ridge: 3.23, roof: 'hip', walls: { front: { lower: [[0.5, 1.95, 3]] } } },
                upperWindows: [
                  [0.18, 0.95, 1],
                  [0.78, 1.93, 3],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'bungalow',
      homes: [
        [
          'w168021475',
          'C',
          {
            edge: [6, 8],
            eaves: 2.69,
            ridge: 4.94,
            cover: 'concrete:#644a3e',
            wall: 'brick:#935f48',
            main: [0, 15.58],
            depth: 8.29,
            side: 2.55,
            porch: 'hood',
            // The eastern wing stands a metre in front of the door.
            door: 5.61,
            paint: '#574d3e',
            lower: [
              [0.09, 1.78, 3],
              [0.235, 1.7, 3],
            ],
            front: {
              eaves: 2.56,
              ridge: 2.97,
              roof: 'lean',
              walls: {
                front: {
                  lower: [
                    [0.3, 2.19, 4],
                    [0.77, 1.73, 3],
                  ],
                },
              },
            },
            garden: 'hedge',
            drive: 'front',
            paving: 'concrete',
            leaves: '#546034',
          },
        ],
      ],
    },
  ],
  // The brown range behind the timber screen on the opposite corner.
  // The two-storey rhythm under the long roof is estimated.
  blocks: [
    [
      'w165623544',
      'councilFlats',
      {
        front: 2,
        floors: 2,
        eaves: 5.28,
        ridge: 7.79,
        roof: 'hip',
        ridges: 'along',
        wall: 'brick:#89523b',
        cover: 'plain:#765145',
        gutter: '#332e28',
        trim: '#eee6db',
        walls: { 2: ['WwWwWwWw', 'WdWdWdWd'], 0: ['wWwWwWwW', 'wwwwwwww'] },
        usual: ['s'],
        fences: [
          ['fence', [0.34, -2.31], [4.09, -2.31], 1.73, '#936c4d'],
          ['fence', [5.55, -2.31], [10.02, -2.31], 1.73, '#9e7957'],
          ['fence', [11.56, -2.31], [16.09, -2.31], 1.75, '#956d53'],
          ['fence', [17.62, -2.31], [22.08, -2.31], 1.75, '#986e53'],
        ],
      },
    ],
  ],
} satisfies StreetStudy
