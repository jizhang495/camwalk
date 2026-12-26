import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Ross Street from Mill Road to St Philip's Road: 1A to 59 on the west side and
// 2 to 62 on the east side. Terraces of about 1870 to 1900.
//
// Eaves, ridges, stacks and the rooms behind the houses are measured on the
// Environment Agency 1 m height survey flown on 11 December 2019. South of
// St Philip's Road it lies 1 to 1.5 m south of the map, which is corrected here.
// Seen in photographs:
// - 1A to 11: https://www.geograph.org.uk/photo/8025679 (20 April 2025) and
//   https://www.geograph.org.uk/photo/6927575 (3 October 2020)
// - 33 to 59: https://www.geograph.org.uk/photo/3262118 (15 December 2012),
//   https://www.geograph.org.uk/photo/6307402 (27 October 2019) and
//   https://www.geograph.org.uk/photo/6435737 (7 April 2020)
// - 2 to 16: https://www.geograph.org.uk/photo/7453175 (11 April 2023)
// - 38 to 62: https://www.geograph.org.uk/photo/7645964 (7 November 2023)
// 13 to 31 show their bays from far away only, and their doors and upper windows
// follow 5 to 11. Fronts of 18 to 36 and of 38 to 52, most door colours and all
// rear windows are estimates.
const usual = 'gault:#9d8d6f',
  sooty = 'gault:#85775c',
  cleaned = 'gault:#c0ae86',
  red = 'brick:#a4553d'
const white = '#ece8dc',
  cream = '#e3d6ae'

/** Rooms behind the left and right half: depth of the high part, then how far the low one reaches. */
const back = (
  left: [two: number, to: number],
  right: [two: number, to: number],
  low = 2.5
): HomeOptions['outrigger'] => {
  const part = (side: 'left' | 'right', [two, to]: [number, number]) =>
    two || to ? [{ side, two, one: Math.max(0, to - two), low }] : []
  return [...part('left', left), ...part('right', right)]
}
const bay = (paint: `#${string}`) =>
  ({
    wide: 2.15,
    out: 0.6,
    top: 'parapet',
    roundels: true,
    paint,
    base: `render:${paint}`,
    apron: `render:${paint}`,
  }) as const
/** Two sashes, one over the door and one over the bay. */
const two: HomeOptions['upperWindows'] = [
  [0.27, 0.86, 1],
  [0.72, 0.9, 1],
]
/** Two lights with a moulded pillar between them. */
const twin: HomeOptions['upperWindows'] = [[0.73, 1.5, 2]]

/** Fences between the back gardens. They end at the gardens of the next street. */
const plot = (deep: number): HomeOptions['yard'] => ({ deep, kind: 'fence', gate: 'none' })

const west = {
  type: 'stoneBayRow',
  edge: 0,
  depth: 7,
  rear: false,
  // The kerbs on both sides are in places/plans/rossSouth.ts.
  footway: 4.55,
  wall: usual,
  stackWall: usual,
  arch: 'flat',
  lintel: `render:${white}`,
  sill: white,
  imposts: white,
  bay: bay(white),
  door: 0.72,
  heads: [2.42, 5.25],
  tall: [1.65, 1.7],
  upperWindows: two,
  dentil: usual,
  gutter: '#25272a',
  stackRows: 1,
  pots: 4,
  gardenWall: 'gault:#a08d68',
  yard: plot(16),
} satisfies Partial<HomeRow>
const east = {
  edge: 2,
  depth: 7,
  rear: false,
  footway: 5.15,
  gutter: '#25272a',
  stackRows: 1,
  gardenWall: 'gault:#a8987a',
  yard: plot(18),
} satisfies Partial<HomeRow>
const cottage = {
  type: 'plainRow',
  ...east,
  // The slates run on over the rooms behind.
  depth: 7.5,
  ridgeAt: 3,
  rearEaves: 4.8,
  wall: sooty,
  stackWall: 'gault:#b3a27c',
  arch: 'segment',
  lintel: 'painted:#e9e6dc',
  sill: '#e6e2d6',
  heads: [2.25, 4.62],
  tall: [1.55, 1.4],
  panes: [2, 1],
  door: 0.7,
  lower: [[0.67, 0.95, 1]],
  upperWindows: [[0.67, 0.9, 1]],
  stack: 'none',
  pots: 2,
  potColour: '#d2bd8c',
  garden: 'wall',
} satisfies Partial<HomeRow>

export default {
  tarmac: true,
  posts: [
    [1, -1, 24.2, 'pole'],
    [1, -1, 34.4, 'lamp'],
    [1, -1, 98.2, 'lamp'],
    [1, -1, 124.3, 'pole'],
    [2, 1, 30.6, 'lamp'],
  ],
  // Half on the pavement inside white marks, as in the photographs of 2020 to 2025. Which bays are
  // taken is illustrative. None before 50, whose gate would have no way out.
  parking: [
    [1, 16.3, -2.14, 1],
    [1, 29.3, -2.14, 4],
    [1, 39.1, -2.14, 3],
    [1, 43.8, -2.14, 0],
    [1, 51.1, -2.14, 2],
    [1, 56, -2.14, 6],
    [1, 64.3, -2.14, 5],
    [1, 73.1, -2.14, 0],
    [1, 83.9, -2.14, 6],
    [1, 88.7, -2.14, 4],
    [1, 103.7, -2.14, 1],
    [1, 111.5, -2.14, 3],
    [1, 116.1, -2.14, 2],
    [1, 134.1, -2.14, 5],
    [2, 2.4, -2.14, 0],
    [2, 11.4, -2.14, 4],
    [2, 21.1, -2.14, 2],
    [2, 27.9, -2.14, 5],
    [1, 32.6, 2.25, 5],
    [1, 52.5, 2.84, 5],
    [1, 61.8, 2.8, 0],
    [1, 71.1, 2.84, 2],
    [1, 80.6, 2.8, 3],
    [1, 90.2, 2.84, 4],
    [1, 99.6, 2.8, 6],
    [1, 108, 2.82, 2],
    [1, 117.6, 2.8, 0],
    [1, 127.5, 2.84, 5],
    [1, 136.4, 2.84, 1],
    [2, 2.6, 2.84, 4],
    [2, 19.1, 2.8, 6],
  ],
  homes: [
    // West side, from Mill Road. 1A stands alone in front of its long rear roof,
    // with a boarded door like that of a garage under a tiled canopy.
    {
      ...west,
      homes: [
        [
          'w129700123',
          'L',
          {
            eaves: 6.4,
            ridge: 8.1,
            depth: 8.8,
            ridgeAt: 3.6,
            rearEaves: 4.9,
            dentil: undefined,
            porch: 'gable',
            porchSize: [2, 0.7],
            hood: 'plain:#6b4a3c',
            porchFace: 'plank:#5b4431',
            porchPaint: '#5b4431',
            doorStyle: 'plank',
            paint: '#5b4431',
            door: 1.05,
            bay: { wide: 1.9 },
            stack: 'left',
            pots: 1,
            potColour: '#d8c79e',
            walls: { left: {} },
            outrigger: false,
            yard: false,
            garden: 'wall',
            // The garden wall runs on to the yard of the corner house. A gravel
            // path enters beside the gable.
            fences: [
              ['wall', [-1.75, -1.1], [-13, -1.7], 1.35, '#8f7f5e'],
              ['hedge', [-1.9, -0.62], [-13, -1.22], 2.35],
            ],
          },
        ],
      ],
    },
    // 3 is lower and has no bay.
    {
      ...west,
      homes: [
        [
          'w129700124',
          'L',
          {
            eaves: 5.5,
            ridge: 7.9,
            wall: 'gault:#b8a07a',
            dentil: undefined,
            porch: 'none',
            lintel: 'gault:#c3ae84',
            sill: '#cfc3a6',
            bay: false,
            paint: '#2f5478',
            lower: [[0.64, 1.9, 2]],
            heads: [2.2, 4.75],
            tall: [1.35, 1.35],
            upperWindows: [
              [0.3, 0.95, 1],
              [0.7, 0.95, 1],
            ],
            stack: 'none',
            garden: 'open',
            outrigger: back([3, 6], [0, 4]),
          },
        ],
      ],
    },
    {
      ...west,
      eaves: 6.35,
      ridge: 8.65,
      potColour: '#d8c79e',
      homes: [
        [
          'w430040913',
          'R',
          {
            paint: '#23272b',
            loft: ['lights'],
            garden: 'open',
            leaves: '#6b3038',
            fences: [['hedge', [0.15, -0.92], [3.95, -0.76], 1.15]],
            bay: { out: 0.5 },
            outrigger: back([0, 1], [4, 6]),
          },
        ],
        [
          'w430040987',
          'L',
          {
            paint: '#9c2a2a',
            loft: ['light'],
            garden: 'open',
            leaves: '#a3a03a',
            fences: [['hedge', [1.4, -0.68], [5.2, -0.57], 1.2]],
            bay: { out: 0.5 },
            outrigger: back([4, 9], [3, 6]),
          },
        ],
        // Battlements on the bay and a pair of sashes over it.
        [
          'w129700113',
          'R',
          {
            paint: '#3a4a40',
            potColour: '#b5583c',
            bay: { top: 'battlement', roundels: false },
            upperWindows: [
              [0.24, 0.8, 1],
              [0.74, 1.5, 2],
            ],
            stack: 'none',
            outrigger: back([0, 1], [0, 6]),
          },
        ],
        [
          'w430040623',
          'L',
          {
            paint: '#2c3a4e',
            potColour: '#b5583c',
            garden: 'hedge',
            footway: 4.7,
            outrigger: back([0, 1], [4, 6]),
          },
        ],
      ],
    },
    {
      ...west,
      eaves: 5.8,
      ridge: 8.1,
      potColour: '#b5583c',
      heads: [2.42, 4.95],
      tall: [1.65, 1.55],
      homes: [
        ['w129700114', 'R', { paint: '#4a2326', stack: 'none', outrigger: back([0, 6], [4, 7]) }],
        [
          'w430040666',
          'L',
          { paint: '#25323f', garden: 'privet', footway: 4.7, outrigger: back([4, 5], [0, 2]) },
        ],
        ['w430040702', 'R', { paint: '#5c6f62', outrigger: back([0, 0], [4, 7]) }],
        ['w430040718', 'L', { paint: '#1f2224', stackHigh: 1.7, outrigger: back([4, 4], [0, 4]) }],
      ],
    },
    // Passages lead to the gardens beside 21 and 23.
    {
      ...west,
      eaves: 5.9,
      ridge: 8.5,
      potColour: '#b5583c',
      heads: [2.42, 5.05],
      tall: [1.65, 1.6],
      homes: [
        ['w430553277', 'R', { edge: 2, paint: '#33483e', stack: 'none', outrigger: back([0, 6], [4, 7]) }],
        ['w129700117', 'L', { paint: '#7c2f2b', outrigger: back([4, 4], [0, 2]) }],
      ],
    },
    {
      ...west,
      eaves: 6.2,
      ridge: 8.5,
      potColour: '#b5583c',
      homes: [
        [
          'w129700118',
          'R',
          { edge: 2, paint: '#2a3d57', garden: 'privet', footway: 4.7, outrigger: back([0, 0], [5, 7]) },
        ],
        ['w430553303', 'L', { paint: '#ddd9cd', outrigger: back([3, 7], [0, 0]) }],
      ],
    },
    // 29 is nearly twice as wide as 31. The party line follows the step in the rear wall.
    {
      ...west,
      eaves: 6.35,
      ridge: 8.7,
      potColour: '#b5583c',
      homes: [
        [
          'w129700115',
          'RL',
          {
            edge: 2,
            at: [9.2],
            each: {
              0: {
                paint: '#3b2f2a',
                stack: 'far',
                upperWindows: [
                  [0.15, 0.86, 1],
                  [0.48, 0.9, 1],
                  [0.84, 0.9, 1],
                ],
                lower: [[0.45, 1, 1]],
                rear: [5.6, 7.4, 'gable'],
              },
              1: { paint: '#4d5c66', stack: 'both', rear: false, outrigger: back([0, 3], [0, 0], 3) },
            },
          },
        ],
      ],
    },
    // 33 to 55, one build with red heads, courses and toothed eaves.
    {
      ...west,
      eaves: 6.2,
      ridge: 8.5,
      potColour: '#b5583c',
      arch: 'gauged',
      lintel: red,
      keystone: white,
      band: red,
      bandAt: [3.45],
      bandHigh: 0.08,
      bandOn: 'front',
      dentil: red,
      cogged: 'eaves',
      upperWindows: twin,
      gardenWall: 'brick:#7f4f40',
      yard: { deep: 17.5, kind: 'fence', gate: 'left' },
      homes: [
        ['w129700120', 'R', { paint: '#28384a', stack: 'none', outrigger: back([0, 1], [2.5, 4.5]) }],
        [
          'w430040827',
          'L',
          { paint: '#5b2a28', upperLintel: `render:${white}`, outrigger: back([2.5, 7], [0, 2]) },
        ],
        [
          'w430040835',
          'R',
          {
            paint: '#25272a',
            garden: 'privet',
            footway: 4.7,
            outrigger: back([0, 3], [2.5, 4.5]),
          },
        ],
        ['w430040848', 'L', { paint: '#3f5a4c', outrigger: back([2.5, 4.5], [0, 3]) }],
        ['w430040865', 'R', { paint: '#7a2b2c', bay: bay(cream), outrigger: back([0, 0], [2.5, 4.5]) }],
        ['w430040876', 'L', { paint: '#2d4660', outrigger: back([2.5, 4.5], [0, 2]) }],
        [
          'w430040888',
          'R',
          {
            paint: '#d9d5c8',
            garden: 'hedge',
            footway: 4.7,
            outrigger: back([0, 0], [2.5, 4.5]),
          },
        ],
        ['w430040895', 'L', { paint: '#1f2326', outrigger: back([3.6, 3.6], [0, 4]) }],
        ['w430040906', 'R', { paint: '#46525a', outrigger: back([0, 2], [2.5, 2.5]) }],
        // A red downpipe and an overgrown wall in 2012.
        [
          'w430040921',
          'L',
          {
            paint: '#37423a',
            pipe: '#a33a2c',
            garden: 'hedge',
            footway: 4.7,
            outrigger: back([2.5, 4.5], [0, 4]),
          },
        ],
        ['w430040927', 'R', { paint: '#54302a', bay: bay(cream), outrigger: back([0, 1], [2.5, 4.5]) }],
        ['w430040932', 'L', { paint: '#26384d', outrigger: back([2.5, 4.5], [0, 2]) }],
      ],
    },
    // 57 and 59 are lower. The corner house was a shop.
    {
      ...west,
      eaves: 5.9,
      ridge: 8.1,
      potColour: '#b5583c',
      heads: [2.42, 5.05],
      tall: [1.65, 1.6],
      gardenWall: 'brick:#7f4f40',
      upperWindows: twin,
      homes: [
        [
          'w430040937',
          'R',
          {
            paint: '#23303c',
            yard: { deep: 17.5, kind: 'fence', gate: 'left' },
            outrigger: back([0, 0], [4, 6]),
          },
        ],
        [
          'w430040942',
          'L',
          {
            paint: '#2f3a35',
            bay: false,
            lower: [[0.68, 1.55, 2]],
            upperWindows: [[0.68, 1.5, 2]],
            stack: 'none',
            walls: { right: {} },
            yard: { deep: 17.5, kind: 'wall', gate: 'left' },
            outrigger: back([4, 6], [0, 2]),
          },
        ],
      ],
    },
    // East side, from St Philip's Road back to Mill Road. Thirteen brown cottages
    // under one low roof, 62 to 50 a little higher than 48 to 38.
    {
      ...cottage,
      eaves: 5.2,
      ridge: 7.05,
      homes: [
        [
          'w430040964',
          'R',
          {
            coat: 'render:#ecebe6',
            sides: 'render:#e6e4dd',
            paint: '#5e6c70',
            lintel: 'render:#ecebe6',
            upperWindows: [
              [0.3, 0.62, 1],
              [0.74, 0.62, 1],
            ],
            stack: 'left',
            pots: 5,
            walls: { left: {} },
            // The pierced wall is in places/plans/rossSouth.ts.
            garden: 'open',
            outrigger: false,
          },
        ],
        [
          'w430040957',
          'R',
          {
            coat: 'render:#e9e7e0',
            lintel: 'render:#e9e7e0',
            panes: [3, 3],
            upperWindows: [[0.62, 1.1, 2]],
            paint: '#8a2f2a',
            garden: 'hedge',
            stack: 'right',
            outrigger: back([0, 0], [0, 3.5]),
          },
        ],
        [
          'w430040939',
          'R',
          {
            paint: '#2f4437',
            upperWindows: [[0.6, 0.72, 1]],
            garden: 'hedge',
            stack: 'both',
            outrigger: back([0, 3.5], [0, 3.5]),
          },
        ],
        [
          'w430040935',
          'R',
          { paint: '#20304f', plaque: [0.2, 4, 0.42, 0.5], stack: 'both', outrigger: back([0, 4.5], [0, 0]) },
        ],
        [
          'w430040929',
          'R',
          {
            coat: 'render:#e8dfcf',
            lintel: 'render:#e8dfcf',
            panes: [1, 1],
            upperWindows: [[0.64, 1.15, 2]],
            paint: '#20304f',
            garden: 'fence',
            stack: 'left',
            outrigger: back([0, 1.5], [0, 4]),
          },
        ],
        ['w430040923', 'R', { paint: '#6a2a28', stack: 'right', outrigger: back([0, 3.5], [0, 0]) }],
        [
          'w430040917',
          'R',
          { paint: '#3d4b52', garden: 'privet', stack: 'left', outrigger: back([0, 3.5], [0, 3.5]) },
        ],
      ],
    },
    {
      ...cottage,
      eaves: 5.05,
      ridge: 6.8,
      rearEaves: 4.65,
      homes: [
        ['w430040902', 'R', { paint: '#2b3b33', outrigger: back([0, 0], [0, 0]) }],
        ['w430040892', 'R', { paint: '#25282b', outrigger: back([0, 1.5], [0, 1.5]) }],
        ['w430040881', 'R', { paint: '#7b8f93', garden: 'hedge', outrigger: back([0, 5.5], [0, 2.5]) }],
        ['w430040868', 'R', { paint: '#2c3f5c', outrigger: back([0, 5.5], [0, 2]) }],
        ['w430040861', 'R', { paint: '#5a3b2b', garden: 'privet', outrigger: back([0, 0], [0, 5.5]) }],
        ['w129692327', 'R', { paint: '#3e5548', walls: { right: {} }, outrigger: back([0, 3.5], [0, 2.5]) }],
      ],
    },
    // 36 to 28, five of one kind which all face the same way.
    {
      type: 'plainRow',
      ...east,
      eaves: 5.6,
      ridge: 8.3,
      wall: 'gault:#9b8a68',
      stackWall: 'gault:#94845f',
      lintel: 'gault:#b8a47b',
      heads: [2.4, 5],
      tall: [1.6, 1.5],
      door: 0.75,
      lower: [[0.68, 1.02, 1]],
      upperWindows: [[0.68, 1, 1]],
      stack: 'left',
      pots: 4,
      garden: 'wall',
      homes: [
        ['w430040831', 'R', { paint: '#2c3a4e', walls: { left: {} }, outrigger: back([2.4, 3.4], [0, 4]) }],
        ['w430040823', 'R', { paint: '#6d2b2a', outrigger: back([4, 6], [0, 4]) }],
        ['w430040815', 'R', { paint: '#3b5346', garden: 'privet', outrigger: back([3, 4], [0, 4]) }],
        ['w430040806', 'R', { paint: '#24272a', outrigger: back([3, 4], [0, 4]) }],
        [
          'w129692329',
          'R',
          { paint: '#d8d3c4', garden: 'hedge', walls: { right: {} }, outrigger: back([3, 6], [0, 0]) },
        ],
      ],
    },
    // 26 to 18, bays as in the next row and red heads.
    {
      type: 'stoneBayRow',
      ...east,
      eaves: 5.8,
      ridge: 8.2,
      wall: usual,
      stackWall: usual,
      arch: 'gauged',
      lintel: red,
      imposts: white,
      sill: white,
      bay: bay(white),
      door: 0.72,
      heads: [2.42, 4.95],
      tall: [1.65, 1.55],
      upperWindows: two,
      pots: 4,
      potColour: '#b5583c',
      homes: [
        ['w430040782', 'L', { paint: '#27333f', walls: { left: {} }, outrigger: back([2.4, 5.5], [0, 5]) }],
        ['w430040769', 'R', { paint: '#6b2c2a', outrigger: back([0, 4], [3, 5]) }],
        ['w129692338', 'L', { paint: '#3c5a50', garden: 'privet', outrigger: back([3, 5.5], [0, 5.5]) }],
        ['w129692339', 'R', { paint: '#1f2225', bay: bay(cream), outrigger: back([0, 4], [3, 5.5]) }],
        ['w430553256', 'L', { paint: '#4b3b52', outrigger: back([3, 5], [0, 0]) }],
      ],
    },
    // 16 to 2, one build. The brick has been cleaned house by house.
    {
      type: 'stoneBayRow',
      ...east,
      eaves: 5.9,
      ridge: 8,
      wall: usual,
      stackWall: 'gault:#a08e68',
      arch: 'flat',
      lintel: `render:${white}`,
      imposts: white,
      sill: white,
      bay: bay(white),
      door: 0.72,
      heads: [2.42, 5.05],
      tall: [1.65, 1.6],
      upperWindows: two,
      pots: 8,
      stackRows: 2,
      potColour: '#d8c79e',
      homes: [
        ['w430040686', 'R', { paint: '#2f4a3c', garden: 'hedge', outrigger: back([0, 6], [4.5, 5.5]) }],
        ['w430040654', 'L', { paint: '#5a2628', outrigger: back([4.5, 5.5], [0, 2]) }],
        ['w430040636', 'R', { paint: '#26282b', wall: sooty, outrigger: back([0, 6], [4.5, 4.5]) }],
        [
          'w430040614',
          'L',
          {
            paint: '#3a4f66',
            wall: sooty,
            bay: bay(cream),
            lintel: `render:${cream}`,
            garden: 'hedge',
            outrigger: back([4.5, 4.5], [0, 0]),
          },
        ],
        ['w430041004', 'R', { paint: '#6f7a72', wall: cleaned, outrigger: back([0, 2], [5, 5]) }],
        ['w430040948', 'L', { paint: '#22262a', wall: cleaned, outrigger: back([5, 5], [0, 5]) }],
        [
          'w430040857',
          'R',
          {
            paint: '#4f2a2c',
            wall: sooty,
            bay: bay(cream),
            lintel: `render:${cream}`,
            outrigger: back([0, 0], [4.5, 4.5]),
          },
        ],
        [
          'w129692342',
          'L',
          {
            paint: '#2b3f52',
            wall: cleaned,
            stack: 'right',
            pots: 4,
            stackRows: 1,
            walls: { right: {} },
            outrigger: back([4.5, 5.5], [0, 5.5]),
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
