import type { HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Clara Rackham Street, 1 to 93, the houses of Timber Works.
//
// Built between 2020 and 2022, after the height survey of 11 December 2019, so nothing
// here is measured but the outlines. Heights are scaled from a door of 2.1 m, within
// about 0.3 m. The map draws the houses a metre narrower and two metres shorter than the
// plans in the developer's brochure of October 2020, and `stretch` makes up for it.
//
// Fronts of 11 to 17 and 49 to 53 follow photographs with offers of 2025, the side of 1
// Geograph 7122638 of 19 March 2022 with the rear of 3 and the brick wall between them, the row, forecourts and brown brick Geograph 7281682
// and 7281694 of 13 September 2022, the rear walls a photograph behind 51. The other
// buff houses repeat that front, as they do in photographs across the park. Their bricks
// change from pair to pair, but which pair has which is only known for those named above.
// 19, 21, 23, 53 and the four pairs from 55 to 69 follow drawings in the brochure or their
// type. Garden fences and their depth are estimates.
type Side = 'L' | 'R'
type Patch = NonNullable<HomeOptions['patches']>[number]
type Window = NonNullable<HomeOptions['lower']>[number]
type Row = HomeOptions & { type: 'ownGable' | 'flushRow' }

const light = { wall: 'gault:#bcae96', deep: 'gault:#857862' } as const,
  brown = { wall: 'gault:#b19a80', deep: 'gault:#7b6b5b' } as const,
  grey = { wall: 'gault:#8c7d72', deep: 'gault:#5f534a' } as const,
  pink = { wall: 'gault:#ae8b7a', deep: 'gault:#7d6153' } as const,
  red = { wall: 'brick:#8f6e61', deep: 'brick:#644d45' } as const,
  dark = '#2f3439',
  boards = '#a08b6c'
type Brick = typeof light | typeof brown | typeof grey | typeof pink | typeof red

/** Every second course stands out from the wall beside a door, from 0.1 to 1.4 m off the corner. */
const courses = (wide: number, { wall, deep }: Brick): Patch[] =>
  Array.from({ length: 14 }, (_, i): Patch[] => {
    const low = 0.16 + i * 0.15
    return [
      [0.74 / wide, 1.36, low, low + 0.075, wall],
      [0.74 / wide, 1.36, low - 0.026, low, deep],
    ]
  }).flat()

/** Boards from the rear wall to the end of the garden, on the right of a home and across its end. */
const yard = (wide: number, from: number, to: number, left = 0): NonNullable<HomeOptions['fences']> => [
  ['fence', [wide, from], [wide, to], 1.8, boards],
  ['fence', [left, to], [wide, to], 1.8, boards],
]

const common = {
  cover: 'slate:#5d666d',
  crest: '#59626a',
  frame: dark,
  trim: '#3a3f44',
  gutter: '#2d3135',
  sill: '#41464a',
  hood: '#343e47',
  paint: '#2b3640',
  doorStyle: 'plank',
  sideLight: false,
  heads: [2.15, 5.1],
  garden: 'open',
  // The place claraRackhamEast lays the blocks between the houses and the pavement.
  drive: 'none',
  paving: 'block',
  screen: true,
  bins: false,
  footway: 5.1,
} satisfies HomeOptions

/** Glass from the ground to the head of a door, on its outer side. Both in metres from the door end. */
const slit = (door: number, wide: number): Window => [(door - 0.82) / wide, 0.5, 1, 2.1, 1.95]

/**
 * The buff front between two pairs of eyes: door and canopy at the outer end, a window to
 * the floor over it, a kitchen window beside the party wall and one light in the gable.
 */
const oak = (side: Side, wide: number, brick: Brick, change: HomeOptions = {}): HomeOptions => {
  // Seen from the garden the narrow window is at the outer end.
  const rear = (at: number) => (side === 'R' ? at : 1 - at)
  return {
    wall: brick.wall,
    // The tall light beside the door is a window of its own.
    door: 2.5,
    porchSize: [3.3, 0.7],
    porchAt: 1.33 / wide,
    lower: [slit(2.5, wide), [1 - 1.38 / wide, 0.98, 1, 2.15, 1.3]],
    upperWindows: [
      [2.12 / wide, 1.65, 2, 5.1, 2.2],
      [1 - 1.38 / wide, 0.98, 1, 5.1, 1.4],
    ],
    patches: courses(wide, brick),
    walls: {
      left: {},
      right: {},
      rear: {
        lower: [[rear(0.53), 2.75, 3, 2.2, 2.1]],
        upper: [
          [rear(0.29), 1, 1, 5.1, 1.35],
          [rear(0.71), 1.65, 2, 5.1, 1.35],
        ],
        gable: [[rear(0.53), 1, 1, 7.9, 1.35]],
      },
    },
    ...change,
  }
}
const gabled = {
  ...common,
  type: 'ownGable',
  eaves: 7,
  ridge: 9.8,
  gableWindows: [[0.5, 1, 1, 7.9, 1.35]],
} satisfies Row
/** The red houses at the corners have a third full floor below the gable. */
const tall = {
  ...gabled,
  eaves: 8.3,
  ridge: 10.9,
  gableWindows: [[0.5, 1, 1, 8.1, 1.35]],
} satisfies Row

// Two floors under one long slate roof. The same houses stand in Leah Manning Close.
const alder = {
  ...common,
  type: 'flushRow',
  eaves: 5.4,
  ridge: 8.2,
  porch: 'canopy',
  wall: 'gault:#b7a283',
  cover: 'slate:#6b7680',
  crest: '#646e78',
  porchSize: [2.95, 0.65],
  porchAt: 0.25,
  door: 2.15,
  heads: [2.25, 4.95],
  tall: [1.25, 1.3],
  lower: [[0.76, 1, 1]],
  upperWindows: [[0.58, 1.65, 2, 4.95, 1.4]],
  walls: {
    left: {},
    right: {},
    rear: {
      lower: [[0.5, 2.4, 3, 2.2, 2.1]],
      upper: [
        [0.25, 1, 1],
        [0.73, 1, 1],
      ],
    },
  },
} satisfies Row
/** White-painted bricks beside the door, every second course standing out. */
const white: Patch[] = Array.from({ length: 14 }, (_, i): Patch[] => {
  const low = 0.13 + i * 0.15
  return [
    [0.14, 1.25, low, low + 0.075, 'painted:#e6e3da'],
    [0.14, 1.25, low + 0.075, low + 0.15, 'painted:#c9c6bd'],
  ]
}).flat()

// Red, three full floors, the ridge along the street and a glazed corner over the lane.
const walnut = {
  ...common,
  type: 'flushRow',
  eaves: 8.35,
  ridge: 10.6,
  porch: 'canopy',
  wall: red.wall,
  loft: ['light'],
  roofLights: [0.68],
} satisfies Row

/** Fences of a pair with gaps on both sides. The house on the right closes the next gap. */
const pair = (
  [a, b]: [string, string],
  [w, v]: [number, number],
  brick: Brick,
  to: number,
  gap: number,
  [left, right]: [HomeOptions, HomeOptions],
  start = -gap
): [string, Side, HomeOptions][] => {
  const from = (o: HomeOptions) => 6.42 + (o.stretch?.[3] ?? 0)
  return [
    [a, 'L', oak('L', w, brick, { ...left, fences: yard(w, from(left), to, start) })],
    [b, 'R', oak('R', v, brick, { ...right, fences: yard(v + gap, from(right), to) })],
  ]
}
const outer = [{ stretch: [1, 0, 0, 1.9] }, { stretch: [0, 1, 0, 1.9] }] satisfies [HomeOptions, HomeOptions]

export default {
  // Its narrowest part, beside 1 and 3. The rows below name the wider one before their fronts.
  footway: 0.95,
  tarmac: true,
  // On the block paving, between the two front doors of a pair.
  parking: [
    [0, 21.5, 6.1, 3],
    [0, 10.9, 5.75, 6],
    [1, 11.1, 6.9, 1],
    [1, 24.9, 7.5, 0],
    [1, 38.2, 7.3, 4],
    [1, 64.3, 7.5, 2],
    [3, 35.3, 7.5, 5],
    [3, 47.8, 7.6, 1],
  ],
  homes: [
    // 1, on its own at Cromwell Road, with the glazed corner towards this street.
    {
      ...gabled,
      edge: 0,
      homes: [
        [
          'w1006296349',
          'R',
          oak('R', 5.79, red, {
            stretch: [1, 0, 0, 1.9],
            road: 'w1014648364',
            door: 2.4,
            drive: 'full',
            paving: 'tarmac',
            porchSize: [2.95, 0.7],
            porchAt: 1.5 / 5.79,
            lower: [slit(2.4, 5.79), [0.8, 1, 1, 2.15, 1.3]],
            upperWindows: [
              [0.75, 1.65, 2, 5.1, 2.2],
              [1.02 / 5.79, 1.8, 1, 5, 1.9],
            ],
            walls: {
              left: {},
              right: { upper: [[0.72 / 8.3, 1.2, 1, 5, 1.9]] },
              rear: oak('R', 5.79, red).walls!.rear,
            },
            // The place claraRackhamEast has the brick wall beside the pavement.
            fences: [
              ['fence', [0, 26.8], [5.85, 26.8], 1.8, boards],
              ['fence', [0, 8.32], [0, 26.8], 1.8, boards],
            ],
          }),
        ],
      ],
    },
    // 3 to 17.
    {
      ...gabled,
      edge: 2,
      homes: [
        ...pair(
          ['w1005422090', 'w1005422091'],
          [4.79, 5.79],
          pink,
          18,
          0,
          [
            // As wide as mapped, or its side would stand in the road.
            {
              stretch: [0, 0, 0, 1.9],
              door: 2.35,
              lower: [slit(2.35, 4.79), [1 - 1.05 / 4.79, 0.9, 1, 2.15, 1.3]],
              upperWindows: [
                [1.85 / 4.79, 1.55, 2, 5.1, 2.2],
                [1 - 1.05 / 4.79, 0.9, 1, 5.1, 1.4],
              ],
            },
            outer[1],
          ],
          0.6
        ),
        ...pair(['w860620849', 'w860620850'], [5.66, 5.79], light, 18, 0.6, outer),
        ...pair(['w860620847', 'w860620848'], [5.79, 5.7], grey, 18, 0.7, outer),
        ...pair(['w860620845', 'w860620846'], [5.79, 5.35], brown, 18, 0.4, [
          outer[0],
          { stretch: [0, 0.6, 0, 1.9] },
        ]),
      ],
    },
    // 19, along the street at the corner of the lane.
    {
      ...walnut,
      edge: 2,
      homes: [
        [
          'w1096694311',
          'R',
          {
            stretch: [0, 0, 0, 1],
            door: 3.35,
            porchSize: [4, 0.7],
            porchAt: 2.05 / 11.79,
            lower: [slit(3.35, 11.79), [0.8, 1.6, 2, 2.15, 1.45], [0.5, 1.6, 2, 2.15, 1.45]],
            upperWindows: [
              [0.8, 1.6, 2, 5.1, 2.2],
              [1.02 / 11.79, 1.8, 1, 5, 1.9],
            ],
            gableWindows: [
              [0.65, 1, 1, 7.9, 1.35],
              [0.15, 1, 1, 7.9, 1.35],
            ],
            patches: courses(11.79, red),
            walls: {
              left: {},
              right: { upper: [[0.72 / 5.9, 1.2, 1, 5, 1.9]], gable: [[0.5, 1, 1, 7.9, 1.35]] },
              rear: {
                lower: [
                  [0.25, 2.75, 3, 2.2, 2.1],
                  [0.7, 1.6, 2],
                ],
                upper: [
                  [0.2, 1.6, 2, 5.1, 1.35],
                  [0.5, 1, 1, 5.1, 1.35],
                  [0.8, 1.6, 2, 5.1, 1.35],
                ],
                gable: [
                  [0.2, 1, 1, 7.9, 1.35],
                  [0.8, 1, 1, 7.9, 1.35],
                ],
              },
            },
            gardenWall: red.wall,
            fences: [
              ['wall', [11.65, 5.95], [11.65, 14], 1.8, '#7d5143'],
              ['fence', [-0.4, 14], [11.55, 14], 1.8, boards],
            ],
          },
        ],
      ],
    },
    // 21 and 23. The first has its door in the side towards the lane.
    {
      ...tall,
      edge: 2,
      homes: [
        [
          'w860620843',
          'L',
          oak('L', 5.52, red, {
            stretch: [0.8, 0, 0, 1.9],
            doorStyle: 'none',
            porch: 'none',
            door: -0.9,
            patches: [],
            lower: [[0.7, 1, 1, 2.15, 1.3]],
            upperWindows: [
              [1.02 / 5.52, 1.8, 1, 5, 1.9],
              [0.74, 0.98, 1, 5.1, 1.4],
            ],
            walls: {
              left: { door: 0.65, upper: [[1 - 0.72 / 8.3, 1.2, 1, 5, 1.9]] },
              right: {},
              rear: oak('L', 5.52, red).walls!.rear,
            },
            gardenWall: red.wall,
            fences: [
              ['wall', [0.35, 8.35], [2.95, 16.2], 1.8, '#7d5143'],
              ['fence', [5.52, 8.3], [5.52, 16.2], 1.8, boards],
              ['fence', [3.05, 16.2], [5.52, 16.2], 1.8, boards],
            ],
          }),
        ],
        ['w860620844', 'R', oak('R', 5.83, red, { stretch: [0, 1, 0, 1.9], fences: yard(6.7, 8.3, 16.2) })],
      ],
    },
    // 25 to 51.
    {
      ...gabled,
      edge: 2,
      homes: [
        ...pair(['w860620841', 'w860620842'], [5.83, 5.72], light, 16.2, 0.9, outer),
        ...pair(['w860620839', 'w860620840'], [5.7, 5.8], grey, 16.2, 0.7, outer),
        ...pair(['w860620837', 'w860620838'], [5.7, 5.8], brown, 16.2, 0.8, outer),
        ...pair(['w860620835', 'w860620836'], [5.7, 5.8], light, 16.2, 0.8, outer),
        ...pair(['w860620833', 'w860620834'], [5.8, 5.7], grey, 16.2, 0.7, outer),
        ...pair(['w860620831', 'w860620832'], [5.75, 5.74], brown, 17, 0.7, outer),
        ...pair(['w860620829', 'w860620830'], [5.83, 5.71], light, 18, 0.8, outer),
      ],
    },
    // 53, at the corner of the paved junction.
    {
      ...walnut,
      edge: 2,
      road: 'w860620813',
      homes: [
        [
          'w860620828',
          'R',
          {
            stretch: [0, 0, 0, 0.4],
            door: 2.5,
            porchSize: [3.3, 0.7],
            porchAt: 1.62 / 8.91,
            lower: [slit(2.5, 8.91), [0.77, 1.6, 2, 2.15, 1.45]],
            upperWindows: [
              [0.77, 1.6, 2, 5.1, 2.2],
              [1.02 / 8.91, 1.8, 1, 5, 1.9],
            ],
            gableWindows: [
              [0.73, 0.95, 1, 7.9, 1.35],
              [0.2, 0.95, 1, 7.9, 1.35],
            ],
            patches: courses(8.91, red).map(([at, ...rest]): Patch => [at + 0.02, ...rest]),
            walls: {
              left: {},
              right: {
                upper: [
                  [0.72 / 6, 1.2, 1, 5, 1.9],
                  [0.7, 1, 1, 5.1, 1.35],
                ],
                gable: [
                  [0.28, 1, 1, 7.9, 1.35],
                  [0.72, 1, 1, 7.9, 1.35],
                ],
              },
              rear: {
                lower: [
                  [0.3, 2.75, 3, 2.2, 2.1],
                  [0.75, 1.6, 2],
                ],
                upper: [
                  [0.25, 1, 1, 5.1, 1.35],
                  [0.75, 1.6, 2, 5.1, 1.35],
                ],
                gable: [
                  [0.25, 1, 1, 7.9, 1.35],
                  [0.75, 1, 1, 7.9, 1.35],
                ],
              },
            },
            gardenWall: red.wall,
            fences: [
              ['wall', [8.45, 6.05], [8.25, 16], 1.8, '#7d5143'],
              ['fence', [-0.4, 16], [8.15, 16], 1.8, boards],
              ['fence', [-0.4, 6.05], [-0.4, 16], 1.8, boards],
            ],
          },
        ],
      ],
    },
    // 55 and 57, council homes right at the paved junction.
    {
      ...alder,
      edge: 3,
      road: 'w1104934246',
      garden: 'none',
      drive: 'none',
      depth: 8.3,
      patches: white,
      homes: [
        ['w860620827', 'L'],
        ['w1005422094', 'R'],
      ],
    },
    // 59 to 69, behind deep paved fronts.
    {
      ...alder,
      edge: 1,
      road: 'w1104934246',
      footway: 5.1,
      depth: 9.1,
      patches: white,
      homes: [
        [
          'w860620823',
          'L',
          {
            stretch: [0.6, 0, 0, 1.4],
            plot: 6.5,
            fences: [...yard(5.11, 9.1, 17), ['fence', [0, 9.1], [0, 17], 1.8, boards]],
          },
        ],
        ['w1063578234', 'R', { stretch: [0, 0.4, 0, 1.4], plot: 6.5, fences: yard(6.6, 9.1, 17) }],
        ['w860620824', 'L', { stretch: [0.6, 0, 0, 1.3], fences: yard(5.33, 9.1, 17, -1) }],
        ['w1063578235', 'R', { stretch: [0, 0.6, 0, 1.3], fences: yard(6.5, 9.1, 17) }],
        ['w860620825', 'L', { stretch: [0.4, 0, 0, 0.9], fences: yard(5.52, 9.1, 17, -1) }],
        ['w1063578236', 'R', { stretch: [0, 0.6, 0, 1], fences: yard(6.1, 9.1, 17) }],
      ],
    },
    // 71, red, with 2 Leah Manning Close on its right.
    {
      ...tall,
      edge: 1,
      road: 'w1104934246',
      footway: 5.1,
      homes: [
        [
          'w1005422095',
          'L',
          oak('L', 5.43, red, { stretch: [0.6, 0], fences: yard(5.43, 7.95, 17, -0.6).slice(1) }),
        ],
      ],
    },
    // 73, red, with 1 Leah Manning Close on its left. Then 75 to 93 across from the park.
    {
      ...tall,
      edge: 1,
      road: 'w1188674320',
      footway: 5.1,
      homes: [['w1168196178', 'R', oak('R', 5.61, red, { stretch: [0, 0.8], fences: yard(7.5, 6.8, 16) })]],
    },
    {
      ...gabled,
      edge: 1,
      road: 'w1188674320',
      footway: 5.1,
      homes: [
        ...pair(['w1168196182', 'w860620814'], [5.71, 5.75], grey, 16.5, 0.6, [
          { stretch: [0.35, 0, 0, 1.5] },
          { stretch: [0, 0.65, 0, 1.5] },
        ]),
        ...pair(['w1168196183', 'w860620815'], [5.7, 5.79], light, 16.5, 0.9, [
          { stretch: [0.8, 0, 0, 1.1] },
          { stretch: [0, 0.65, 0, 1.1] },
        ]),
        ...pair(['w1168196179', 'w1168196177'], [5.7, 5.72], brown, 16.5, 0.6, [
          { stretch: [0.7, 0, 0, 0.9] },
          { stretch: [0, 0.7, 0, 0.9] },
        ]),
        ...pair(['w1168196180', 'w1168196181'], [5.73, 5.36], grey, 16.5, 0.5, [
          { stretch: [0.25, 0, 0, 0.2] },
          { stretch: [0, 0, 0, 0.2] },
        ]),
        ...pair(['w1168196185', 'w1168196184'], [5.75, 5.73], light, 16.5, 0.4, [
          { stretch: [0, 0, 0, 0] },
          { stretch: [0, 0.2, 0, 0] },
        ]),
      ],
    },
  ],
} satisfies StreetStudy
