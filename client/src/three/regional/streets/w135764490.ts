import type { StreetStudy } from '../streetStudies'

// The narrow end faces Thrift’s Walk. The long front belongs to High
// Street. The 2022 Chesterton and Ferry Lane appraisal, §4.4.52,
// identifies four early twentieth-century houses with ground-floor bays.
// EA TL4555 shows a continuous low ridge parallel to the longer wall.
// The letting photograph of the end house shows paired, square bays
// under short slate hoods. The end porch projects beyond its neighbour.
export default {
  homes: [
    {
      type: 'stoneBayRow',
      road: 'w1131185572',
      edge: 2,
      eaves: 5.73,
      ridge: 7.49,
      wall: 'gault:#a79879',
      cover: 'slate:#48484c',
      band: 'brick:#9b5140',
      bandAt: [3.05, 5.14, 5.54],
      bandHigh: [0.14, 0.086, 0.14],
      bandOn: 'front',
      dentil: 'render:#e1d2ba',
      keystone: false,
      lintel: 'gault:#9f8b6a',
      panes: [1, 1],
      porch: 'none',
      doorStyle: 'panel',
      door: 0.754,
      upperWindows: [[0.63, 0.936, 1]],
      bay: { shape: 'square', wide: 1.88, out: 0.547, lights: 2, top: 'hood' },
      stack: 'door',
      pots: 6,
      stackRows: 2,
      garden: 'wall',
      dividerHigh: 0.46,
      drive: 'none',
      paving: 'flags',
      homes: [
        [
          'w135762745',
          'RLRL',
          {
            each: {
              0: { paint: '#394843' },
              1: { paint: '#e4e2da', glazing: 'plain', doorStyle: 'tall', porch: 'hood' },
              2: { paint: '#b07c40', porch: 'gable', porchSize: [1.3, 0.68], trim: '#493a2d' },
              3: {
                paint: '#9dc19e',
                frame: '#e5e3d8',
                porch: 'glazed',
                porchBase: 'render:#dfddd9',
                door: 0.976,
                lintel: 'render:#ebe7d9',
                stack: 'right',
                pots: 2,
                stackRows: 1,
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
