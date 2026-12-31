import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Stanley Avenue on the return from no. 24. The projecting bays
// and pale finish behind the red corner show at the left of the May
// 2026 cover. The last two houses are on w909787845.
const row = {
  edge: 0,
  wall: 'brick:#a95d42',
  upper: 'render:#e5ded1',
  split: 5.277,
  trim: '#f4eee3',
  cover: 'plain:#645344',
  crest: '#735f4c',
  gutter: '#393530',
  pipe: '#393530',
  paint: '#eeeade',
  sill: '#cdbc94',
  frame: '#f1efe7',
  floors: 3,
  eaves: 8.115,
  ridge: 10.934,
  overhang: 0.108,
  glazing: 'plain',
  lower: [[0.651, 1.572, 2, 2.123, 1.434]],
  upperWindows: [
    [0.205, 0.672, 1, 4.51, 0.728],
    [0.662, 1.418, 2, 5.026, 1.433],
  ],
  door: 1.124,
  doorStyle: 'plank',
  porch: 'hood',
  hood: '#756c51',
  porchPaint: '#b2a088',
  porchSize: [1.78, 0.887],
  garden: 'open',
  paving: 'concrete',
  screen: false,
  stack: 'none',
} satisfies HomeChange

export default {
  tarmac: true,
  // A light hatchback is parked on this side in the Cheffins view,
  // away from the footway on the opposite kerb and clear of w869928284.
  parking: [[1, 31.976, -1.844, 4, true]],
  homes: [
    {
      type: 'flushRow',
      ...row,
      homes: [
        [
          'w869928339',
          'R',
          {
            paint: '#e8e0d0',
            lower: [[0.694, 0.754, 1, 2.064, 1.256]],
            upperWindows: [
              [0.226, 0.654, 1],
              [0.552, 0.682, 1, 4.936, 0.603],
              [0.797, 0.526, 1, 4.94, 0.614],
            ],
          },
        ],
        [
          'w869928338',
          'L',
          {
            patches: [[0.662, 2.232, 0.29, 8.177, 'render:#e5decf']],
            stack: 'left',
            pots: 1,
            stackHigh: 0.501,
          },
        ],
        [
          'w869928337',
          'R',
          { wall: 'brick:#ac6649', paint: '#615b52', patches: [[0.67, 1.91, 0.37, 7.933, 'render:#eae2d3']] },
        ],
      ],
    },
    // No. 35 at the eastern return. Keep its long street elevation
    // separate from the roofs bending away towards Chieftain Way.
    {
      type: 'flushRow',
      ...row,
      eaves: 7.283,
      ridge: 9.487,
      wall: 'gault:#ceb78d',
      upper: 'render:#e1d9c7',
      split: 5.109,
      depth: 4.25,
      rear: 5.376,
      door: 1.731,
      garden: 'hedge',
      leaves: '#708040',
      patches: [[0.372, 2.142, 0.172, 7.25, 'render:#efe9dd']],
      lower: [
        [0.384, 1.144, 2],
        [0.648, 1.235, 2],
        [0.84, 1.376, 2],
      ],
      upperWindows: [
        [0.15, 0.742, 1, 4.619, 1.194],
        [0.384, 1.227, 2, 4.619, 1.194],
        [0.648, 1.187, 2, 4.619, 1.194],
        [0.84, 1.321, 2, 4.619, 1.194],
      ],
      walls: {
        left: { lower: [[0.59, 1.536, 2]], upper: [] },
        right: { lower: [[0.664, 1.04, 2]], upper: [[0.65, 0.998, 2]] },
      },
      homes: [['w869928301', 'L']],
    },
  ],
  // The small timber-sided outbuilding at the lower end of the
  // balcony range. Only the lane-facing gable is clear in the photo.
  blocks: [
    [
      'w206272727',
      'store',
      {
        front: 0,
        roof: 'gable',
        ridges: 'across',
        eaves: 2.411,
        ridge: 3.831,
        wall: 'plank:#836448',
        cover: 'plain:#6e5640',
        trim: '#e0d6c2',
        gutter: '#39342d',
        door: '#e9deca',
        walls: { 0: ['.L.'], 1: ['.'], 2: ['.'], 3: ['.'] },
      },
    ],
  ],
} satisfies StreetStudy
