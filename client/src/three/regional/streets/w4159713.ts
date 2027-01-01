import type { StreetStudy } from '../streetStudies'

// The outline on the north side of Widnall Close is a terrace. The
// survey shows a short eastern pair set back behind the other four,
// then one low garage at the western end. The small doors and hoods
// vary from plot to plot. The divisions away from the ends are estimates.
// https://www.geograph.org.uk/photo/5005672 (12 March 2016, rear)
// https://www.rightmove.co.uk/house-prices/details/34aea4c1-bc8d-4d6a-8f7f-31757a37cbd9
export default {
  walks: [
    [0, 1, 'asphalt:#81796d'],
    [1, 1, 'asphalt:#7c756a'],
    [1, -1, 'asphalt:#82776a'],
  ],
  homes: [
    {
      type: 'estateRow',
      edge: [7, 1],
      fill: true,
      // Measure to the leading edge of the hoods. The last two homes
      // stand another 1.954 m back from the run beside the corner.
      stretch: [-4.457, 3.023, 3.382],
      setBack: 0.889,
      depth: 5.902,
      at: [8.067, 16.191, 24.891, 33.425, 41.624],
      levels: [17.814, 19.296],
      roof: 'gable',
      overhang: 0.315,
      wall: 'gault:#bd9a6c:#a56f44:0.35',
      cover: 'pantile:#756047',
      crest: '#735540',
      pipe: '#38312a',
      gutter: '#3a3028',
      trim: '#efeadd',
      stack: 'middle',
      stackLong: 0.568,
      stackHigh: 0.744,
      stackWall: 'brick:#865a39',
      pots: 1,
      potColour: '#655134',
      porch: 'hood',
      porchSize: [2.767, 0.889],
      porchPaint: '#d9d8cc',
      hood: '#574d43',
      doorStyle: 'panel',
      sideLight: false,
      paint: '#e2e4dc',
      door: 3.881,
      frame: '#f0f1e9',
      sill: '#e3e1d2',
      glazing: 'top',
      heads: [2.128, 4.593],
      tall: [1.226, 1.182],
      lower: [
        [0.127, 0.861, 0],
        [0.252, 0.593, 1, 2.028, 0.678],
        [0.815, 1.856, 3],
      ],
      upperWindows: [
        [0.343, 1.236, 2],
        [0.804, 1.841, 3],
      ],
      garden: 'none',
      drive: 'none',
      homes: [
        [
          'w179424802',
          'RLRLLL',
          {
            each: {
              0: {
                paint: '#ebeae1',
                doorStyle: 'tall',
                door: 3.736,
                lower: [[0.176, 1.172, 2]],
                upperWindows: [
                  [0.191, 1.532, 3],
                  [0.733, 1.286, 2],
                ],
                add: [
                  {
                    at: [-4.121, -0.948, 0.716, 5.614],
                    wing: { eaves: 2.731, roof: 'flat', garage: true, wall: 'brick:#9b7654', paint: '#e6eceb' },
                  },
                ],
              },
              1: { paint: '#47565d', porchPaint: '#e9e7da', wall: 'gault:#c49a6c:#a36c4b:0.32' },
              2: { paint: '#613b2a', storePaint: '#bbb49f', porchSize: [2.237, 0.926] },
              3: {
                paint: '#e0e4e5',
                doorStyle: 'tall',
                wall: 'brick:#b08457',
                upperWindows: [
                  [0.284, 1.267, 2],
                  [0.788, 1.672, 3],
                ],
              },
              4: {
                setBack: 2.843,
                depth: 6.119,
                levels: [17.727, 19.221],
                paint: '#292d30',
                doorStyle: 'tall',
                storePaint: '#f5f0de',
                pipe: '#d7d6cc',
                gutter: '#d8d4c5',
                wall: 'brick:#bc8756',
                porchSize: [3.152, 0.837],
                walls: {
                  rear: {
                    lower: [
                      [0.243, 1.361, 2],
                      [0.761, 1.527, 2],
                    ],
                    upper: [
                      [0.237, 0.65, 1, 4.6, 0.845],
                      [0.369, 0.723, 1, 4.6, 0.854],
                      [0.762, 1.44, 2],
                    ],
                  },
                },
              },
              5: {
                setBack: 2.843,
                depth: 6.119,
                levels: [17.727, 19.221],
                paint: '#4b4d4d',
                doorStyle: 'half',
                gutter: '#684e36',
                porch: 'lean',
                porchSize: [2.067, 1.048],
                hood: 'plain:#80543e',
                lower: [
                  [0.151, 0.851, 0],
                  [0.77, 1.369, 2],
                ],
                upperWindows: [
                  [0.328, 1.269, 2],
                  [0.779, 1.533, 2],
                ],
                walls: {
                  right: {},
                  rear: {
                    lower: [
                      [0.249, 1.428, 2],
                      [0.74, 1.243, 2],
                    ],
                    upper: [
                      [0.251, 1.384, 2],
                      [0.64, 1.373, 2],
                    ],
                  },
                },
              },
            },
          },
        ],
      ],
    },

    // The east end wall has a low casement beside the path. The opposite
    // house has a wider tiled hood over its front addition and a flight of
    // steps through a low wall. Compare the undated sale photographs.
    // https://www.rightmove.co.uk/house-prices/details/93d16228-6148-46cb-a1f9-34b494859651
    // https://www.rightmove.co.uk/house-prices/details/c54fd38c-d88a-4b7b-931b-3b6d4a68b169
    {
      type: 'lowSemi',
      fill: true,
      depth: 6.1,
      ridgeAt: 3.012,
      setBack: 2.416,
      levels: [18.286, 19.902],
      wall: 'gault:#bb966e:#986443:0.31',
      cover: 'pantile:#594f44',
      crest: '#655748',
      roof: 'gable',
      overhang: 0.287,
      trim: '#e7e5d9',
      gutter: '#413935',
      pipe: '#edeee6',
      pipes: 'corner',
      frame: '#eeede5',
      glazing: 'top',
      heads: [2.201, 4.724],
      tall: [1.183, 1.106],
      sill: '#e7e2d5',
      stackLong: 0.609,
      stackHigh: 0.956,
      pots: 1,
      potColour: '#9b6142',
      stackWall: 'brick:#a16e4e',
      paint: '#f1ede6',
      porch: 'none',
      doorStyle: 'none',
      sideLight: false,
      garden: 'none',
      drive: 'none',
      homes: [
        [
          'w201629920',
          'L',
          {
            edge: 5,
            stretch: [1.167, -1.046],
            stack: 'left',
            stackIn: 4.271,
            lower: [[0.833, 1.133, 2]],
            upperWindows: [
              [0.251, 1.455, 3],
              [0.777, 1.169, 2],
            ],
            walls: { left: { lower: [[0.557, 1.18, 2, 2.108, 1.213]] }, right: {} },
            add: [
              {
                at: [3.159, 5.842, -1.194, 0],
                wing: {
                  eaves: 2.604,
                  roof: 'flat',
                  cover: 'felt:#535b59',
                  trim: '#dddacb',
                  walls: {
                    front: { door: 0.703, lower: [[0.221, 0.376, 1, 2.01, 0.754]] },
                    left: {},
                    right: {},
                  },
                },
              },
              { at: [2.184, 5.282, 6.1, 9.621], wing: { eaves: 4.917, ridge: 5.884, roof: 'gable' } },
              { at: [5.282, 9.065, 6.1, 8.617], wing: { eaves: 2.63, ridge: 3.06, roof: 'lean' } },
            ],
          },
        ],
        [
          'w179424805',
          'L',
          {
            edge: 1,
            stretch: [1.045, -0.155],
            stack: 'right',
            stackIn: 3.826,
            wall: 'gault:#b99567:#99724e:0.34',
            upperWindows: [
              [0.287, 1.287, 2],
              [0.828, 1.269, 2],
            ],
            lower: [[0.817, 1.815, 3]],
            walls: { left: {}, right: {} },
            add: [
              {
                at: [1.052, 5.989, -1.204, 0],
                wing: {
                  eaves: 2.52,
                  ridge: 3.131,
                  roof: 'lean',
                  cover: 'concrete:#59473f',
                  trim: '#ede6da',
                  walls: {
                    front: { door: 0.572, lower: [[0.207, 0.423, 1, 2.032, 0.833]] },
                    left: {},
                    right: {},
                  },
                },
              },
              { at: [2.011, 8.884, 6.1, 9.263], wing: { eaves: 5.037, ridge: 6.04, roof: 'cross' } },
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
