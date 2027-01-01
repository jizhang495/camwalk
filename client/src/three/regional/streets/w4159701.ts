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
    // Pale brick with gabled ends near Stulpfield Road, in contrast to the
    // rendered hips further east. The front of No. 29 is largely hidden.
    // https://www.geograph.org.uk/photo/5571211 (5 October 2017)
    {
      type: 'lowSemi',
      edge: 1,
      fill: true,
      setBack: 2.388,
      depth: 7.297,
      ridgeAt: 3.963,
      roof: 'gable',
      eaves: 5.113,
      ridge: 7.849,
      overhang: 0.188,
      wall: 'gault:#cfb997:#afa180:0.29',
      cover: 'slate:#544f4b',
      crest: '#635952',
      stackWall: 'brick:#795443',
      stackLong: 0.807,
      stackHigh: 0.799,
      potColour: '#6c4535',
      pots: 2,
      pipes: 'corner',
      trim: '#dfdbcc',
      gutter: '#3c3b36',
      pipe: '#393632',
      heads: [2.173, 4.878],
      tall: [1.27, 1.03],
      door: 1.123,
      porch: 'hood',
      porchSize: [2.072, 0.802],
      hood: '#574737',
      porchPaint: '#4e4437',
      paint: '#e9e8df',
      frame: '#efefe9',
      sill: '#ddd7c6',
      lower: [[0.742, 1.577, 2]],
      upperWindows: [
        [0.182, 1.415, 2],
        [0.741, 1.385, 2],
      ],
      garden: 'none',
      homes: [
        [
          'w179316460',
          'R',
          {
            // The deeper rear volume, glazed doors and first-floor lights
            // appear in the garden view. Positions on the road side inferred.
            // https://www.rightmove.co.uk/house-prices/details/069747e5-d786-4f3e-97a5-e014a8d2fa5b
            stretch: [5.174, -0.089],
            wall: 'gault:#c9a985:#bba177:0.34',
            cover: 'slate:#645e59',
            stack: 'right',
            paint: '#3e4c4f',
            lower: [
              [0.463, 1.813, 3],
              [0.849, 1.493, 2],
            ],
            upperWindows: [
              [0.163, 1.408, 2],
              [0.469, 1.462, 2],
              [0.849, 1.352, 2],
            ],
            add: [
              {
                at: [2.784, 10.364, 7.297, 10.575],
                wing: {
                  roof: 'gable',
                  eaves: 5.183,
                  ridge: 6.826,
                  walls: {
                    rear: {
                      lower: [[0.495, 5.032, 5, 2.336, 2.212]],
                      upper: [
                        [0.347, 1.349, 2, 4.989, 1.979],
                        [0.641, 1.386, 2, 4.989, 1.979],
                      ],
                    },
                  },
                },
              },
              {
                at: [0.034, 2.784, 7.297, 13.706],
                wing: { roof: 'flat', eaves: 3.383, glazed: true },
              },
            ],
          },
        ],
        [
          'w179316442',
          'L',
          {
            stretch: [0, -0.746, 0, 0.352],
            cover: 'slate:#5e5750',
            wall: 'gault:#d1b993:#b49d78:0.25',
            stack: 'right',
            stackLong: 0.484,
            stackIn: 2.164,
            stackHigh: 0.632,
            add: [
              {
                at: [6.943, 9.826, 1.672, 6.865],
                wing: { roof: 'flat', eaves: 2.572, wall: 'brick:#957159', garage: true, paint: '#6a503d' },
              },
            ],
          },
        ],
        [
          'w179316484',
          'R',
          {
            // The old central shaft and doors fall east of the mapped
            // party line. End the two roofs at the photographed join.
            stretch: [2.066, -2.487],
            levels: [17.178, 19.912],
            trim: '#675f59',
            walls: { right: {} },
            stackIn: 0.196,
            stack: 'right',
            stackHigh: 0.764,
            wall: 'gault:#c6b293:#b4a58a:0.3',
            door: 0.907,
            lower: [[0.753, 1.478, 2]],
            upperWindows: [
              [0.191, 1.386, 2],
              [0.757, 1.347, 2],
            ],
            paint: '#4e594f',
            add: [
              {
                at: [-2.184, 0, 2.216, 6.92],
                wing: { roof: 'lean', eaves: 2.407, ridge: 3.656, cover: 'slate:#69615d' },
              },
              {
                at: [1.808, 7.916, 7.297, 11.814],
                wing: { roof: 'lean', eaves: 2.647, ridge: 3.957 },
              },
            ],
          },
        ],
        [
          'w179316452',
          'L',
          {
            // S/2716/18/FL, approved 19 September 2018. The last returns
            // confirm an added two-storey side and back, absent in the sale
            // photograph. Keep the old outboard stack and pale brick.
            // https://www.rightmove.co.uk/house-prices/details/7989c6da-6d19-48f7-82f0-45bdf679715e
            stretch: [2.539, 1.354, 0, 0.284],
            levels: [17.178, 19.912],
            trim: '#675f59',
            walls: { left: {} },
            door: 0.946,
            porch: 'hood',
            porchSize: [1.766, 0.907],
            stack: 'right',
            stackLong: 0.47,
            stackIn: 5.082,
            stackHigh: 1.524,
            pots: 1,
            lower: [
              [0.548, 1.385, 2],
              [0.864, 1.182, 2],
            ],
            upperWindows: [
              [0.084, 1.293, 2],
              [0.548, 1.361, 2],
              [0.865, 1.146, 2],
            ],
            add: [
              { at: [7.376, 11.219, 7.297, 11.854], wing: [4.652, 6.613, 'gable'] },
              { at: [1.89, 7.376, 7.297, 10.701], wing: [2.427, 3.642, 'lean'] },
            ],
          },
        ],
      ],
    },
    // The white gable stands slightly forward of the eaves at No. 27.
    // Both porch roofs and the rear returns also read in the EA surface.
    // https://www.rightmove.co.uk/house-prices/details/28a19906-0211-42f3-be1d-ebc7d8aa9fdd
    {
      type: 'lowSemi',
      edge: 1,
      fill: true,
      setBack: 2.417,
      depth: 7.593,
      ridgeAt: 3.436,
      eaves: 4.864,
      ridge: 7.521,
      roof: 'hip',
      overhang: 0.241,
      wall: 'render:#e0d6bf',
      cover: 'agedClay:#675442',
      crest: '#66503b',
      trim: '#4c4237',
      gutter: '#3b342c',
      stack: 'none',
      glazing: 'bars',
      frame: '#eeeae1',
      sill: '#e5e1d9',
      tall: [1.262, 1.156],
      heads: [2.176, 4.623],
      garden: 'none',
      porch: 'none',
      homes: [
        [
          'w201415381',
          'L',
          {
            stretch: [2.248, -0.047],
            stack: 'right',
            stackWall: 'brick:#83523e',
            stackBand: 'brick:#693c2c',
            stackLong: 0.836,
            stackHigh: 0.838,
            pots: 2,
            potColour: '#673627',
            doorStyle: 'none',
            lower: [[0.649, 1.624, 4]],
            upperWindows: [
              [0.321, 1.154, 3],
              [0.638, 1.504, 3],
            ],
            add: [
              {
                at: [1.172, 6.341, -1.58, 0],
                wing: {
                  roof: 'hip',
                  eaves: 2.264,
                  ridge: 3.109,
                  paint: '#657260',
                  walls: { front: { door: 0.182, lower: [[0.642, 1.534, 3, 2.093, 1.131]] } },
                },
              },
              { at: [6.217, 10.446, 7.593, 9.528], wing: [4.847, 6.753, 'gable'] },
            ],
          },
        ],
        [
          'w179316402',
          'L',
          {
            stretch: [0, -4.898],
            wall: 'render:#ece5d6',
            cover: 'agedClay:#574a3a',
            doorStyle: 'none',
            lower: [[0.099, 1.181, 2]],
            upperWindows: [[0.101, 1.278, 2]],
            add: [
              {
                at: [1.857, 7.63, -0.753, 0],
                wing: {
                  roof: 'gable',
                  eaves: 4.843,
                  ridge: 7.022,
                  paint: '#544337',
                  walls: { front: { door: 0.853, lower: [], upper: [[0.454, 1.547, 3, 4.657, 1.182]] } },
                },
              },
              {
                at: [1.857, 5.539, -2.266, -0.753],
                under: [1.857, 7.63],
                wing: {
                  roof: 'lean',
                  eaves: 2.36,
                  ridge: 3.227,
                  trim: '#514b40',
                  cover: 'agedClay:#443b2e',
                  walls: { front: { lower: [[0.471, 1.673, 4, 2.069, 1.104]] } },
                },
              },
              {
                at: [5.539, 7.63, -2.266, -0.753],
                under: [1.857, 7.63],
                wing: {
                  roof: 'lean',
                  eaves: 2.36,
                  ridge: 3.227,
                  open: 2.23,
                  posts: true,
                  trim: '#514b40',
                  cover: 'agedClay:#443b2e',
                },
              },
              { at: [2.413, 6.454, 7.593, 9.271], wing: [4.638, 6.296, 'gable'] },
            ],
          },
        ],
      ],
    },
    // The old outlines sit in front of the photographed elevations. Move the
    // solid homes back with their walls, matching the ridge and chimneys.
    // https://www.geograph.org.uk/photo/6835262 (2 May 2021)
    {
      type: 'lowSemi',
      edge: 1,
      fill: true,
      setBack: 2.256,
      depth: 6.651,
      ridgeAt: 3.56,
      eaves: 4.822,
      ridge: 7.704,
      roof: 'hip',
      overhang: 0.236,
      wall: 'render:#c5aea3',
      cover: 'agedClay:#40362e',
      crest: '#635344',
      trim: '#433d35',
      gutter: '#302e29',
      stackWall: 'brick:#894d41',
      stackBand: 'brick:#663d37',
      stackLong: 0.738,
      stackHigh: 0.776,
      potColour: '#572e25',
      pots: 2,
      glazing: 'bars',
      frame: '#f2f2ea',
      sill: '#e5e4dc',
      tall: [1.273, 1.198],
      heads: [2.207, 4.594],
      garden: 'none',
      porch: 'none',
      homes: [
        [
          'w201415384',
          'R',
          {
            stretch: [1.325, -1.187, 0, 0.83],
            levels: [16.922, 19.804],
            roof: ['hip', 'gable'],
            walls: { right: {} },
            pipes: 'corner',
            wall: 'render:#ac998b',
            frame: '#d5d2c4',
            stack: 'both',
            stackIn: 0.359,
            door: 1.41,
            paint: '#544a41',
            lower: [[0.291, 1.427, 3]],
            upperWindows: [[0.295, 1.221, 3]],
            add: [
              {
                at: [0, 3.952, -1.18, 0],
                wing: {
                  roof: 'gable',
                  eaves: 4.81,
                  ridge: 7.126,
                  walls: {
                    front: {
                      lower: [[0.496, 1.876, 3]],
                      upper: [[0.509, 1.582, 3, 4.573, 1.235]],
                    },
                  },
                },
              },
              {
                at: [-3.245, 0, 0.648, 6.22],
                wing: { roof: 'flat', eaves: 2.534, open: 2.357, posts: true, trim: '#75746b' },
              },
            ],
          },
        ],
        [
          'w179316472',
          'L',
          {
            edge: 5,
            stretch: [1.204, -3.131],
            levels: [16.922, 19.804],
            roof: ['gable', 'hip'],
            walls: { left: {} },
            pipes: 'corner',
            stack: 'right',
            stackIn: 0.681,
            doorStyle: 'none',
            lower: [[0.084, 0.573, 2]],
            upperWindows: [
              [0.132, 1.397, 3],
              [0.691, 1.793, 4],
            ],
            add: [
              {
                at: [1.059, 5.326, -1.876, 0],
                wing: {
                  roof: 'hip',
                  eaves: 2.17,
                  ridge: 2.789,
                  cover: 'agedClay:#544327',
                  trim: '#e0d8c7',
                  paint: '#f1ede3',
                  walls: { front: { door: 0.405, lower: [[0.752, 0.686, 2, 2.003, 1.197]] } },
                },
              },
              {
                at: [4.267, 8.25, 6.65, 9.035],
                wing: { roof: 'gable', eaves: 4.69, ridge: 7.068 },
              },
            ],
          },
        ],
      ],
    },
    // The small eastern pair has a single hipped roof and one central
    // stack in the EA profile. Casements and finishes follow the road.
    {
      type: 'lowSemi',
      edge: 1,
      fill: true,
      setBack: 2.918,
      depth: 7.471,
      ridgeAt: 3.933,
      eaves: 5.429,
      ridge: 7.319,
      roof: 'hip',
      wall: 'gault:#cbb592:#bda17c:0.26',
      cover: 'concrete:#65594c',
      crest: '#725e4f',
      trim: '#e2ded3',
      gutter: '#433e37',
      stack: 'right',
      stackWall: 'brick:#825948',
      stackHigh: 0.72,
      stackLong: 0.901,
      pots: 2,
      porch: 'lean',
      porchSize: [1.749, 0.759],
      heads: [2.196, 5.012],
      glazing: 'top',
      door: 1.293,
      garden: 'hedge',
      drive: 'side',
      footway: 10.88,
      crossing: 4.72,
      paving: 'concrete',
      homes: [
        ['w179316439', 'L', { stretch: [2.081, 0.09], drive: 'front', paint: '#375257', leaves: '#536a39' }],
        [
          'w179316427',
          'R',
          {
            stretch: [0, -1.58],
            stack: 'none',
            porch: 'hood',
            wall: 'gault:#bfa981:#b7a57a:0.28',
            paint: '#e5e7dd',
            leaves: '#596836',
            lower: [[0.703, 1.477, 2]],
            upperWindows: [
              [0.259, 1.026, 2],
              [0.708, 1.46, 2],
            ],
          },
        ],
      ],
    },
    // Behind the Stulpfield Road hedge there is one long, steep roof
    // with a blank eastern gable. The survey shows a short projection
    // under the western end and a low return beside it. See Geograph
    // 5005671. The door positions behind the hedge are estimates.
    {
      type: 'lowSemi',
      fill: true,
      depth: 7.453,
      ridgeAt: 3.83,
      levels: [17.264, 20.006],
      roof: 'gable',
      overhang: 0.211,
      wall: 'gault:#b59f81:#b29370:0.28',
      cover: 'slate:#5e5851',
      crest: '#655d55',
      trim: '#e3e1d7',
      gutter: '#302e28',
      pipes: 'corner',
      frame: '#eceee4',
      sill: '#d9dbce',
      glazing: 'top',
      tall: [1.458, 1.231],
      heads: [2.186, 4.605],
      porch: 'lean',
      hood: 'slate:#675d56',
      porchSize: [1.658, 0.875],
      door: 1.947,
      stackWall: 'brick:#806042',
      stackHigh: 1.125,
      stackLong: 0.773,
      pots: 1,
      potColour: '#684534',
      garden: 'none',
      drive: 'none',
      homes: [
        [
          'w201593310',
          'L',
          {
            edge: [1, 3],
            setBack: 2.568,
            stretch: [-0.192, -0.508, 0, 0.986],
            stack: 'left',
            stackIn: 4.383,
            paint: '#435c51',
            lower: [[0.743, 1.573, 3]],
            upperWindows: [
              [0.284, 1.086, 2],
              [0.737, 1.428, 2],
            ],
            walls: { left: {}, right: {} },
            add: [
              {
                at: [5.963, 9.727, 7.453, 9.337],
                wing: { eaves: 2.612, roof: 'flat', walls: { rear: { lower: [[0.698, 1.269, 2]] } } },
              },
            ],
          },
        ],
        [
          'w179425599',
          'R',
          {
            edge: [3, 5],
            setBack: 4.274,
            stretch: [0.742, -5.476],
            stack: 'right',
            stackIn: 2.518,
            wall: 'gault:#b7a484:#bca372:0.31',
            paint: '#354e5c',
            doorStyle: 'none',
            porch: 'none',
            lower: [[0.751, 1.458, 3]],
            upperWindows: [[0.775, 1.314, 2]],
            walls: { left: {} },
            add: [
              {
                at: [4.35, 8.439, -0.967, 0],
                wing: {
                  eaves: 4.659,
                  ridge: 6.834,
                  roof: 'gable',
                  walls: {
                    front: { door: 0.371, lower: [[0.786, 0.978, 2]], upper: [[0.48, 1.288, 2, 4.236, 1.166]] },
                  },
                },
              },
              {
                at: [8.436, 11.876, 0.337, 8.627],
                wing: {
                  eaves: 2.615,
                  ridge: 3.962,
                  roof: 'gable',
                  garage: true,
                  cover: 'slate:#67615b',
                  paint: '#57473b',
                },
              },
            ],
          },
        ],
      ],
    },
  ],
  // Grass strip in front of the hard path, by the low timber stops.
  verges: [
    [11, 1, 33.665, 35.6],
    [12, 1, 0, 6.282],
    [12, 1, 24.948, 28.413],
    [12, 1, 30.846, 34.202],
  ],
  // The cables fan out over the verge at the Burnt Close end.
  // https://www.geograph.org.uk/photo/6835263 (2 May 2021)
  posts: [[12, 1, 30.94, 'pole', 5, 7.99]],
  walks: [
    [5, -1, 'grass:#949d58'],
    [6, -1, 'grass:#92a160'],
    [6, 1, 'grass:#93a260'],
    [7, -1, 'grass:#8d9b57'],
    [7, 1, 'grass:#98a361'],
  ],
} satisfies StreetStudy
