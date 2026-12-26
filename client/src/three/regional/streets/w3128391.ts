import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The old west end of Sleaford Street: 1 to 19 on the north side and 2 to 20B and 24 on
// the south side, built between about 1880 and 1911. Facing the north side, left is
// west. Facing the south side, left is east. The Geldart and Rivar House are models of
// their own, and the estate at the east end is in w3987015.ts.
//
// Seen in photographs of single houses on https://capturingcambridge.org, uploaded
// between July 2021 and November 2022: door, porch and nearly every bay with its paint,
// the brick, the garden walls of 6, 14, 15, 17 and 19, the railings of 4, and the whole
// front of 1 with half of that of 3.
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019:
// eaves, ridges and the rooms behind the houses. It lies 2 m east of the outlines, which
// stay where the map has them.
// Estimated: the fronts of 7 and 18A, the east half of 3, the upper windows of 2 to 24,
// all rear windows and the fences of the back gardens. The kerbs are in ../places/plans/narrowPetersfield.ts.
const white = 'render:#eeece4',
  bath = 'render:#c9a86e',
  cream = 'painted:#e9dfc6'
const dark = 'gault:#8d8069',
  pale = 'gault:#988b69',
  bright = 'gault:#a89a78'
const black = '#1d1f22',
  navy = '#1f2b45'

/** Rooms behind the left and right half: depth of the high part, then how far the low one reaches. */
const back = (left: [two: number, to: number], right: [two: number, to: number]): HomeOptions['outrigger'] => {
  const part = (side: 'left' | 'right', [two, to]: [number, number]) =>
    to ? [{ side, two, one: Math.max(0, to - two) }] : []
  return [...part('left', left), ...part('right', right)]
}
const row = {
  type: 'stoneBayRow',
  gutter: '#26282a',
  panes: [2, 1],
  stackRows: 2,
  pots: 8,
  lintel: white,
  sill: '#e6e2d6',
  keystone: false,
} satisfies Partial<HomeRow>

/** Timber bay under a small slate roof, painted in one colour above its base. */
const timberBay = (paint: `#${string}`, base: HomeOptions['wall'] = 'painted:#e9e7df') =>
  ({
    shape: 'canted',
    storeys: 1,
    wide: 2,
    out: 0.62,
    top: 'hip',
    lights: 1,
    paint,
    base,
  }) as const
/** Round door in a white painted arch, or in one of plain bricks. */
const whiteArch: HomeOptions = { ring: white, imposts: '#eeece4' }
const brickArch: HomeOptions = {
  ring: 'gault:#c0ac88',
  arch: 'gauged',
  lintel: 'gault:#b7a47f',
}
/** Stone bay below a moulded top. The foot is brick unless it is painted. */
const stoneBay = (paint: `#${string}`, base: HomeOptions['wall'] = pale) =>
  ({
    shape: 'canted',
    storeys: 1,
    wide: 2.2,
    out: 0.62,
    top: 'parapet',
    lights: 1,
    paint,
    base,
  }) as const
/** Bricks between two floors and under a window of number 3. */
const panel = (at: number, low: number, high: number): NonNullable<HomeOptions['patches']>[number] => [
  at,
  0.92,
  low,
  high,
  'brick:#b0694c',
]
const threes = [0.17, 0.6, 0.85]
const end = 17
/** Boards on the right side of a back garden, from the end of the rooms there, and across its end. */
const yard = (wide: number, from: number): HomeOptions['fences'] => [
  ['fence', [wide, from], [wide, end], 1.7],
  ['fence', [0, end], [wide, end], 1.7],
]

export default {
  tarmac: true,
  // Metres behind the usual kerb. The pavements as drawn are in ../places/plans/narrowPetersfield.ts.
  footway: 0.5,
  posts: [
    [0, -1, 31, 'lamp'],
    [0, -1, 52.2, 'pole'],
    [1, -1, 8.2, 'lamp'],
    [2, -1, 26.5, 'pole'],
    [2, 1, 19.6, 'lamp'],
  ],
  // Between the front doors, which stand in pairs
  parking: [
    [0, 18.6, 1.6, 1],
    [0, 24.4, 1.5, 5],
    [0, 40.9, 1.28, 2],
    [0, 50, 1.28, 0],
    [1, 10, 1.28, 4],
    [1, 17, -1.6, 6],
    [2, 8.2, -1.6, 3],
    [2, 16.7, -1.6, 1],
    [2, 27.8, -1.6, 0],
  ],
  homes: [
    // 1 and 3, Ebenezer Villas of 1884, straight on the pavement.
    {
      ...row,
      type: 'lintelRow',
      edge: 0,
      footway: 4.68,
      eaves: 5.4,
      ridge: 6.9,
      depth: 5.5,
      wall: 'gault:#8f8060',
      sides: 'gault:#8f8060',
      heads: [2.35, 5],
      tall: [1.55, 1.45],
      outrigger: false,
      homes: [
        [
          'w37843059',
          'C',
          {
            // As far as the garden wall of the corner house on Sturton Street
            fences: [
              ['wall', [-0.15, 0.15], [-8.5, 0.55], 1.7],
              ['wall', [-8.5, 0.55], [-8.6, -0.1], 1.7],
            ],
            coat: 'render:#ece5d8',
            sides: 'render:#ece5d8',
            lintel: 'render:#ece5d8',
            sill: '#ece9e0',
            door: 5.4,
            paint: '#eceeed',
            doorStyle: 'half',
            stack: 'right',
            glazing: 'plain',
            lower: [
              [0.13, 0.5, 1, 1.85, 0.6],
              [0.36, 0.72, 1],
              [0.8, 0.95, 1],
            ],
            upperWindows: [
              [0.11, 0.62, 1],
              [0.28, 0.62, 1],
              [0.4, 0.62, 1],
              [0.8, 0.95, 1],
            ],
          },
        ],
        [
          'w37843060',
          'C',
          {
            door: 4.4,
            paint: '#1f35a0',
            doorStyle: 'fan',
            motif: true,
            stack: 'none',
            plaque: [0.03, 4.75, 0.62, 0.42],
            lower: threes.map((at) => [at, 0.95, 1]),
            upperWindows: threes.map((at) => [at, 0.95, 1]),
            patches: threes.flatMap((at) => [panel(at, 0.5, 0.78), panel(at, 3.2, 3.5)]),
            walls: { right: { upper: [[0.5, 0.9, 1]] } },
          },
        ],
      ],
    },
    // 5 to 19, Memorial Buildings. The doors have square stone heads, the bays a moulded top.
    {
      ...row,
      edge: 0,
      footway: 4.2,
      eaves: 5.8,
      ridge: 8.3,
      depth: 7.6,
      // The front turns a little at 19.
      ridgeAt: 3.8,
      wall: pale,
      sides: pale,
      porch: 'none',
      arch: 'flat',
      motif: true,
      heads: [2.45, 5.3],
      tall: [1.7, 1.55],
      gardenWall: 'brick:#7c6350',
      homes: [
        [
          'w50918563',
          'L',
          {
            fences: yard(5.4, 10.4),
            bay: stoneBay('#edeae0'),
            paint: '#a597d6',
            paving: 'tiles',
            walls: { left: {} },
            stack: 'right',
            outrigger: back([3.5, 3.5], [0, 0]),
          },
        ],
        [
          'w50918576',
          'R',
          {
            fences: yard(4.9, 12.4),
            bay: stoneBay('#e3dcc8'),
            paint: '#6d2b2b',
            stack: 'none',
            outrigger: back([2.5, 4.5], [2.5, 4.5]),
          },
        ],
        [
          'w50918575',
          'L',
          {
            fences: yard(5.0, 13.4),
            bay: stoneBay('#d8bfa6'),
            paint: '#1e3a36',
            doorStyle: 'half',
            stack: 'right',
            outrigger: back([0, 3.5], [0, 0]),
          },
        ],
        [
          'w50918574',
          'R',
          {
            fences: yard(4.9, 13.4),
            bay: stoneBay('#f0efec'),
            paint: '#1f7a3c',
            doorStyle: 'half',
            stack: 'none',
            outrigger: back([3, 5.5], [3, 5.5]),
          },
        ],
        [
          'w50918579',
          'L',
          {
            fences: yard(4.2, 12.4),
            bay: stoneBay('#efece3', 'render:#a39c90'),
            paint: '#1f3044',
            loft: ['box'],
            stack: 'right',
            outrigger: false,
          },
        ],
        [
          'w50918580',
          'R',
          {
            fences: yard(4.8, 12.4),
            bay: stoneBay('#c9b096'),
            paint: '#24368a',
            gardenWall: 'brick:#8a5a45',
            stack: 'none',
            outrigger: back([3.5, 4.5], [3.5, 4.5]),
          },
        ],
        [
          'w50918581',
          'L',
          {
            fences: yard(4.6, 11.8),
            bay: stoneBay('#eadfc4', 'render:#e4d9be'),
            paint: '#1c2b4a',
            doorStyle: 'half',
            gardenWall: 'brick:#5b3a35',
            stack: 'right',
            outrigger: back([0, 0], [2, 3.5]),
          },
        ],
        [
          'w50918577',
          'R',
          {
            // A wall closes the empty plot between here and York Street.
            fences: [...(yard(4.2, 7.8) ?? []), ['wall', [4.3, -0.76], [17.1, -0.78], 1.5]],
            coat: cream,
            bay: stoneBay('#dccbab', cream),
            paint: '#22363a',
            garden: 'rail',
            walls: { right: {} },
            stack: 'none',
            outrigger: back([3, 4], [0, 0]),
          },
        ],
      ],
    },
    // 20A and 18.
    {
      ...row,
      ...whiteArch,
      edge: 2,
      footway: 3.6,
      eaves: 5.75,
      ridge: 8,
      depth: 7.2,
      wall: dark,
      sides: dark,
      heads: [2.45, 5.25],
      tall: [1.7, 1.5],
      homes: [
        [
          'w50922532',
          'R',
          {
            bay: timberBay('#ecebe5'),
            paint: '#a32a45',
            doorStyle: 'long',
            garden: 'hedge',
            stack: 'none',
            walls: { left: {} },
            outrigger: false,
          },
        ],
        [
          'w50922530',
          'L',
          {
            // Behind 20B, clear of the path to Rivar Place
            fences: [
              ['fence', [4.8, 12], [4.8, end], 1.7],
              ['fence', [1.7, end], [4.8, end], 1.7],
              ['fence', [1.7, 14.3], [1.7, end], 1.7],
            ],
            coat: 'painted:#b9cfe6',
            bay: timberBay('#f0f1f0', 'painted:#b9cfe6'),
            paint: black,
            stack: 'right',
            outrigger: back([3.5, 4.5], [3.5, 4.5]),
          },
        ],
      ],
    },
    // 18A fills a gap and has no bay. 16 and 14 have their bays in dark wood.
    {
      ...row,
      ...whiteArch,
      edge: 2,
      footway: 3.6,
      eaves: 5.6,
      ridge: 7.8,
      depth: 7.3,
      wall: dark,
      sides: dark,
      heads: [2.45, 5.1],
      tall: [1.7, 1.5],
      homes: [
        [
          'w50922528',
          'R',
          {
            fences: yard(3.3, 7.5),
            porch: 'none',
            bay: false,
            lower: [[0.68, 1.1, 2]],
            upperWindows: [[0.55, 1.1, 2]],
            wall: 'gault:#a5977b',
            paint: '#e6e6e0',
            doorStyle: 'half',
            loft: ['box'],
            stack: 'none',
            outrigger: back([0, 3], [0, 0]),
          },
        ],
        [
          'w50922503',
          'R',
          {
            fences: yard(3.9, 11),
            bay: timberBay('#6e3a2a'),
            paint: '#7b2622',
            doorStyle: 'half',
            garden: 'picket',
            stack: 'right',
            outrigger: back([0, 0], [0, 3.5]),
          },
        ],
        [
          'w50922516',
          'R',
          {
            fences: yard(3.7, 11),
            bay: timberBay('#4a2625'),
            paint: '#3f2326',
            doorStyle: 'half',
            garden: 'privet',
            footway: 3.74,
            gardenWall: 'gault:#a5936e',
            stack: 'none',
            outrigger: back([0, 3.5], [0, 3.5]),
          },
        ],
      ],
    },
    // 12 to 6. 8 and 6 are Gladstone Terrace, with doors under plain brick arches.
    {
      ...row,
      ...brickArch,
      edge: 2,
      footway: 3.6,
      eaves: 5.5,
      ridge: 7.4,
      depth: 7.2,
      wall: dark,
      sides: dark,
      heads: [2.42, 5.05],
      tall: [1.7, 1.5],
      homes: [
        [
          'w50922514',
          'R',
          {
            fences: yard(4.0, 11),
            ...whiteArch,
            arch: 'flat',
            lintel: white,
            bay: timberBay('#efeee9'),
            paint: black,
            garden: 'privet',
            footway: 3.74,
            stack: 'none',
            outrigger: back([0, 0], [0, 2.5]),
          },
        ],
        [
          'w50922513',
          'L',
          {
            fences: yard(4.6, 13),
            bay: { ...timberBay('#f0efea'), fascia: '#22252a' },
            paint: '#33201f',
            doorStyle: 'fan',
            stack: 'right',
            outrigger: back([2.5, 3.5], [2.5, 5.5]),
          },
        ],
        [
          'w50922511',
          'R',
          {
            fences: yard(3.8, 12.4),
            bay: timberBay('#e8e6de'),
            paint: '#4a5468',
            gardenWall: 'gault:#c0a878',
            stack: 'none',
            plaque: [0.02, 4.6, 0.8, 0.42],
            outrigger: back([0, 0], [0, 3]),
          },
        ],
        [
          'w50922509',
          'L',
          {
            fences: yard(4.0, 9.5),
            bay: timberBay('#6b7f8e', 'painted:#6b7f8e'),
            paint: '#8fbfae',
            gardenWall: 'brick:#b0583f',
            walls: { right: {} },
            stack: 'right',
            outrigger: back([2.5, 5], [0, 2]),
          },
        ],
      ],
    },
    // 4 and 2, built after 1911, with golden stone round the doors and windows.
    {
      ...row,
      edge: 2,
      footway: 3.58,
      eaves: 5.8,
      ridge: 7.9,
      depth: 7.3,
      wall: bright,
      sides: bright,
      bay: false,
      ring: bath,
      imposts: '#c9a86e',
      arch: 'flat',
      lintel: bath,
      sill: '#cdb27e',
      heads: [2.45, 5.3],
      tall: [1.6, 1.5],
      lower: [[0.68, 1.5, 2]],
      garden: 'rail',
      homes: [
        [
          'w50922507',
          'R',
          {
            fences: yard(3.9, 14),
            paint: '#a9b3d6',
            walls: { left: {} },
            stack: 'none',
            outrigger: back([0, 0], [2.5, 3.5]),
          },
        ],
        [
          'w50922505',
          'L',
          {
            // The wall and boarded gate between here and Sturton Street are estimates.
            fences: [
              ...(yard(4.8, 9) ?? []),
              ['wall', [4.95, 0.35], [9, 0.55], 1.6],
              ['fence', [9, 0.55], [11.8, 0.7], 1.7],
              ['wall', [11.8, 0.7], [19.7, 1.17], 1.6],
            ],
            paint: '#23489c',
            ring: white,
            imposts: '#eeece4',
            lintel: white,
            sill: '#e9e6dc',
            walls: { right: {} },
            stack: 'right',
            outrigger: back([5, 6.5], [0, 1.5]),
          },
        ],
      ],
    },
    // 20B behind 20A, on an old carpenter's yard. Its door is taken to be on the path.
    {
      type: 'infill',
      edge: 0,
      road: 'w32543608',
      eaves: 5.4,
      ridge: 5.4,
      parapet: 0.15,
      wall: 'gault:#c0aa7c',
      upper: 'tile:#6a4238',
      sides: 'gault:#c0aa7c',
      garden: 'none',
      drive: 'none',
      stack: 'none',
      homes: [['w50922533', 'R', { paint: '#3b4146' }]],
    },
    // 24, Bertie's Cottage. A low flat link runs on from it to The Geldart.
    {
      ...row,
      type: 'cottage',
      edge: 2,
      footway: 4.68,
      main: [2.9, 11.3],
      eaves: 5.75,
      ridge: 7.75,
      depth: 7.4,
      wall: 'render:#ece3cf',
      sides: 'gault:#8a7c62',
      plinth: 'render:#3a3f4a',
      frame: '#f1f1ec',
      garden: 'paved',
      side: { eaves: 2.9, roof: 'flat', wall: 'painted:#ebe7dc', trim: '#e4e0d4' },
      homes: [
        [
          'w37843274',
          'L',
          {
            paint: '#26385f',
            door: 3.9,
            stack: 'right',
            lower: [
              [0.495, 1, 1],
              [0.85, 1, 1],
            ],
            // Places count from the end of the low link
            upperWindows: [
              [0.37, 0.9, 1],
              [0.62, 0.9, 1],
              [0.885, 0.9, 1],
            ],
            add: [
              {
                at: [-5.4, 0, 0.4, 7.4],
                wing: { eaves: 2.9, roof: 'flat', wall: 'painted:#ebe7dc', trim: '#e4e0d4' },
              },
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
