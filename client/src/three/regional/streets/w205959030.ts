import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The red brick and light bands are visible at no. 4 in the 2025
// auction cover. No. 3 appears at the left edge of the picture.
// Keep the turns of the survey outlines beside nos. 1 and 2.
const common = {
  eaves: 5.413,
  ridge: 8.947,
  edge: 0,
  wall: 'brick:#ae6649',
  cover: 'plain:#6b5143',
  crest: '#67503f',
  trim: '#eeeadd',
  frame: '#e7e8df',
  gutter: '#3e3930',
  pipe: '#393732',
  sill: '#cbb085',
  glazing: 'top',
  lower: [
    [0.151, 0.648, 1, 2.026, 0.382],
    [0.658, 1.374, 2, 2.16, 1.394],
  ],
  upperWindows: [
    [0.257, 1.318, 2, 4.893, 1.152],
    [0.662, 1.419, 2, 4.782, 1.367],
  ],
  door: 1.982,
  porch: 'hood',
  porchSize: [2.278, 1.007],
  hood: '#b1afa4',
  porchPaint: '#797973',
  paint: '#d6e2dc',
  doorStyle: 'plank',
  stack: 'none',
  garden: 'none',
  screen: false,
  bins: false,
  paving: 'block',
  overhang: 0.168,
  // The pale vertical panel continues the rhythm towards Stanley Avenue.
  patches: [[0.66, 2.741, 0.044, 5.389, 'board:#90a09d']],
} satisfies HomeChange

export default {
  homes: [
    {
      type: 'flushRow',
      ...common,
      homes: [
        [
          'w869928320',
          'L',
          {
            eaves: 5.218,
            ridge: 8.127,
            paint: '#819594',
            wall: 'brick:#a15c42',
            side: [4.879, 6.654, 'gable'],
          },
        ],
        ['w869928317', 'R', { edge: 2, ridge: 8.537, paint: '#eeebe1', side: [5.211, 6.773, 'gable'] }],
        [
          'w869928318',
          'L',
          {
            paint: '#dce3da',
            patches: [
              [0.658, 2.688, 0.034, 5.362, 'board:#99a2a1'],
              [0.909, 1.199, 0.029, 2.648, 'render:#e6dfd0'],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
