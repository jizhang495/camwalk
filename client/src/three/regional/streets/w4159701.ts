import type { StreetStudy } from '../streetStudies'

// Coton Road at Lacies Farm. From the Bridle Way mouth the black shed
// and the rail stand behind a grass strip. The tarmac paths reappear
// among the village houses. Keep the separately mapped farm drive free.
// https://www.geograph.org.uk/photo/8306521 (28 April 2026)
// https://www.geograph.org.uk/photo/6441748 (13 April 2020)
export default {
  tarmac: true,
  // At the Bridle Way turn the EA last returns put the long slate roof
  // about four metres nearer Coton Road and one metre nearer the hedge.
  // Correct the walls and the collision outline together. The sales view
  // from the lawn shows the small brick gable and the pair of broad lights.
  // https://www.rightmove.co.uk/house-prices/details/124af98a-c55a-4f87-a7bd-c61f6734e2b9
  // https://www.geograph.org.uk/photo/5214534 (2016) and 6982577 (2021)
  // No. 47 sold in September 2023. The photo date is not given. The
  // division of the pair and the screened entrance side are estimates.
  homes: [
    {
      type: 'lowSemi',
      edge: 1,
      fill: true,
      stretch: [3.691, -4.171],
      // Leave the strip between the old outline and the measured front
      // open all the way to the two doorsteps.
      setBack: 1.96,
      depth: 5.742,
      at: [10.113],
      eaves: 4.614,
      ridge: 6.102,
      overhang: 0.226,
      wall: 'gault:#c5ae80:#b6a580:0.26',
      cover: 'slate:#696662',
      crest: '#666463',
      trim: '#524b43',
      gutter: '#302f2c',
      frame: '#efeee3',
      sill: '#dbd8be',
      glazing: 'bars',
      porch: 'none',
      heads: [2.125, 4.318],
      tall: [1.246, 1.018],
      garden: 'picket',
      footway: 6.459,
      crossing: 4.638,
      drive: 'none',
      homes: [
        [
          'w179316469',
          'RL',
          {
            each: {
              0: {
                stack: 'left',
                stackIn: 4.276,
                stackHigh: 1.041,
                stackLong: 0.658,
                stackWall: 'gault:#ad905f',
                pots: 1,
                door: 1.412,
                paint: '#e7e5d7',
                porch: 'lean',
                porchSize: [1.953, 1.142],
                porchFoot: 'far',
                porchBase: 'painted:#e7e4d9',
                porchPaint: '#e3e1d6',
                hood: 'slate:#565456',
                lower: [
                  [0.296, 1.252, 2, 1.986, 1.162],
                  [0.648, 1.242, 2, 2.063, 1.108],
                ],
                upperWindows: [
                  [0.296, 1.219, 2],
                  [0.643, 1.144, 2],
                ],
                leaves: '#4e6938',
                fences: [
                  ['hedge', [0.33, -4.241], [4.772, -4.173], 1.383],
                  ['hedge', [5.48, -4.141], [7.539, -4.104], 1.095],
                  ['hedge', [0.209, -3.838], [0.216, -0.783], 1.708],
                ],
                walls: {
                  left: {
                    lower: [
                      [0.309, 1.367, 3],
                      [0.717, 0.896, 2],
                    ],
                    upper: [
                      [0.315, 0.911, 2],
                      [0.717, 0.972, 2],
                    ],
                  },
                  rear: {
                    lower: [[0.848, 2.376, 4, 2.244, 2.101]],
                    upper: [
                      [0.385, 2.665, 4],
                      [0.849, 2.266, 4],
                    ],
                  },
                },
                add: [
                  {
                    at: [7.103, 10.006, 5.742, 9.013],
                    wing: {
                      roof: 'gable',
                      eaves: 2.314,
                      ridge: 3.315,
                      wall: 'gault:#bfa778:#aa9778:0.32',
                      cover: 'slate:#786f63',
                      trim: '#494235',
                      walls: {
                        rear: { lower: [[0.539, 0.749, 2, 2.121, 0.833]] },
                        right: { lower: [[0.504, 1.237, 3, 2.043, 0.911]] },
                      },
                    },
                  },
                ],
              },
              1: {
                sides: 'render:#e6e4d9',
                lower: [
                  [0.455, 1.029, 2],
                  [0.81, 0.979, 2],
                ],
                upperWindows: [
                  [0.35, 1.028, 2],
                  [0.739, 1.049, 2],
                ],
                stack: 'right',
                stackIn: 3.316,
                stackHigh: 0.807,
                stackWall: 'gault:#ac9467',
                pots: 2,
                leaves: '#526733',
                fences: [['hedge', [1.945, -4.031], [4.905, -3.992], 1.325]],
              },
            },
          },
        ],
      ],
    },
  ],
  walks: [
    [5, -1, 'grass:#949d58'],
    [6, -1, 'grass:#92a160'],
    [6, 1, 'grass:#93a260'],
    [7, -1, 'grass:#8d9b57'],
    [7, 1, 'grass:#98a361'],
  ],
} satisfies StreetStudy
