import type { HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Leah Manning Close, 3 to 33 and 4 to 28, all four mapped ways of that name.
//
// The southern part of Timber Works, built 2021 to 2023. The plan of plots in the
// developer's brochure of 2021 fits the map within about a metre, so the type of
// each house is certain: Alder and Juneberry for 3 to 22, Maple for 28 and Willow
// for 26. Fronts follow the drawings and computer images of that brochure and a
// photograph from the entrance to the close, offered with 2 Leah Manning Close.
// 15 to 33 and 24 are council homes without a published plan. One pair of them
// shows in the photograph.
//
// The height survey of 11 December 2019 is older than the houses. Eaves and ridges
// are read off the photograph by perspective, within about 0.4 m. Openings of the
// council homes, all rear walls and the garden boundaries are estimates.
const pale = 'gault:#dccba8',
  slab = '#45444a'

type Patch = NonNullable<HomeOptions['patches']>[number]
/** White horizontal boards beside a door, with the shadow in each joint. */
const boards = (at: number, wide: number) =>
  Array.from({ length: 12 }, (_, i): Patch[] => {
    const low = 0.12 + i * 0.186
    return [
      [at, wide, low, low + 0.168, 'board:#dfddd6'],
      [at, wide, low + 0.168, low + 0.186, 'board:#8d8b85'],
    ]
  }).flat()

// Store behind white boards, door, kitchen window, one wide window above.
const alder = {
  type: 'flushRow' as const,
  eaves: 5.4,
  ridge: 8.2,
  wall: 'gault:#b9a390',
  cover: 'slate:#6b7680',
  crest: '#646e78',
  frame: '#33363a',
  trim: '#3a3d40',
  gutter: '#2e3033',
  porch: 'canopy',
  hood: slab,
  porchPaint: slab,
  porchSize: [2.85, 0.6],
  porchAt: 0.25,
  door: 2.15,
  doorStyle: 'fan',
  paint: '#3c3a3f',
  lower: [[0.74, 0.95, 1]],
  upperWindows: [[0.62, 1.65, 2]],
  heads: [2.25, 4.95],
  tall: [1.25, 1.3],
  patches: boards(0.17, 1.38),
  garden: 'beds',
  drive: 'none',
  paving: 'block',
  screen: true,
  walls: {
    rear: {
      lower: [[0.5, 2.4, 3, 2.2, 2.1]],
      upper: [
        [0.25, 1, 1],
        [0.73, 1, 1],
      ],
    },
  },
} satisfies HomeOptions & { type: 'flushRow' }

// The same with the living room brought forward in a white rendered box.
const juneberry: HomeOptions = {
  // Paved up to the box.
  garden: 'open',
  drive: 'full',
  door: 2.1,
  patches: boards(0.16, 1.28),
  lower: [],
  upperWindows: [[0.74, 1.65, 2]],
  porchSize: [2.4, 0.6],
  porchAt: 0.21,
  add: [
    {
      at: [2.6, 5.75, -0.6, 0],
      wing: {
        eaves: 2.9,
        wall: 'render:#e9e7e0',
        walls: { front: { lower: [[0.5, 1.9, 2, 2.4, 1.7]] } },
      },
    },
  ],
}
// End wall on a corner: a narrow window above, a slit below.
const corner: HomeOptions = {
  walls: { ...alder.walls, right: { lower: [[0.25, 0.45, 1]], upper: [[0.72, 0.6, 1]] } },
}
const council = {
  ...alder,
  ridge: 7.8,
  door: 2.1,
  porchSize: [2.6, 0.6],
  porchAt: 0.275,
  lower: [[0.77, 0.8, 1]],
  upperWindows: [[0.655, 1.45, 2]],
  heads: [2.05, 4.75],
  tall: [1.3, 1.35],
  patches: [[0.18, 1.5, 0.12, 2.3, pale]],
} satisfies HomeOptions & { type: 'flushRow' }

// Boards round the back gardens, brick where they stand at the street.
const oakBoards = '#a08b6c',
  brickWall = 'gault:#b9a390',
  coping = '#a39378'
/** Fences behind a house from its rear wall to the end of its garden, open towards the next one. */
const yard = (wide: number, from: number, to: number): HomeOptions['fences'] => [
  ['fence', [wide, from], [wide, to], 1.8, oakBoards],
  ['fence', [0, to], [wide, to], 1.8, oakBoards],
]

export default {
  // In the grey bays before 14 and 12, and before 22 and 20, clear of the doors.
  parking: [
    [3, 17, 4.15, 2],
    [3, 41.9, 4.15, 5],
  ],
  homes: [
    // 22 to 4. The fronts stand behind the mapped line, over a planted strip.
    {
      ...alder,
      edge: 3,
      setBack: 0.9,
      depth: 9.9,
      footway: 5.7,
      gardenWall: brickWall,
      fences: yard(5.7, 9.9, 17),
      homes: [
        [
          'w1185836260',
          'L',
          {
            plot: 1.2,
            walls: { ...alder.walls, left: { upper: [[0.7, 0.6, 1]] } },
            fences: [...yard(5.7, 9.9, 17)!, ['fence', [0, 9.9], [0, 17], 1.8, oakBoards]],
          },
        ],
        ['w1185836261', 'R'],
        ['w1185836262', 'L'],
        ['w1185836263', 'R'],
        ['w1185836264', 'L'],
        ['w1185836265', 'R'],
        ['w1185836266', 'L'],
        ['w1185836267', 'R'],
        ['w1185836268', 'L'],
        // Its garden wall runs on along the close, pale as the house.
        [
          'w1185836269',
          'L',
          {
            ...juneberry,
            ...corner,
            fences: [
              ['wall', [5.7, 9.9], [5.7, 17.2], 1.8, coping],
              ['fence', [0, 17], [5.7, 17], 1.8, oakBoards],
            ],
          },
        ],
      ],
    },
    // 3 to 13. The map draws them narrower than the 5.75 m of the plans.
    {
      ...alder,
      edge: 2,
      road: 'w1063542680',
      footway: 5.9,
      gardenWall: brickWall,
      fences: yard(5.7, 8.8, 15.5),
      homes: [
        [
          'w1063553309',
          'L',
          {
            stretch: [0.5, 0],
            fences: [...yard(5.7, 8.8, 15.5)!, ['fence', [0, 8.8], [0, 15.5], 1.8, oakBoards]],
          },
        ],
        ['w860620822', 'R', { stretch: [0, 0.5] }],
        ['w860620821', 'L', { stretch: [1, 0] }],
        ['w1063553310', 'R', { stretch: [0, 0.5] }],
        ['w860620820', 'L', { stretch: [1.5, 0] }],
        [
          'w1063553311',
          'L',
          {
            stretch: [0, 1.7],
            ...juneberry,
            ...corner,
            fences: [
              ['wall', [5.5, 8.7], [5.2, 15.5], 1.8, coping],
              ['fence', [0, 15.5], [5.2, 15.5], 1.8, oakBoards],
            ],
          },
        ],
      ],
    },
    // 15 to 29, council homes.
    {
      ...council,
      edge: 1,
      road: 'w860620812',
      footway: 7,
      fences: yard(4.8, 8.3, 13),
      homes: [
        [
          'w1005422100',
          'L',
          {
            plot: 1,
            fences: [...yard(5, 8.2, 13)!, ['fence', [0, 8.2], [0, 13], 1.8, oakBoards]],
          },
        ],
        ['w860620819', 'R'],
        ['w1005422101', 'L'],
        ['w860620818', 'R'],
        ['w1005422098', 'L'],
        ['w860620817', 'R'],
        // The footpath to 31 and 33 passes close behind these two.
        ['w1005422099', 'L', { fences: yard(4.6, 8.8, 11.3) }],
        [
          'w860620816',
          'R',
          {
            walls: { ...alder.walls, right: { lower: [[0.3, 0.6, 1]], upper: [[0.7, 0.6, 1]] } },
            fences: yard(4.7, 8.8, 11.3),
          },
        ],
      ],
    },
    // 33 and 31, the council pair behind them on the footpath.
    {
      ...council,
      edge: 1,
      ridge: 7.7,
      road: 'w1185836259',
      porchAt: 0.205,
      patches: [[0.135, 1.5, 0.12, 2.3, pale]],
      plot: 0.5,
      gardenWall: brickWall,
      homes: [
        [
          'w1005422096',
          'L',
          {
            fences: [
              ['fence', [0, 7.9], [0, 11.4], 1.8, oakBoards],
              ['fence', [6.5, 7.9], [6.5, 11.4], 1.8, oakBoards],
              ['wall', [0, 11.4], [6.5, 11.4], 1.8, coping],
            ],
          },
        ],
        [
          'w1005422097',
          'R',
          {
            fences: [
              ['wall', [0, 11.4], [6.4, 11.4], 1.8, coping],
              ['wall', [6.4, 7.9], [6.4, 11.4], 1.8, coping],
            ],
          },
        ],
      ],
    },
    // 28, 26 and 24, a closed row in the plan and in the image of 26 and 28. The
    // map leaves a gap between 26 and 24 and draws 26 two metres too short.
    {
      ...alder,
      edge: 1,
      ridge: 7.1,
      depth: 5.7,
      plot: 0.8,
      patches: [],
      gardenWall: brickWall,
      homes: [
        [
          'w1185836271',
          'L',
          {
            door: 2.25,
            porchSize: [2.6, 0.6],
            porchAt: 0.16,
            lower: [[0.82, 1.5, 2]],
            upperWindows: [
              [0.27, 1.9, 2],
              [0.66, 0.75, 1],
            ],
            // The path across the green cuts the corner of this garden.
            fences: [
              ['wall', [0.1, 5.7], [1.5, 7.5], 1.8, coping],
              ['wall', [1.5, 7.5], [2.4, 9], 1.8, coping],
              ['wall', [2.4, 9], [2.4, 12], 1.8, coping],
              ['fence', [2.4, 12], [8.4, 12], 1.8, oakBoards],
              ['fence', [8.4, 5.7], [8.4, 12], 1.8, oakBoards],
            ],
          },
        ],
        [
          'w1185836270',
          'R',
          {
            stretch: [0, 1.9],
            door: 2.45,
            porchSize: [2.9, 0.6],
            porchAt: 0.145,
            lower: [[0.84, 1.2, 1]],
            upperWindows: [
              [0.25, 1.5, 2],
              [0.6, 0.75, 1],
            ],
            fences: yard(10.2, 5.7, 12),
          },
        ],
        [
          'w1185836272',
          'L',
          {
            edge: 5,
            plot: 0.5,
            ridge: 7.3,
            stretch: [2.8, 0],
            rear: [5, 6.6, 'gable'],
            door: 2,
            porchSize: [3.2, 0.6],
            porchAt: 0.1,
            lower: [
              [0.31, 1.3, 2],
              [0.62, 1.3, 2],
              [0.86, 1.3, 2],
            ],
            upperWindows: [
              [0.13, 1.4, 2],
              [0.31, 0.7, 1],
              [0.62, 1.4, 2],
              [0.86, 0.7, 1],
            ],
            fences: [
              ['fence', [0, 12], [17.1, 12], 1.8, oakBoards],
              ['fence', [17.1, 5.7], [17.1, 12], 1.8, oakBoards],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
