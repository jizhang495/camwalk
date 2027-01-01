import type { StreetStudy } from '../streetStudies'
import { slab, twoLights } from '../stanesfieldRoad'
import { chalk, red } from '../whitehillRoad'

// Gerard Close. Opposite sides of the bend in the letting gallery
// advertising September 2026 and the earlier November 2011 advert.
// The tiled pairs on the return are estimates from these views.
// The back of the pavement stays open past the parked cars.
// https://street.co.uk/platform/properties/bdc28b79-218c-400c-8e16-509c9fcd289b
// https://www.rightmove.co.uk/house-prices/details/7a61a02c-55b5-4cff-9fc8-82d8407f61bb
export default {
  surface: 'asphalt:#868685',
  tarmac: true,
  posts: [
    [0, -1, 32.48, 'lamp'],
    [1, 1, 13.64, 'pole'],
  ],
  // The cars in the view of 7 stand along one side only. Keep a
  // lane and the turn at the end free. Occupancy is illustrative.
  parking: [
    [1, 8.7, 1.92, 4, true],
    [1, 3.28, 1.89, 1],
    [0, 35.02, 1.93, 4],
    [0, 28.82, 1.91, 7, true],
    [0, 22.69, 1.92, 2],
  ],
  homes: [
    {
      ...slab,
      edge: 2,
      depth: 8.54,
      eaves: 5.04,
      ridge: 7.42,
      homes: [
        ['w168707208', 'L', { garden: 'picket', paint: '#36534c' }],
        ['w430080173', 'R', { garden: 'open', paint: chalk }],
      ],
    },
    // The shallow hood and the first of the two lower lights are behind
    // a vine. The landing and path link back to the pavement at the bend.
    {
      ...twoLights,
      edge: 2,
      depth: 8.45,
      eaves: 5.01,
      ridge: 7.47,
      cover: 'concrete:#5b473b',
      plot: 3.74,
      homes: [
        [
          'w168707219',
          'L',
          {
            door: 1.54,
            paint: '#5a3725',
            porchSize: [1.74, 0.64],
            porchFoot: 'posts',
            hood: '#c9c3b7',
            porchPaint: chalk,
            lower: [
              [0.552, 1.01, 1, 2.16, 1.13],
              [0.843, 1.02, 1, 2.16, 1.13],
            ],
            upperWindows: [
              [0.552, 1.04, 1],
              [0.843, 1.01, 1],
            ],
            garden: 'picket',
            pickets: '#844e35',
          },
        ],
        [
          'w430080364',
          'R',
          {
            door: 1.53,
            paint: chalk,
            hood: '#775446',
            lower: [[0.811, 2.31, 3]],
            upperWindows: [[0.811, 2.28, 3]],
            garden: 'open',
          },
        ],
      ],
    },
    {
      ...slab,
      edge: 0,
      depth: 8.61,
      eaves: 5.05,
      ridge: 7.44,
      plot: 5.04,
      homes: [
        ['w168707217', 'L', { garden: 'hedge', paint: '#3e4b52' }],
        ['w430080455', 'R', { garden: 'picket', paint: '#dfd9ca' }],
      ],
    },
    // No 8. Application 17/0347/FUL describes a proposed 3.2 m addition.
    // The December 2019 EA returns show a full-height side bay, lower
    // rear pitch and a second short ridge behind the new gable. The
    // newer letting photograph of 7 shows the change in tiles and joints.
    // https://democracy.cambridge.gov.uk/documents/s38761/170347FUL%20-%20report.pdf#page=2
    {
      ...slab,
      edge: 0,
      depth: 8.32,
      eaves: 5.05,
      ridge: 7.46,
      wall: 'brick:#ab694f:#85523d:0.34',
      cover: 'pantile:#91603f',
      gutter: '#342e2a',
      trim: '#5e4739',
      heads: [2.19, 4.8],
      tall: [1.34, 1.06],
      glazing: 'top',
      lower: [[0.715, 1.97, 3]],
      upperWindows: [
        [0.21, 0.96, 2],
        [0.568, 0.96, 2],
        [0.834, 0.91, 2],
      ],
      door: 1.31,
      porchSize: [1.73, 0.7],
      porchPaint: '#674732',
      homes: [
        [
          'w168707210',
          'L',
          {
            paint: '#ab7741',
            add: [
              {
                at: [-3.71, -0.96, 1.74, 4.72],
                wing: {
                  roof: 'flat',
                  eaves: 2.48,
                  trim: '#685644',
                  walls: { front: { lower: [[0.417, 1.04, 1, 2.23, 1.22]] }, right: { door: 0.48 } },
                },
              },
              {
                at: [-0.96, 0.01, 0.96, 4.73],
                wing: { roof: 'lean', eaves: 2.37, ridge: 2.71, open: 2.16, trim: chalk },
              },
            ],
          },
        ],
        [
          'w430080534',
          'R',
          {
            porchFoot: 'posts',
            porchSize: [2.22, 0.83],
            porchPaint: chalk,
            hood: chalk,
            paint: '#86694f',
            add: [
              {
                at: [6.44, 9.64, 0, 8.32],
                wing: {
                  roof: 'cross',
                  eaves: 5.03,
                  ridge: 7.45,
                  wall: 'brick:#a16c53',
                  cover: 'pantile:#a2583b',
                  paint: chalk,
                  walls: { front: { door: 0.373, upper: [[0.415, 1.13, 2, 4.67, 1.12]] }, right: {} },
                },
              },
              {
                at: [6.44, 9.64, 8.32, 12.38],
                wing: {
                  roof: 'gable',
                  eaves: 5.03,
                  ridge: 6.56,
                  wall: red,
                  walls: { right: {} },
                },
              },
              { at: [0.12, 6.44, 8.32, 12.47], wing: { roof: 'lean', eaves: 2.53, ridge: 3.32 } },
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
