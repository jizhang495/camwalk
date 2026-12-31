import type { StreetStudy } from '../streetStudies'

// Midhurst Close. The two properties have separate map footprints
// under one measured ridge. Tylers' photograph of the fourth house
// shows the recessed garage doors meeting at the central downpipe.
export default {
  homes: [
    {
      type: 'estateRow',
      edge: 3,
      depth: 9.174,
      eaves: 5.351,
      ridge: 7.806,
      wall: 'gault:#c9ab76',
      cover: 'pantile:#746657',
      trim: '#343034',
      gutter: '#26232a',
      crest: '#6e5a4a',
      porch: 'none',
      doorStyle: 'none',
      glazing: 'plain',
      sill: '#ecebe4',
      heads: [2.244, 4.996],
      tall: [2.063, 1.293],
      lower: [
        [0.194, 1.148, 1],
        [0.771, 2.012, 0],
      ],
      upperWindows: [
        [0.22, 0.916, 1],
        [0.685, 0.909, 1],
      ],
      storePaint: '#e6e5de',
      drive: 'full',
      paving: 'concrete',
      garden: 'open',
      bins: false,
      homes: [
        [
          'w430102373',
          'L',
          {
            add: [
              {
                at: [1.908, 3.363, -1.129, 0],
                wing: {
                  eaves: 2.513,
                  ridge: 3.369,
                  roof: 'lean',
                  wall: 'board:#39363b',
                  paint: '#f0efec',
                  cover: 'pantile:#786954',
                  walls: {
                    front: { door: 0.419, lower: [], upper: [] },
                    left: { lower: [], upper: [] },
                    right: { lower: [], upper: [] },
                  },
                },
              },
            ],
            // The concrete apron ends at the inside face of the hedge.
            fences: [['hedge', [-0.045, -0.317], [-0.045, -2.945], 1.157, '#56743a']],
          },
        ],
        [
          'w135752235',
          'R',
          {
            add: [
              {
                at: [2.318, 3.777, -1.132, 0],
                wing: {
                  eaves: 2.513,
                  ridge: 3.369,
                  roof: 'lean',
                  wall: 'board:#333438',
                  paint: '#e8ede6',
                  cover: 'pantile:#776653',
                  walls: {
                    front: { door: 0.572, lower: [], upper: [] },
                    left: { lower: [], upper: [] },
                    right: { lower: [], upper: [] },
                  },
                },
              },
            ],
          },
        ],
      ],
    },
    {
      // The pair at the turning head have a broader, lower tiled roof
      // extending over both converted garages at the front.
      type: 'estateRow',
      edge: 0,
      eaves: 5.317,
      ridge: 7.425,
      depth: 7.638,
      wall: 'gault:#c9b189',
      cover: 'pantile:#716153',
      trim: '#42332b',
      gutter: '#373032',
      crest: '#6d5948',
      porch: 'none',
      doorStyle: 'none',
      sill: '#eae8df',
      heads: [2.208, 4.922],
      tall: [2.072, 1.256],
      lower: [[0.158, 0.866, 1]],
      upperWindows: [
        [0.356, 0.926, 1],
        [0.754, 0.964, 1],
      ],
      loft: ['solar'],
      drive: 'full',
      paving: 'concrete',
      garden: 'open',
      plot: 5.36,
      bins: false,
      homes: [
        [
          'w135752232',
          'LR',
          {
            each: {
              0: {
                add: [
                  {
                    at: [1.671, 5.903, -1.312, 0],
                    under: [1.671, 10.137],
                    wing: {
                      eaves: 2.563,
                      ridge: 3.362,
                      roof: 'lean',
                      wall: 'gault:#bca57c',
                      paint: '#8a392b',
                      cover: 'pantile:#83705a',
                      walls: {
                        front: { door: 0.183, lower: [[0.655, 2.28, 2, 2.235, 1.289]], upper: [] },
                        left: { lower: [], upper: [] },
                      },
                    },
                  },
                ],
              },
              1: {
                add: [
                  {
                    at: [0, 4.231, -1.312, 0],
                    under: [-4.232, 4.231],
                    wing: {
                      eaves: 2.563,
                      ridge: 3.362,
                      roof: 'lean',
                      wall: 'gault:#c6ae85',
                      paint: '#eef0eb',
                      cover: 'pantile:#83705a',
                      walls: {
                        front: { door: 0.817, lower: [[0.345, 2.274, 2, 2.235, 1.289]], upper: [] },
                        right: { lower: [], upper: [] },
                      },
                    },
                  },
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
