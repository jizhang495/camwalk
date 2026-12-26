import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Hemingford Road from St Philip's Road to the recreation ground, both sides,
// with the bungalow in the yard behind the west side. Pairs of 1881 to 1913,
// most with a white stone bay, and two houses of the 1990s and later.
//
// Measured: eaves, ridges, rear wings, boxes on the rear slopes and the low
// additions beside the two houses at the corner of Romsey Road, from the
// Environment Agency 1 m height survey flown on 11 December 2019.
//
// Seen: doors, bays, window heads, courses, paint and front walls, on the
// photographs of 2012 in Allan Brigham's house histories of the road (second
// edit October 2017).
// https://capturingcambridge.org/wp-content/uploads/2026/02/Hemingford-Road-House-Histories.1.-Odd-numbers.-1-129.pdf
// https://capturingcambridge.org/wp-content/uploads/2026/02/Hemingford-Road-House-Histories.2.-Even-numbers.-Romsey-Mill-112.pdf
// - Row with the red corners: https://www.geograph.org.uk/photo/8376126 (2 August 2026)
//   and https://capturingcambridge.org/romsey/hemingford-road/60-hemingford-road/
// - Corners of Romsey Road: https://capturingcambridge.org/romsey/hemingford-road/84-hemingford-road/
//   and https://capturingcambridge.org/romsey/hemingford-road/100-hemingford-road/
// - Last four on the east side: https://capturingcambridge.org/romsey/hemingford-road/110-hemingford-road-teynham-house/
//   and https://capturingcambridge.org/romsey/hemingford-road/106-hemingford-road-ebo-villa/
// - North end of the west side: https://www.geograph.org.uk/photo/7273462 (4 September 2022)
// The four of capturingcambridge.org are undated and were uploaded in 2021.
//
// Estimates: the doors which the small photographs do not show clearly, among
// them those of nine houses in the long row on the west side, the whole front of
// w430813315, side and rear windows, the depth of the gardens, their fences and
// all of the bungalow but its walls and roof. The map has the fronts of the first
// eight on the west side 1.5 to 2.5 m too far back. They stay where it has them.
const red = 'brick:#ab7560',
  bright = 'brick:#b98468',
  scarlet = 'brick:#b85c47',
  pale = 'gault:#c6b18b',
  brown = 'gault:#a4926d',
  stone = 'render:#ebe8df',
  white = '#ebe8df',
  cream = '#e8e0c8',
  black = '#26282a',
  blue = '#35557f',
  navy = '#2a3a56',
  teal = '#2f6a72',
  green = '#2f4a3a',
  crimson = '#7c2a2c',
  grey = '#7f8a92',
  door = '#e9e7df',
  lead = 'zinc:#83878b'

const bay = (paint: `#${string}`, top: 'parapet' | 'battlement' | 'hip' = 'parapet', roundels = false) =>
  ({
    wide: 2.15,
    out: 0.6,
    top,
    roundels,
    paint,
    base: `render:${paint}`,
    apron: `render:${paint}`,
  }) as const
/** One sash over the door and one over the bay. */
const two: HomeOptions['upperWindows'] = [
  [0.26, 0.86, 1],
  [0.7, 0.92, 1],
]
/** Two lights with a white pillar between them, over the bay. */
const twin: HomeOptions['upperWindows'] = [[0.63, 1.55, 2]]
/** Fences between the back gardens. */
const plot = (deep: number): HomeOptions['yard'] => ({ deep, kind: 'fence', gate: 'none' })

const common = {
  type: 'stoneBayRow',
  wall: brown,
  stackWall: brown,
  lintel: stone,
  arch: 'flat',
  sill: white,
  ring: stone,
  keystone: white,
  imposts: white,
  bay: bay(white),
  heads: [2.42, 5.3],
  tall: [1.65, 1.6],
  upperWindows: two,
  gutter: black,
  paving: 'tiles',
  gardenWall: 'brick:#8a6a5b',
} satisfies Partial<HomeRow>
const east = { ...common, edge: 2 } satisfies Partial<HomeRow>
const west = { ...common, edge: 0 } satisfies Partial<HomeRow>

/** Cream brick with red corners, a red course over the bays and red round arches. */
const redCorners = {
  ...east,
  footway: 4.42,
  eaves: 5.9,
  ridge: 7.8,
  depth: 8.2,
  wall: pale,
  stackWall: 'gault:#b3a27c',
  stackHigh: 1.6,
  potColour: '#a5492f',
  crest: '#8f4a38',
  lintel: bright,
  arch: 'segment',
  jambs: bright,
  quoins: bright,
  quoinsAt: 'left',
  ring: bright,
  keystone: cream,
  imposts: cream,
  band: bright,
  bandAt: [3.2, 5.6],
  bandHigh: [0.15, 0.22],
  bandOn: 'front',
  bay: bay(cream, 'parapet', true),
  sill: cream,
  garden: 'rail',
  railFoot: 0.62,
  gardenWall: pale,
  yard: plot(12),
} satisfies Partial<HomeRow>

/** White lintels, white round arches and brick teeth under the eaves. */
const whiteArches = {
  ...east,
  dentil: 'brick:#6e4c3c',
  cogged: 'eaves',
  bay: bay('#ecebe5'),
  yard: plot(9.5),
} satisfies Partial<HomeRow>

/** Long brown row with two red courses and a wide window of two lights over each bay. */
const redCourses = {
  ...west,
  eaves: 6.3,
  ridge: 8,
  depth: 7.6,
  band: red,
  bandAt: [3.2, 4.75],
  bandHigh: 0.13,
  dentil: red,
  cogged: 'eaves',
  lintel: red,
  arch: 'gauged',
  ring: red,
  heads: [2.42, 5.55],
  tall: [1.65, 1.7],
  upperWindows: twin,
  bay: bay(white, 'parapet', true),
  yard: plot(15),
} satisfies Partial<HomeRow>

export default {
  footway: 1.4,
  tarmac: true,
  posts: [
    [0, 1, 49.2, 'lamp'],
    [0, -1, 29.2, 'pole'],
    [1, 1, 12, 'pole'],
    [1, -1, 21.9, 'lamp'],
  ],
  parking: [
    [0, 9.3, 1.9, 3],
    [0, 26, 1.9, 5],
    [0, 31.4, 1.9, 1],
    [0, 37.6, 1.9, 2],
    [0, 44.4, 1.9, 4],
    [1, 8.4, 1.9, 6],
    [1, 15.2, 1.9, 1],
    [1, 27, 1.9, 0],
    [0, 14.2, -1.9, 2],
    [0, 20.4, -1.9, 1],
    [0, 33.8, -1.9, 6],
    [0, 39.4, -1.9, 0],
    [0, 45.6, -1.9, 4],
    [1, 7.9, -1.9, 5],
    [1, 17.2, -1.9, 3],
  ],
  homes: [
    // East side from St Philip's Road. Seen from the street, north is on the left.
    {
      ...redCorners,
      homes: [
        ['w134019857', 'L', { paint: door, outrigger: { two: 5, one: 3.5 } }],
        ['w430813486', 'R', { paint: door, outrigger: { two: 4.5, one: 4 } }],
        ['w430813488', 'L', { paint: '#9a6a34', outrigger: { two: 4.5, one: 2 } }],
        ['w430813491', 'R', { paint: black, outrigger: { two: 6.5, one: 1 } }],
        ['w430813493', 'L', { paint: door, outrigger: { two: 5, one: 1 } }],
        ['w430813496', 'R', { paint: navy, bins: true, outrigger: { two: 4.5 } }],
        [
          'w430813500',
          'L',
          { paint: grey, ring: `render:${cream}`, railFoot: 0.8, outrigger: { two: 4.5, one: 1.5 } },
        ],
      ],
    },
    {
      ...whiteArches,
      eaves: 6.1,
      ridge: 8.1,
      depth: 7.2,
      homes: [
        [
          'w134019861',
          'L',
          { wall: pale, stackWall: pale, paint: grey, loft: ['box'], outrigger: { two: 6.5 } },
        ],
        ['w430813508', 'R', { coat: 'render:#e6dcc2', paint: navy, outrigger: { two: 6.5 } }],
        ['w430813510', 'L', { paint: blue, garden: 'hedge', outrigger: { two: 5.5 } }],
        [
          'w430813512',
          'R',
          { paint: '#2f6b45', garden: 'privet', loft: ['box'], outrigger: { two: 6, eaves: 6 } },
        ],
      ],
    },
    {
      ...whiteArches,
      eaves: 6.2,
      ridge: 8.1,
      depth: 7.7,
      gardenWall: 'gault:#a08d68',
      homes: [
        ['w134019850', 'L', { paint: door, loft: ['box'], outrigger: { two: 6, one: 2.5 } }],
        ['w430813516', 'R', { coat: 'render:#eceae3', paint: green, outrigger: { two: 5.5, one: 1 } }],
        ['w430813521', 'L', { paint: blue, outrigger: { two: 5 } }],
        ['w430813526', 'R', { paint: black, garden: 'privet', outrigger: { two: 5.5 } }],
        // Corner of Romsey Road. A rendered lean-to stands against the free gable.
        [
          'w430813531',
          'L',
          {
            paint: '#33291f',
            outrigger: { two: 4.5, one: 1 },
            walls: { left: { upper: [[0.12, 0.55, 1]] } },
            add: [
              {
                at: [-1.55, 0, 0.55, 7.7],
                wing: {
                  eaves: 2.2,
                  ridge: 3.3,
                  roof: 'lean',
                  wall: 'render:#c9b296',
                  cover: 'slate:#5d5f64',
                  trim: '#e9e6dc',
                  walls: { front: {}, left: {} },
                },
              },
            ],
          },
        ],
      ],
    },
    // The other corner of Romsey Road: flat heads, black discs and a red course.
    {
      ...east,
      eaves: 6.3,
      ridge: 8,
      depth: 7.6,
      porch: 'none',
      doorLintel: true,
      band: red,
      bandAt: [3.45],
      bandHigh: 0.12,
      bandOn: 'front',
      dentil: red,
      cogged: 'eaves',
      bay: bay(white, 'parapet', true),
      yard: plot(11),
      homes: [
        [
          'w134023665',
          'R',
          {
            paint: black,
            flank: 'wall',
            loft: ['box'],
            walls: { right: {} },
            outrigger: { two: 4, one: 1.5 },
            add: [
              {
                at: [4.86, 6.95, 2.6, 7.5],
                wing: {
                  eaves: 2.35,
                  ridge: 3.5,
                  roof: 'lean',
                  wall: 'gault:#b39f78',
                  cover: 'slate:#5d5f64',
                  trim: '#e9e6dc',
                  walls: { front: {}, right: {} },
                },
              },
            ],
          },
        ],
        ['w430813313', 'L', { paint: '#8b9095', loft: ['box'], outrigger: { two: 3 } }],
        [
          'w430813318',
          'R',
          {
            paint: crimson,
            bay: bay(cream, 'hip'),
            hood: lead,
            gardenWall: brown,
            loft: ['box'],
            outrigger: { two: 2.5, one: 1 },
          },
        ],
      ],
    },
    {
      ...east,
      eaves: 6.3,
      ridge: 8.3,
      depth: 8.2,
      dentil: 'brick:#6e4c3c',
      cogged: 'eaves',
      yard: plot(11),
      homes: [
        [
          'w134023660',
          'L',
          {
            wall: pale,
            stackWall: pale,
            paint: '#1f7f96',
            bay: bay(white, 'hip'),
            hood: lead,
            loft: ['lights'],
            gardenWall: 'gault:#c0b194',
            outrigger: { two: 2.5, one: 2 },
          },
        ],
        // A white slab with a lower edge in curves over the door.
        [
          'w430376232',
          'R',
          {
            wall: 'gault:#8d7a63',
            paint: '#3b3540',
            porch: 'none',
            doorLintel: true,
            arch: 'scalloped',
            upperArch: 'flat',
            bay: bay(white, 'parapet', true),
            outrigger: { two: 2.5, one: 1 },
          },
        ],
      ],
    },
    // No bays, and heads, jambs and piers in bright red.
    {
      ...east,
      type: 'redArchRow',
      bay: false,
      eaves: 6.3,
      ridge: 8.3,
      depth: 7.8,
      wall: 'gault:#9f8f70',
      cover: 'concrete:#6f6258',
      crest: '#5d534c',
      porch: 'round',
      arch: 'gauged',
      lintel: scarlet,
      ring: scarlet,
      keystone: false,
      jambs: scarlet,
      sill: '#b8573f',
      band: scarlet,
      bandAt: [3.7, 6],
      bandHigh: [0.12, 0.2],
      bandOn: 'front',
      heads: [2.55, 5.7],
      tall: [1.75, 1.65],
      wideMiddle: true,
      lower: [[0.67, 1.65, 3]],
      upperWindows: [[0.67, 1.65, 3]],
      garden: 'wall',
      divider: 'wall',
      yard: plot(11),
      homes: [
        [
          'w134023658',
          'L',
          { paint: crimson, gardenWall: 'brick:#98715f', outrigger: { two: 5.5, eaves: 5.6 } },
        ],
        ['w430376238', 'R', { paint: '#1f3a36', gardenWall: 'gault:#b3a27c', outrigger: { two: 5.5, one: 2 } }],
      ],
    },

    // West side from St Philip's Road. South is on the left.
    {
      ...west,
      eaves: 6.2,
      ridge: 8,
      depth: 7.7,
      wall: 'gault:#b5a582',
      stackWall: 'gault:#a08e6c',
      potColour: '#a5492f',
      band: red,
      bandAt: [3.55, 5.38],
      bandHigh: 0.12,
      dentil: red,
      cogged: 'eaves',
      bay: bay('#ecebe5', 'battlement'),
      gardenWall: 'gault:#b09c76',
      yard: plot(9),
      homes: [
        [
          'w134025079',
          'R',
          {
            paint: '#2b8068',
            loft: ['box'],
            walls: { left: {} },
            outrigger: { two: 2, one: 1 },
          },
        ],
        ['w430813494', 'L', { paint: navy, garden: 'privet', outrigger: { one: 2 } }],
        ['w430813497', 'R', { paint: crimson, garden: 'privet', outrigger: { one: 1 } }],
      ],
    },
    // No bay. A second, narrow door leads through to the back.
    {
      ...west,
      type: 'lintelRow',
      bay: false,
      eaves: 6.2,
      ridge: 8,
      depth: 7.7,
      wall: 'gault:#bba982',
      stackWall: 'gault:#a08e6c',
      panes: [2, 2],
      frame: '#2b2d30',
      stack: 'both',
      garden: 'wall',
      gardenWall: 'gault:#b09c76',
      yard: plot(9),
      homes: [
        [
          'w430813501',
          'R',
          {
            paint: '#2c4d66',
            storePaint: '#2c4d66',
            door: 1.42,
            lower: [
              [0.09, 0.72],
              [0.71, 0.98, 1],
            ],
            upperWindows: [
              [0.34, 0.95, 1],
              [0.71, 0.95, 1],
            ],
            outrigger: { one: 1.5 },
          },
        ],
      ],
    },
    {
      ...west,
      eaves: 6.2,
      ridge: 8,
      depth: 7.7,
      wall: 'gault:#bfb193',
      stackWall: 'gault:#a08e6c',
      homes: [
        [
          'w430813503',
          'R',
          { paint: '#2b3566', gardenWall: 'gault:#b09c76', yard: plot(9), outrigger: { one: 1 } },
        ],
      ],
    },
    {
      ...west,
      eaves: 6.1,
      ridge: 8,
      depth: 7.8,
      wall: pale,
      stackWall: 'gault:#a08e6c',
      band: red,
      bandAt: [3.5],
      bandHigh: 0.1,
      bandOn: 'front',
      dentil: red,
      cogged: 'eaves',
      gardenWall: 'brick:#8c6555',
      yard: plot(6.5),
      homes: [
        ['w134025111', 'R', { paint: '#8c2b2e', outrigger: { two: 3, one: 1 } }],
        ['w430376580', 'L', { paint: navy, sides: 'brick:#8f7562', outrigger: { two: 3, one: 1 } }],
        ['w134025097', 'R', { paint: blue, dentil: brown, cogged: 'none', outrigger: { two: 3, one: 1 } }],
      ],
    },
    {
      ...west,
      eaves: 6.6,
      ridge: 8.6,
      depth: 7.6,
      wall: 'gault:#998b70',
      sides: 'gault:#8d7f65',
      stackWall: 'gault:#8d7f65',
      heads: [2.5, 5.5],
      garden: 'privet',
      homes: [['w134025084', 'R', { paint: '#8c2b2e', loft: ['box', 'light'], outrigger: { two: 4, one: 1 } }]],
    },
    // The yard behind them was a dairy in 1933.
    {
      type: 'lowBungalow',
      road: 'w134025073',
      edge: 0,
      eaves: 3,
      ridge: 5,
      depth: 7.9,
      wall: 'gault:#bfae8c',
      cover: 'concrete:#6b5344',
      lower: [
        [0.12, 1.8, 3],
        [0.32, 1.5, 2],
        [0.66, 1.8, 3],
        [0.87, 1.8, 3],
      ],
      paint: '#6b4a33',
      garden: 'open',
      drive: 'full',
      plot: 5,
      paving: 'gravel',
      homes: [
        [
          'w134025106',
          'C',
          {
            add: [
              {
                at: [12.86, 15.6, 0.6, 6.4],
                wing: { eaves: 2.45, garage: true, wall: 'render:#e4e1d8', paint: '#e9e7df' },
              },
            ],
          },
        ],
      ],
    },
    {
      ...redCourses,
      homes: [
        ['w134025091', 'R', { paint: door, loft: ['box'], outrigger: { two: 3 } }],
        ['w430813524', 'L', { paint: door, ring: stone, loft: ['box'], outrigger: { two: 3.5 } }],
        ['w430813529', 'R', { paint: door, outrigger: { two: 3 } }],
        ['w430813533', 'L', { paint: green, loft: ['box'], outrigger: { two: 2.5, one: 1 } }],
        [
          'w430813536',
          'R',
          {
            coat: 'render:#eceae3',
            paint: blue,
            ring: stone,
            garden: 'privet',
            loft: ['box'],
            outrigger: { two: 3 },
          },
        ],
        ['w430813540', 'L', { paint: blue, outrigger: { two: 2, one: 1 } }],
        ['w430813545', 'R', { eaves: 6.2, ridge: 7.9, paint: door, outrigger: { two: 3 } }],
        ['w430813549', 'L', { eaves: 6.2, ridge: 7.9, paint: door, outrigger: { two: 2.5, one: 2 } }],
        ['w430813555', 'R', { eaves: 6.2, ridge: 7.9, paint: crimson, outrigger: { two: 3 } }],
        ['w430813561', 'L', { eaves: 6.2, ridge: 7.9, paint: crimson, outrigger: { two: 3 } }],
        [
          'w430813566',
          'R',
          {
            eaves: 6.2,
            ridge: 7.9,
            paint: black,
            bay: bay(white, 'hip'),
            outrigger: { two: 3, one: 2.5 },
          },
        ],
        ['w430813310', 'L', { eaves: 6.2, ridge: 7.9, paint: navy, ring: stone, outrigger: { two: 2.5 } }],
      ],
    },
    // The same builder, with a flat red head over each door.
    {
      ...redCourses,
      eaves: 6.1,
      ridge: 8.2,
      porch: 'none',
      doorLintel: true,
      heads: [2.42, 5.4],
      homes: [
        ['w430813315', 'R', { paint: black, outrigger: { two: 3, one: 1.5 } }],
        ['w430813321', 'L', { paint: door, outrigger: { two: 2.5 } }],
        ['w430813325', 'R', { paint: blue, loft: ['box'], outrigger: { two: 3, one: 2.5 } }],
        [
          'w430813329',
          'L',
          { paint: black, bay: bay(white, 'hip'), loft: ['box'], outrigger: { two: 3, one: 2.5 } },
        ],
        ['w430813335', 'R', { paint: teal, garden: 'privet', loft: ['box'], outrigger: { two: 3, one: 1 } }],
        ['w430813349', 'L', { ridge: 8.6, paint: navy, loft: ['light'], outrigger: { two: 2, one: 1 } }],
      ],
    },
    {
      ...west,
      eaves: 6.5,
      ridge: 8.2,
      depth: 7.7,
      wall: 'gault:#b8a377',
      stackWall: 'gault:#a08e6c',
      ring: `render:${cream}`,
      keystone: cream,
      imposts: cream,
      lintel: `render:${cream}`,
      bay: bay('#e2d8c0'),
      dentil: 'gault:#c9b88f',
      cogged: 'eaves',
      heads: [2.45, 5.6],
      loft: ['box', 'lights'],
      gardenWall: 'brick:#806251',
      yard: plot(15),
      homes: [
        ['w134025086', 'R', { paint: '#2f7f6d', outrigger: { two: 5.5, one: 2.5 } }],
        ['w430376242', 'L', { paint: green, outrigger: { two: 5.5, one: 3 } }],
      ],
    },
    // Detached, with a window of two lights beside a single one and a name stone.
    {
      ...common,
      edge: 2,
      eaves: 6.2,
      ridge: 7.8,
      depth: 8.3,
      wall: 'gault:#857659',
      sides: 'gault:#a08e6c',
      stackWall: 'gault:#a08e6c',
      porch: 'none',
      doorLintel: true,
      gutter: '#dedbd0',
      sill: cream,
      lintel: `render:${cream}`,
      bay: bay(cream),
      upperWindows: [
        [0.2, 0.86, 1],
        [0.7, 1.7, 2],
      ],
      plaque: [0.42, 4.55, 0.62, 0.4, 'BLUEFIELD LODGE 1900'],
      loft: ['light'],
      garden: 'open',
      homes: [['w134025089', 'R', { paint: door, rear: [6, 6.8, 'shed'], outrigger: false }]],
    },
    {
      type: 'infill',
      thrift: true,
      edge: 0,
      eaves: 6.2,
      ridge: 7.9,
      depth: 8.4,
      roof: 'gable',
      wall: 'gault:#c3b096',
      stackWall: 'gault:#c3b096',
      cover: 'slate:#5d5f64',
      band: red,
      bandAt: [2.95, 5.75],
      bandHigh: [0.15, 0.24],
      lintel: red,
      arch: 'gauged',
      porch: 'round',
      ring: red,
      frame: '#f0efea',
      sill: '#f0efea',
      gutter: black,
      glazing: 'bars',
      heads: [2.35, 5.4],
      tall: [1.35, 1.35],
      lower: [[0.68, 1.75, 3]],
      upperWindows: [
        [0.24, 0.5, 1],
        [0.7, 1, 2],
      ],
      stack: 'far',
      loft: ['light'],
      garden: 'wall',
      gardenWall: 'brick:#8a6a5b',
      paving: 'flags',
      drive: 'none',
      homes: [['w134025101', 'L', { door: 1.08, paint: door, rear: [5.6, 6.5, 'shed'] }]],
    },
    // Red frieze and courses, round red arches, doors side by side.
    {
      ...west,
      type: 'redArchRow',
      bay: false,
      eaves: 6.3,
      ridge: 7.9,
      depth: 8.4,
      wall: 'gault:#9f8f70',
      porch: 'round',
      arch: 'gauged',
      lintel: red,
      upperLintel: stone,
      upperArch: 'flat',
      ring: red,
      keystone: false,
      band: red,
      bandAt: [3.6, 5.8],
      bandHigh: [0.13, 0.3],
      bandOn: 'front',
      heads: [2.5, 5.5],
      lower: [[0.68, 1.5, 2]],
      upperWindows: [
        [0.24, 0.86, 1],
        [0.7, 0.86, 1],
      ],
      garden: 'wall',
      divider: 'wall',
      yard: plot(10),
      homes: [
        ['w134025103', 'R', { paint: door, jambs: red, outrigger: { two: 4, one: 1 } }],
        ['w430376251', 'L', { paint: '#1fa39a', gardenWall: 'gault:#b3a27c', outrigger: { two: 4, one: 3 } }],
      ],
    },
    // The last house, beside the hedge of the recreation ground, in green paint.
    {
      ...common,
      edge: 2,
      eaves: 6,
      ridge: 7.9,
      depth: 8,
      wall: 'gault:#a5916a',
      lintel: 'gault:#b6a378',
      arch: 'gauged',
      porch: 'none',
      doorLintel: true,
      sill: white,
      trim: '#3f7f56',
      gutter: '#3f7f56',
      bay: bay('#eceae3', 'hip'),
      hood: lead,
      heads: [2.42, 5.2],
      loft: ['light'],
      garden: 'privet',
      // The mapped street ends in front of its south corner.
      plot: 2.4,
      homes: [['w134025095', 'R', { paint: '#3f8f5a', rear: [5.6, 6.4, 'shed'], outrigger: false }]],
    },
  ],
} satisfies StreetStudy
