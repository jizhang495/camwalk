import type { StreetStudy } from '../streetStudies'

// West of Grayling Close, High Street. The boundary between the mixed
// shop plot and the painted terrace is visible in the two sale photos.
export default {
  homes: [
    {
      type: 'lintelRow',
      edge: 0,
      depth: 7.27,
      ridgeAt: 3.18,
      eaves: 5.8,
      ridge: 7.97,
      overhang: 0.13,
      wall: 'painted:#e5ddce',
      cover: 'slate:#55575b',
      lower: [[0.644, 1.16, 1]],
      upperWindows: [
        [0.242, 1.09, 1],
        [0.692, 1.09, 1],
      ],
      heads: [2.39, 5.07],
      tall: [1.51, 1.61],
      glazing: 'top',
      outrigger: false,
      door: 0.84,
      paint: '#f3f0e4',
      doorStyle: 'panel',
      stack: 'none',
      gutter: '#292728',
      trim: '#e3dfd7',
      frame: '#eeede6',
      sill: '#e9e6e1',
      lintel: 'render:#f4f2e9',
      doorLintel: true,
      garden: 'paved',
      paving: 'tarmac',
      bins: false,
      homes: [
        [
          'w135745815',
          'RL',
          {
            at: [7.42],
            each: {
              0: {
                // The lower shop extension and doors predate the 2026 application.
                main: [2.68, 7.42],
                side: {
                  eaves: 3.19,
                  roof: 'flat',
                  wall: 'painted:#e4ded0',
                  walls: { front: { lower: [[0.54, 1.92, 3]] } },
                },
                wall: 'painted:#e9e3d6',
                upperWindows: [
                  [0.134, 0.94, 1],
                  [0.469, 1.1, 1],
                ],
                paint: '#56342d',
                doorStyle: 'half',
                doorLintel: false,
                shop: { paint: '#53594d', fascia: '#d6cdbb', stall: 0.61, door: 'middle' },
              },
              1: {
                wall: 'painted:#6e7f4f',
                plinth: 'painted:#3a3a35',
                stack: 'right',
                stackHigh: 1.29,
                pots: 5,
              },
            },
          },
        ],
      ],
    },
    // The clipped front hedges follow the stagger rather than the road.
    // The short projecting return carries the entrance, clear of the lane.
    {
      homes: [
        ['w135698985', 'R', { road: 'w1131185572', eaves: 5.32, ridge: 6.94 }],
        [
          'w135699003',
          'R',
          {
            eaves: 5.46,
            ridge: 7.18,
            // The projecting doorway at No. 110 narrows this hedge.
            fences: [['hedge', [0.14, -4.136], [2.482, -4.136], 1.728, '#60822d']],
          },
        ],
        ['w135698990', 'R', { eaves: 5.52, ridge: 7.3 }],
      ],
      type: 'infill',
      edge: [2, 4],
      roof: 'gable',
      wall: 'gault:#b7a385',
      cover: 'slate:#554d49',
      paint: '#e2e1dc',
      gutter: '#e4e0d5',
      trim: '#eae7df',
      frame: '#eeefe7',
      sill: '#dddacc',
      stack: 'none',
      outrigger: false,
      heads: [2.21, 4.99],
      tall: [1.428, 1.476],
      upperWindows: [
        [0.239, 1.02, 1],
        [0.713, 0.992, 1],
      ],
      lower: [[0.68, 1.935, 2]],
      front: { eaves: 2.49, roof: 'flat', walls: { front: { door: 0.5, lower: [] } } },
      doorStyle: 'none',
      glazing: 'top',
      garden: 'open',
      drive: 'none',
      paving: 'concrete',
      bins: false,
      fences: [['hedge', [0.08, -4.136], [3.003, -4.136], 1.728, '#60822d']],
    },
  ],
} satisfies StreetStudy
