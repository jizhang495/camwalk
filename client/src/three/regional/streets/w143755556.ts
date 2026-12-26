import type { Finish, HomeChange, HomeOptions, HomeRow, Wing, WingRoof } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The south side of Mill Road from Hobart Road past Madras Road to Suez Road, and
// the substation beside the mosque garden. Terraces of about 1890 to 1910.
//
// Eaves, ridges, stacks and every wing behind the houses are measured on the
// Environment Agency 1 m height survey flown on 11 December 2019. Seen in
// photographs:
// - Mill Road from the east: https://www.geograph.org.uk/photo/6923009 (2020)
// - the corner of Hobart Road: https://www.geograph.org.uk/photo/4706507 (2015)
//   and https://www.geograph.org.uk/photo/6923016 (2020)
// - the west gable and garden wall on Madras Road: https://www.geograph.org.uk/photo/6923022 (2020)
// The low brick front shared by the two western houses of the long row is
// half hidden there by a car. Its first door is photographed. Its window and
// the second door are an estimate.
//
// 318 to 334, between Madras Road and Suez Road:
// https://www.geograph.org.uk/photo/6927544 (October 2020, 318 from Suez Road)
// https://www.geograph.org.uk/photo/6923022 (October 2020, 334 from Madras Road)
// https://www.geograph.org.uk/photo/6938867 (August 2021, the row from the east)
// Most of 320 to 332 is an estimate.
//
// 215 to 285 on the north side and 252 to 256 and 304 to 316 on the south side, all of
// about 1870 to 1900 but for the vicarage. Heights and wings are from the same survey,
// which lies 1 to 3 m too far east here, so the wings stand by the outlines. Fronts seen
// in photographs of 30 and 31 August 2021:
// - https://capturingcambridge.org/mill-road-area/ with pages for 215, 223, 231, 233, 249,
//   254, 257, 269, 277, 285, 300, 310 and 312 Mill Road
// - https://www.geograph.org.uk/photo/3804209 (January 2014), 235 to 285 from the west
// - https://www.geograph.org.uk/photo/8157502 (August 2025), 304 to 316
// - https://www.geograph.org.uk/photo/6927544 (October 2020), the wing of 316 on Suez Road
// - https://www.geograph.org.uk/photo/7189905 (June 2022), the west side of 215
// Estimates: the doors of 219, 249, 261, 273 and 275, the fronts of 261, 273 and 275, the
// vicarage, the sheds, the length of the rear gardens, everything behind the houses but its height, and all colours to a shade.

const wing = (
  left: number,
  right: number,
  front: number,
  back: number,
  eaves: number,
  ridge = eaves,
  roof: WingRoof = 'shed'
): NonNullable<HomeOptions['add']>[number] => ({
  at: [left, right, front, back],
  wing: (ridge > eaves ? [eaves, ridge, roof] : eaves) satisfies Wing,
})

// Garden wall along a side street, from the house to the back lane. It stands
// behind the drawn footway, which is wider than the real one beside the gables.
// It has a coping of its own brick.
const boundary = (
  left: number,
  front: number,
  back: number,
  eaves: number,
  wall: Finish
): NonNullable<HomeOptions['add']>[number] => ({
  at: [left, left + 0.24, front, back],
  wing: { eaves, wall, walls: { front: {}, left: {}, right: {}, rear: {} } },
})

const dark = 'gault:#7a705c'
const gable = 'gault:#ab9d77'
const cream = '#ddd2b8'
const white = '#ecebe5'
const cleaned = 'gault:#c9bb98'
const stoneBay = (paint: `#${string}`): HomeOptions['bay'] => ({
  shape: 'canted',
  storeys: 1,
  wide: 2.2,
  out: 0.65,
  top: 'parapet',
  lights: 2,
  paint,
  base: `render:${paint}`,
  apron: `render:${paint}`,
})
// One sash over the door and one over the bay.
const two: HomeOptions['upperWindows'] = [
  [0.22, 0.8, 1],
  [0.68, 0.92, 1],
]
// Slates bedded on the gable in dark mortar, with no boards.
const verge = '#4b4844'
// Low walls stand along the pavement and between the forecourts.
const low: HomeOptions = { divider: 'wall', gardenWall: 'gault:#a3956d' }

// Two-storey outriggers in pairs, high at the party wall.
const outrigger: Wing = [5.3, 6.6, 'shed']
// The end walls stand on the pavements of the side streets. The low garden walls
// turn back to the house at the same line.
const kerbWall = 0.62
const behind = (left: number, right: number, wing: Wing = outrigger) => ({
  add: [{ at: [left, right, 8.4, 11.6] as [number, number, number, number], wing }],
})

// North side from Holland Place to Cyprus Road, and its opposite.
const old = 'gault:#968a6c'
const buff = 'gault:#b5a680'
const brown = 'gault:#8c775c'
const redBrick = 'brick:#875042'
// Gault brick which the smoke of the street has turned grey.
const sooty = 'gault:#645d51'
const sand = '#d2b88f'
const slateHip = 'slate:#5f656b'
/** A sash over the door and two under one head over the bay, on either side of a white pier. */
const twin: HomeOptions['upperWindows'] = [
  [0.19, 0.82, 1],
  [0.69, 1.68, 2],
]
const terrace = {
  // Slates bedded on the gables as on the rows further east.
  trim: verge,
  gutter: '#2c2e30',
  stackRows: 1,
  pots: 6,
  paving: 'concrete',
  gardenWall: 'gault:#9c8a66',
} satisfies HomeChange
/** The stone begins at the sill where a brick is named. */
const lowStone = (paint: `#${string}`, foot: Finish = `render:${paint}`): HomeChange['bay'] => ({
  shape: 'canted',
  storeys: 1,
  wide: 2.3,
  out: 0.65,
  top: 'parapet',
  lights: 1,
  paint,
  base: foot,
  apron: `render:${paint}`,
})
const tallStone = (paint: `#${string}`, apron: Finish): HomeChange['bay'] => ({
  storeys: 2,
  wide: 2.35,
  out: 0.68,
  top: 'hip',
  lights: 1,
  paint,
  base: `render:${paint}`,
  apron,
})
// The mapped line runs 1 to 2 m north of the middle of the road here, so the back of the drawn
// footway almost meets the nearer corner of these askew fronts. Their low walls run along it as
// far as there is room.
const near = 4.98
type Spot = [u: number, v: number]
const lowWall = (runs: [from: Spot, to: Spot][], kind: 'wall' | 'rail' = 'wall'): HomeChange => ({
  garden: 'open',
  plot: 0.5,
  fences: runs.map(([from, to]) => [kind, from, to, kind === 'wall' ? 0.92 : 1.05]),
})
const saw = {
  ...terrace,
  footway: near,
  type: 'stoneBayRow',
  edge: 3,
  stack: 'left',
  pots: 4,
  potColour: '#b8a17a',
  upperWindows: twin,
  yard: { deep: 14, kind: 'fence', gate: 'none' },
} satisfies Partial<HomeRow>

export default {
  tarmac: true,
  homes: [
    // Nine houses in one outline, from Hobart Road. The roof steps down twice
    // and up again to the painted gable on Madras Road.
    {
      type: 'gaultBay',
      doorLintel: true,
      trim: verge,
      edge: 1,
      eaves: 5.7,
      ridge: 8.2,
      depth: 8.65,
      wall: dark,
      stackWall: 'gault:#6e6450',
      lintel: 'render:#ddd6c4',
      sill: '#ddd6c4',
      upperWindows: two,
      bay: stoneBay(cream),
      paving: 'concrete',
      ...low,
      homes: [
        [
          'w132815660',
          'LRLRLRLLR',
          {
            at: [4.9, 10.1, 15.2, 20.4, 25.7, 30.3, 34.9, 40.8],
            each: {
              0: {
                flank: 'wall',
                sides: gable,
                quoins: gable,
                paint: '#e8e7e1',
                walls: { left: { upper: [[0.13, 0.55, 1]] } },
                add: [wing(0.1, 2.9, 8.65, 13.2, 4.9, 6.2), boundary(1, 13.2, 25.2, 2.1, 'gault:#a08f6d')],
              },
              1: {
                wall: cleaned,
                bay: { paint: white, base: 'render:#ecebe5', apron: 'render:#ecebe5' },
                add: [wing(1.8, 5.2, 8.65, 13.2, 4.6, 6.6)],
              },
              2: {
                stackWall: 'gault:#9c8a66',
                stackBand: 'brick:#93583f',
                pots: 6,
                add: [wing(0, 3.5, 8.65, 13.2, 4.6, 6.6)],
              },
              3: {
                wall: cleaned,
                add: [wing(1.7, 5.2, 8.65, 13.2, 4.8, 5.8), wing(2, 5.2, 13.2, 17.5, 2.9)],
              },
              // Red-brick bay under a small slate roof.
              4: {
                eaves: 5.45,
                ridge: 7.65,
                wall: 'gault:#8f7a60',
                lintel: 'brick:#8d4f3d',
                bay: {
                  top: 'hip',
                  paint: '#8d5443',
                  base: 'brick:#8d5443',
                  apron: 'brick:#8d5443',
                },
                add: [wing(0, 3.3, 8.65, 10.6, 4.7, 5.4), wing(0, 3, 10.6, 12.3, 2.1, 3.2, 'lean')],
              },
              // The slate roof of that bay runs on over this white one.
              5: {
                eaves: 5.45,
                ridge: 7.65,
                bay: { top: 'hip', paint: white, base: 'render:#ecebe5', apron: 'render:#ecebe5' },
                add: [wing(1.5, 4.6, 8.65, 11.2, 4.2, 6.1), wing(0.7, 4.6, 11.2, 14.1, 2.7)],
              },
              6: {
                eaves: 5.45,
                ridge: 7.65,
                bay: { paint: white, base: 'render:#ecebe5', apron: 'render:#ecebe5' },
                add: [wing(0, 3.5, 8.65, 11.2, 4.2, 6.1), wing(0, 4.2, 11.2, 16.7, 2.9)],
              },
              7: {
                eaves: 5,
                ridge: 7.1,
                stack: 'door',
                heads: [2.36, 4.62],
                tall: [1.6, 1.2],
                wall: 'gault:#8f7a60',
                bay: false,
                lower: [],
                doorStyle: 'none',
                garden: 'paved',
                add: [
                  {
                    at: [0.15, 5.9, -1.3, 0],
                    wing: {
                      eaves: 2.45,
                      ridge: 3.25,
                      roof: 'lean',
                      wall: 'brick:#7a5c4d',
                      walls: { front: { door: 0.16 } },
                    },
                  },
                  wing(2.9, 5.9, 8.65, 13, 4.5, 6.6),
                ],
              },
              // White paint over a black foot, behind the rest of the low front.
              8: {
                eaves: 5.6,
                ridge: 8.05,
                wall: 'render:#2b2c2d',
                upper: 'render:#e9e8e2',
                split: 1.7,
                bay: false,
                lower: [],
                pots: 3,
                doorStyle: 'none',
                garden: 'paved',
                walls: { right: { lower: [[0.89, 0.55, 1]], upper: [[0.89, 0.55, 1]] } },
                add: [
                  {
                    at: [0, 5.1, -1.3, 0],
                    wing: {
                      eaves: 2.45,
                      ridge: 3.25,
                      roof: 'lean',
                      wall: 'brick:#7a5c4d',
                      walls: { front: { door: 0.87, lower: [[0.4, 1.5, 2]] } },
                    },
                  },
                  wing(0, 4.6, 8.65, 13.1, 4.9, 6.6),
                  boundary(5.26, 8.65, 25.2, 2, 'gault:#94876a'),
                ],
              },
            },
          },
        ],
      ],
    },
    // Corner house in dark stock, with a round white door surround, and its
    // paler other half.
    {
      type: 'gaultBay',
      doorLintel: true,
      trim: verge,
      edge: 1,
      eaves: 5.3,
      ridge: 8.15,
      depth: 8.2,
      stackWall: 'gault:#7f745c',
      lintel: 'render:#eceae3',
      sill: '#eceae3',
      upperWindows: two,
      bay: stoneBay(white),
      paving: 'concrete',
      garden: 'wall',
      ...low,
      homes: [
        [
          'w132820882',
          'R',
          {
            flank: 'wall',
            wall: 'gault:#6f6450',
            porch: 'round',
            keystone: true,
            paint: '#ecebe5',
            doorStyle: 'fan',
            walls: { right: { lower: [[0.86, 0.45, 1]], upper: [[0.86, 0.45, 1]] } },
            add: [
              wing(2.2, 5.1, 8.2, 11, 4.3, 5.4, 'gable'),
              wing(1.8, 5.1, 11, 15.9, 2.6),
              boundary(4.82, 15.9, 21, 2.4, 'brick:#b3917d'),
              boundary(4.82, 21, 27.2, 2.1, 'gault:#8d8067'),
            ],
          },
        ],
        [
          'w430376479',
          'R',
          {
            depth: 8.1,
            wall: 'gault:#a1956f',
            paint: '#a3252c',
            add: [wing(1.4, 5.1, 8.2, 13.3, 4.7, 6, 'gable'), wing(0.3, 5.1, 13.3, 17, 2.8)],
          },
        ],
      ],
    },
    // Taller pair with the doors together in the middle.
    {
      type: 'gaultBay',
      doorLintel: true,
      trim: verge,
      edge: 1,
      eaves: 5.6,
      ridge: 8.55,
      depth: 7.9,
      wall: 'gault:#9c9170',
      dentil: 'gault:#9c9170',
      stackWall: 'gault:#7f745c',
      lintel: 'render:#eceae3',
      sill: '#e2dcc9',
      upperWindows: two,
      paving: 'concrete',
      ...low,
      // Red at the east corner, black at the west one.
      pipes: 'corner',
      loft: ['light'],
      homes: [
        [
          'w132820875',
          'L',
          {
            bay: { ...stoneBay('#d9d0b9'), roundels: true },
            loft: ['light', 'box'],
            garden: 'wall',
            add: [wing(0, 3.5, 7.9, 13.1, 5.3, 7.2), wing(0.7, 3.5, 13.1, 15.7, 2.3, 3.4, 'lean')],
          },
        ],
        [
          'w430376482',
          'R',
          {
            bay: { ...stoneBay(white), roundels: true },
            pipe: '#7f2f2a',
            garden: 'rail',
            add: [wing(1.9, 4.7, 7.9, 12.9, 5.4, 7.2)],
          },
        ],
      ],
    },
    // 334 to 318 Mill Road, from Madras Road to Suez Road.
    {
      type: 'gaultBay',
      edge: 1,
      eaves: 6,
      ridge: 8.3,
      depth: 8.4,
      lintel: 'render:#e6e2d6',
      porch: 'round',
      bay: { pier: 0.18 },
      divider: 'wall',
      homes: [
        [
          'w132815649',
          'RLRLRLRLR',
          {
            each: {
              0: {
                wall: 'gault:#c8b681',
                gutter: '#e8e7e2',
                walls: { left: {} },
                garden: 'open',
                fences: [
                  ['wall', [0.02, -3.42], [3.64, -3.31], kerbWall],
                  ['wall', [0.13, -3.31], [0.13, -0.02], kerbWall],
                ],
                ...behind(1.7, 5.09),
              },
              1: { wall: 'render:#e4ddc8', ...behind(0, 3.4) },
              2: { wall: 'render:#ddd3b8', ...behind(1.7, 5.09) },
              3: { ...behind(0, 3.4) },
              4: { ...behind(1.7, 5.09) },
              5: { ...behind(0, 3.4) },
              6: { ...behind(1.7, 5.09) },
              7: { ...behind(0, 3.4) },
              8: {
                wall: 'gault:#847458',
                sides: 'gault:#ab9b77',
                paint: '#e9e8e2',
                trim: '#45433f',
                walls: { right: { lower: [[0.86, 0.5, 1]], upper: [[0.86, 0.5, 1]] } },
                garden: 'open',
                fences: [
                  ['wall', [0.05, -2.81], [3.64, -2.8], kerbWall],
                  ['wall', [0.15, -2.68], [0.15, -1.05], kerbWall],
                  ['wall', [4.66, -2.8], [5.07, -2.8], kerbWall],
                  ['wall', [4.96, -2.7], [4.96, -0.02], kerbWall],
                ],
                ...behind(1.6, 5.09, [5.2, 6.1, 'gable']),
              },
            },
          },
        ],
      ],
    },
    // Substation of the mosque, a flat brick box on Mill Road.
    {
      type: 'garage',
      edge: 3,
      eaves: 2.7,
      ridge: 2.7,
      overhang: 0.04,
      wall: 'gault:#cbb78e',
      trim: '#b9a680',
      gutter: '#b9a680',
      paint: '#232628',
      homes: [['w753550217', 'C']],
    },
    // 215 and 217, one pair beside Holland Place. 215 was a hair salon in 2021.
    {
      ...terrace,
      type: 'tallBayRow',
      edge: 3,
      footway: near,
      eaves: 6.6,
      ridge: 8,
      depth: 8.2,
      rear: false,
      porch: 'round',
      keystone: true,
      heads: [2.55, 5.55],
      upperWindows: [[0.2, 0.85, 1]],
      stack: 'far',
      pots: 4,
      finial: '#8d4a37',
      gardenWall: 'brick:#a98a63',
      yard: { deep: 12, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w757286119',
          'R',
          {
            coat: 'painted:#e4e5ea',
            sides: 'painted:#e4e5ea',
            dentil: 'painted:#5b6166',
            lintel: 'render:#5b6166',
            sill: '#5b6166',
            trim: '#5b6166',
            bay: tallStone('#5b6166', 'painted:#e4e5ea'),
            doorStyle: 'half',
            paint: '#4a4f54',
            plaque: [0.03, 4.55, 0.5, 0.4],
            add: [wing(1.4, 5.4, 8.2, 13.2, 4.9, 7.1), wing(1.4, 5.4, 13.2, 14.7, 2.7)],
          },
        ],
        [
          'w132854416',
          'L',
          {
            wall: 'gault:#5f574a',
            dentil: 'gault:#5f574a',
            lintel: 'render:#ecebe5',
            sill: '#ecebe5',
            bay: tallStone(white, 'gault:#5f574a'),
            doorStyle: 'fan',
            paint: '#ecebe6',
            add: [wing(0, 3, 8.2, 11, 4.9, 7.1), wing(0, 3, 11, 13.2, 2.8)],
          },
        ],
      ],
    },
    // 219 to 231 step back from the street one by one, so that each west wall shows.
    {
      ...saw,
      eaves: 7,
      ridge: 8.5,
      homes: [
        [
          'w134027653',
          'L',
          {
            ...lowWall([
              [
                [1.6, -1.18],
                [3.1, -0.84],
              ],
              [
                [0.09, -1.52],
                [0.09, -0.02],
              ],
            ]),
            wall: buff,
            sides: 'gault:#8d7d5e',
            lintel: `render:${cream}`,
            heads: [2.5, 5.75],
            bay: lowStone(cream, buff),
            potColour: '#9c4a35',
            dormers: [
              { at: 0.55, wide: 1.75, lights: 2, high: 0.92, up: 0.15, roof: 'hip', wall: 'zinc:#4d4b57' },
            ],
            outrigger: { side: 'left', two: 3, one: 1.5, wide: 2.9, eaves: 5, ridge: 5.9 },
          },
        ],
      ],
    },
    {
      ...saw,
      type: 'tallBayRow',
      eaves: 6.6,
      ridge: 8.3,
      homes: [
        [
          'w134027647',
          'R',
          {
            ...lowWall([
              [
                [0.05, -1.28],
                [3.6, -0.47],
              ],
            ]),
            wall: buff,
            porch: 'round',
            heads: [2.5, 5.45],
            lintel: `render:${cream}`,
            bay: {
              storeys: 2,
              wide: 2.5,
              out: 0.68,
              top: 'flat',
              lights: 1,
              brick: buff,
              base: buff,
              apron: buff,
              paint: cream,
            },
            upperWindows: [[0.18, 0.72, 1]],
            trim: '#cfc3a6',
            stack: 'right',
            dormers: [
              { at: 0.6, wide: 1.75, lights: 2, high: 0.92, up: 0.15, roof: 'hip', wall: 'zinc:#4d4b57' },
            ],
            outrigger: { side: 'left', two: 2, one: 2.5, wide: 2.9, eaves: 4.9, ridge: 5.7 },
          },
        ],
      ],
    },
    // Red courses round both sides, a gabled stone hood and the name in a red frame.
    {
      ...saw,
      eaves: 6.7,
      ridge: 8.5,
      homes: [
        [
          'w134027644',
          'R',
          {
            ...lowWall([
              [
                [0.05, -1.54],
                [3.9, -0.65],
              ],
            ]),
            wall: buff,
            dentil: redBrick,
            cogged: 'eaves',
            band: redBrick,
            bandAt: [2.95, 3.65, 4, 5.75],
            bandHigh: 0.09,
            heads: [2.5, 5.55],
            tall: [1.65, 1.62],
            lintel: `render:${white}`,
            bay: { ...lowStone('#e3d8c4', buff), top: 'hip' },
            hood: 'zinc:#cfc5b2',
            ring: `render:${white}`,
            keystone: false,
            patches: [[0.4, 0.86, 4.68, 5.3, redBrick]],
            plaque: [0.4, 4.99, 0.66, 0.44, 'CARLTON HOUSE'],
            outrigger: { side: 'right', two: 3.5, one: 2.5, wide: 3.4, eaves: 5.2, ridge: 6.2 },
          },
        ],
      ],
    },
    {
      ...saw,
      eaves: 6.3,
      ridge: 8.2,
      homes: [
        [
          'w134027654',
          'L',
          {
            ...lowWall([
              [
                [1.6, -1.04],
                [2.9, -0.75],
              ],
            ]),
            wall: dark,
            dentil: 'brick:#6f4438',
            cogged: 'eaves',
            band: 'brick:#6f4438',
            bandAt: [2.95, 3.55, 5.3],
            bandHigh: 0.09,
            arch: 'scalloped',
            motif: true,
            lintel: `render:${cream}`,
            sill: cream,
            heads: [2.5, 5.2],
            bay: { ...lowStone(cream, dark), roundels: true },
            plaque: [0.4, 4.6, 0.62, 0.36, 'ANNERDALE HOUSE'],
            outrigger: { side: 'left', two: 3, one: 2.5, wide: 2.8, eaves: 5, ridge: 5.9 },
          },
        ],
      ],
    },
    {
      ...saw,
      eaves: 6.2,
      ridge: 8,
      homes: [
        [
          'w134027648',
          'R',
          {
            wall: dark,
            sides: 'gault:#bda974',
            dentil: 'gault:#8d7f62',
            gutter: '#dcdbd4',
            heads: [2.5, 5.1],
            lintel: `render:${white}`,
            sill: white,
            bay: { ...lowStone('#e4dfd3', dark), top: 'hip' },
            hood: slateHip,
            outrigger: { side: 'right', two: 3, one: 1, wide: 3.3, eaves: 5.2, ridge: 6 },
          },
        ],
      ],
    },
    // Two doors under one white beam. Traffic lights and Hemingford Road at the free gable.
    {
      ...saw,
      eaves: 6.7,
      ridge: 8.9,
      porch: 'none',
      doorHead: `render:${white}`,
      heads: [2.5, 5.5],
      upperWindows: [
        [0.2, 0.86, 1],
        [0.68, 0.98, 1],
      ],
      lintel: `render:${white}`,
      sill: white,
      bay: lowStone(white, old),
      gardenWall: 'gault:#7c6a55',
      homes: [
        [
          'w132854411',
          'RL',
          {
            each: {
              0: {
                wall: 'gault:#c3b081',
                dentil: 'gault:#c3b081',
                paint: '#8893a5',
                stack: 'left',
                roofLights: [0.25, 0.55, 0.8],
                loft: ['light'],
                patches: [[0.45, 1.25, 4.35, 5.05, 'render:#e8e6df']],
                outrigger: { side: 'right', two: 5.8, wide: 3.4, eaves: 5.6, ridge: 7.5 },
              },
              1: {
                wall: old,
                dentil: old,
                ...lowWall([
                  [
                    [1.6, -0.76],
                    [2.9, -0.46],
                  ],
                ]),
                paint: '#e9e8e3',
                stack: 'right',
                walls: { right: {} },
                outrigger: { side: 'left', two: 5.8, wide: 3.4, eaves: 5.6, ridge: 7.5 },
              },
            },
          },
        ],
      ],
    },
    // 233 and 235. The outlines take in their stone bays, and that of 235 comes to half a metre from
    // the kerb. Both houses stand 0.35 m further back here, so that the pavement stays open.
    {
      ...terrace,
      type: 'stoneBayRow',
      edge: [9, 3],
      fill: true,
      setBack: 1.35,
      footway: near,
      eaves: 6.2,
      ridge: 8.2,
      depth: 8,
      wall: sooty,
      dentil: 'brick:#6f4a3c',
      arch: 'scalloped',
      lintel: `render:${white}`,
      sill: white,
      gutter: '#e6e5df',
      heads: [2.55, 5.3],
      upperWindows: twin,
      bay: { ...lowStone(white, sooty), roundels: true, wide: 2.1, out: 0.55, at: 0.66 },
      potColour: '#a5553c',
      gardenWall: 'gault:#7f7157',
      paving: 'tiles',
      paint: '#ecebe6',
      yard: { deep: 9, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w132852499',
          'R',
          {
            // A step further from the wall between the two, so that each door has its own way in.
            door: 1.15,
            stack: 'left',
            pots: 5,
            outrigger: { side: 'right', two: 3.2, wide: 3.9, eaves: 5.2, ridge: 7.4 },
          },
        ],
        [
          'w1445747696',
          'L',
          {
            garden: 'open',
            doorStyle: 'fan',
            sides: 'gault:#b8a883',
            loft: ['light'],
            roofLights: [0.1],
            stack: 'right',
            pots: 2,
            walls: { right: { lower: [[0.62, 0.7, 1]], upper: [] } },
            outrigger: { side: 'left', two: 3.2, wide: 3.9, eaves: 5.2, ridge: 7.4 },
          },
        ],
      ],
    },
    // 249 and 251, Ivy Villas of 1870, taller than their neighbours. An arched way to the
    // yards stands between the bays.
    {
      ...terrace,
      type: 'stoneBayRow',
      edge: 4,
      footway: 5.12,
      eaves: 6.3,
      ridge: 9.2,
      depth: 8.4,
      wall: 'gault:#9b835c',
      dentil: 'gault:#9b835c',
      heads: [2.6, 5.4],
      tall: [1.8, 1.6],
      hood: slateHip,
      gardenWall: 'gault:#9a8560',
      potColour: '#9a7a5a',
      yard: { deep: 13, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w134027642',
          'LR',
          {
            each: {
              0: {
                bay: { ...lowStone(white), top: 'hip', at: 0.55, wide: 2.2 },
                upperWindows: [
                  [0.2, 0.8, 1],
                  [0.56, 0.85, 1],
                ],
                lintel: `render:${white}`,
                passage: [0.9, 0.95, 'arch'],
                storePaint: '#4a4740',
                plaque: [0.93, 5, 0.85, 0.5, 'IVY VILLAS'],
                garden: 'privet',
                leaves: '#3c4a2c',
                outrigger: { side: 'left', two: 1.5, one: 2, wide: 2.6, eaves: 5.3, ridge: 6.4 },
              },
              1: {
                ...lowWall([
                  [
                    [0.05, -1.83],
                    [4.45, -0.62],
                  ],
                ]),
                porch: 'none',
                doorStyle: 'plank',
                paint: '#d8bf9c',
                lintel: 'render:#c3a6a2',
                sill: '#b99c98',
                reveals: '#bfa29e',
                bay: { ...lowStone('#c3a4a3'), top: 'hip', at: 0.55, wide: 2.2 },
                upperWindows: [
                  [0.14, 0.8, 1],
                  [0.55, 0.85, 1],
                ],
                stack: 'left',
                walls: { right: {} },
                outrigger: { side: 'right', two: 4.5, one: 5, wide: 2.6, eaves: 5.2, ridge: 7, low: 3 },
              },
            },
          },
        ],
      ],
    },
    // 253, 255 and 257, each front in another dress under one new slate roof.
    {
      ...terrace,
      type: 'stoneBayRow',
      edge: 3,
      footway: near,
      eaves: 5.6,
      ridge: 8,
      bay: false,
      heads: [2.5, 4.95],
      tall: [1.7, 1.45],
      arch: 'segment',
      crest: '#8f5040',
      crested: true,
      potColour: '#9c4a35',
      yard: { deep: 13, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w134027650',
          'LRL',
          {
            at: [3.7, 8],
            each: {
              0: {
                coat: 'painted:#ecebe9',
                lintel: 'render:#5a5d66',
                sill: '#5a5d66',
                paint: '#ecebe6',
                lower: [[0.69, 1.3, 2]],
                upperWindows: [
                  [0.19, 0.62, 1],
                  [0.7, 0.86, 1],
                ],
                stack: 'none',
                gardenWall: 'brick:#85584b',
                outrigger: { side: 'left', two: 3, one: 1, wide: 2.3, eaves: 5, ridge: 6.4 },
              },
              1: {
                wall: 'gault:#8b7552',
                lintel: 'brick:#8f5443',
                porch: 'arch',
                ring: 'brick:#8f5443',
                band: 'brick:#8f4a38',
                bandAt: [3.75],
                bandHigh: 0.09,
                patches: [[0.7, 1.75, 2.5, 2.8, 'render:#cdb98f']],
                paint: '#c9a98a',
                lower: [[0.7, 1.45, 2]],
                upperWindows: [
                  [0.16, 0.66, 1],
                  [0.72, 0.78, 1],
                ],
                stack: 'left',
                ...lowWall(
                  [
                    [
                      [0.1, -1.19],
                      [2.5, -0.57],
                    ],
                  ],
                  'rail'
                ),
                outrigger: { side: 'right', two: 1, one: 2, wide: 2.4, eaves: 5, ridge: 5.6 },
              },
              2: {
                wall: 'gault:#ccb377',
                sides: 'gault:#8f7a56',
                lintel: `render:${white}`,
                sill: white,
                porch: 'arch',
                ring: `render:${white}`,
                paint: '#e4e2da',
                dentil: 'gault:#ccb377',
                band: 'brick:#93604f',
                bandAt: [0.75, 2.95, 3.45, 4.95],
                bandHigh: 0.1,
                bandOn: 'front',
                patches: [[0.66, 2, 2.5, 2.82, `render:${white}`]],
                wideMiddle: true,
                lower: [[0.66, 1.75, 3]],
                upperWindows: [
                  [0.17, 0.72, 1],
                  [0.66, 0.92, 1],
                ],
                stack: 'right',
                garden: 'paved',
                outrigger: { side: 'left', two: 3.5, wide: 3.2, eaves: 5, ridge: 5.6 },
              },
            },
          },
        ],
      ],
    },
    // 259 and 261, lower and tiled, one lean-to over the bays and the doors,
    // which stand between short walls of brick. The arches of their porches are left out.
    {
      ...terrace,
      type: 'roofedBayRow',
      edge: 3,
      garden: 'paved',
      eaves: 5.6,
      ridge: 7.5,
      depth: 8.4,
      stretch: [0, 0, 0, 1.4],
      cover: 'plain:#5d4a3f',
      crest: '#5d4a3f',
      wall: 'gault:#a3977b',
      gutter: '#dcdad2',
      glazing: 'top',
      frame: white,
      heads: [2.35, 4.9],
      tall: [1.5, 1.35],
      lintel: 'render:#ab8f79',
      sill: '#e4e3dd',
      upperWindows: [
        [0.38, 1.2, 2],
        [0.78, 1.2, 2],
      ],
      bay: {
        shape: 'square',
        wide: 2.5,
        out: 0.45,
        lights: 3,
        paint: white,
        brick: `painted:${white}`,
        base: 'gault:#a3977b',
      },
      paint: '#e3ddd0',
      doorStyle: 'half',
      porchFoot: 'both',
      porchBase: 'gault:#a3977b',
      stepColour: '#93503f',
      hood: 'plain:#5d4a3f',
      pots: 4,
      // The brick store of places/belgraveRoad.ts begins behind it.
      yard: { deep: 8.9, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w132852498',
          'LR',
          {
            each: {
              0: { stack: 'none', outrigger: { side: 'left', two: 4, wide: 2.4, eaves: 4.4, ridge: 5.4 } },
              1: {
                stack: 'none',
                walls: { right: {} },
                outrigger: { side: 'right', two: 6, wide: 2.6, eaves: 4.7, ridge: 5.9 },
              },
            },
          },
        ],
      ],
    },
    // 263 to 271, five fronts of buff stone and gault between Belgrave Road and Cyprus Road.
    {
      ...terrace,
      type: 'tallBayRow',
      edge: 11,
      eaves: 6.1,
      ridge: 8.2,
      depth: 8.8,
      wall: 'gault:#91876f',
      dentil: 'gault:#a3987a',
      lintel: `render:${sand}`,
      sill: sand,
      arch: 'segment',
      heads: [2.5, 5.05],
      tall: [1.65, 1.55],
      upperWindows: [[0.18, 0.84, 1]],
      bay: { ...tallStone(sand, 'gault:#91876f'), camber: true },
      doorStyle: 'long',
      finial: '#9a4b36',
      trim: '#2e3032',
      potColour: '#a04c38',
      rear: [4.6, 6.1, 'shed'],
      yard: { deep: 13, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w132852500',
          'LRLRL',
          {
            each: {
              0: {
                wall: 'painted:#d3c5a8',
                // White to Belgrave Road: https://www.geograph.org.uk/photo/6239868 (17 August 2019)
                sides: 'painted:#e6e3da',
                walls: { left: { upper: [[0.42, 0.62, 1]], lower: [[0.42, 0.95, 2]] } },
                bay: { ...tallStone('#cfc0a0', 'painted:#cfc0a0'), top: 'flat' },
                dentil: 'painted:#d3c5a8',
                paint: '#5b5f63',
                stack: 'right',
                pots: 5,
                rear: false,
                add: [wing(0, 2.4, 8.8, 10.6, 4.1, 5, 'lean'), wing(0, 2.4, 10.6, 13.4, 2.4)],
              },
              1: {
                coat: 'painted:#e9e8e2',
                lintel: 'render:#e9e8e2',
                sill: '#e2e1da',
                bay: tallStone('#ecebe6', 'painted:#e9e8e2'),
                paint: '#25306b',
                stack: 'none',
                add: [wing(1.4, 4.62, 11.8, 14, 2.7)],
              },
              2: {
                bay: { ...tallStone(sand, 'gault:#91876f'), top: 'flat', camber: true },
                wall: 'gault:#988660',
                paint: '#27356d',
                stack: 'right',
                pots: 7,
                add: [wing(0, 2.7, 11.8, 14, 2.7)],
              },
              3: { paint: '#1f2124', stack: 'none' },
              4: { paint: '#1f2124', stack: 'right', walls: { right: {} }, add: [wing(0, 2.6, 11.8, 14, 2.7)] },
            },
          },
        ],
      ],
    },
    // 273 to 277 beside the way to the yards.
    {
      ...terrace,
      type: 'stoneBayRow',
      edge: 9,
      eaves: 6,
      ridge: 8.1,
      depth: 7.5,
      wall: brown,
      cover: 'plain:#6a5a4d',
      crest: '#5e5148',
      porch: 'none',
      doorLintel: true,
      lintel: `render:${white}`,
      sill: white,
      heads: [2.55, 5.15],
      tall: [1.7, 1.6],
      bay: { ...lowStone(white), top: 'hip' },
      hood: 'plain:#6a5a4d',
      gutter: '#e2e1da',
      pipe: '#e2e1da',
      upperWindows: [
        [0.2, 0.84, 1],
        [0.62, 0.95, 1],
      ],
      stack: 'left',
      pots: 4,
      rear: [4.6, 6.1, 'shed'],
      yard: { deep: 13, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w132852504',
          'LRL',
          {
            each: {
              0: {
                rear: [4.8, 6.3, 'gable'],
                stack: 'right',
                paint: '#2b4537',
                wall: old,
                walls: { left: {} },
              },
              1: { stack: 'none', paint: '#7c2528' },
              2: {
                stack: 'right',
                doorStyle: 'fan',
                paint: '#eeede8',
                bay: { base: brown },
                garden: 'open',
                drive: 'full',
                paving: 'gravel',
                plaque: [0.12, 2.82, 0.95, 0.24, 'SYCAMORE HOUSE'],
                walls: { right: {} },
                add: [wing(0, 2.3, 10.5, 16, 2.7)],
              },
            },
          },
        ],
      ],
    },
    // 279 to 285. The western two are lilac, with one dark hood from bay to bay.
    {
      ...terrace,
      type: 'stoneBayRow',
      edge: 11,
      eaves: 6,
      ridge: 7.9,
      depth: 8.3,
      wall: 'gault:#756a57',
      band: redBrick,
      bandAt: [3.45, 4.75],
      bandHigh: 0.09,
      dentil: redBrick,
      cogged: 'eaves',
      crest: '#8f5040',
      heads: [2.6, 5.35],
      tall: [1.7, 1.55],
      upperWindows: twin,
      potColour: '#9c4a35',
      yard: { deep: 15, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w132852506',
          'RLRL',
          {
            each: {
              0: {
                coat: 'painted:#d9d6e6',
                sides: 'painted:#d9d6e6',
                lintel: 'render:#e1dfea',
                sill: '#e4e3ea',
                bay: { ...lowStone('#e1dfea'), top: 'flat' },
                trim: '#33353f',
                gutter: '#23294a',
                paint: '#1f2024',
                garden: 'rail',
                stack: 'left',
                potColour: '#c0a579',
                rear: [
                  [4.2, [4.6, 6.9, 'gable']],
                  [7.2, 3.5],
                ],
              },
              1: {
                coat: 'painted:#d9d6e6',
                sides: 'painted:#d9d6e6',
                lintel: 'render:#e1dfea',
                sill: '#e4e3ea',
                bay: { ...lowStone('#e1dfea'), top: 'flat' },
                trim: '#33353f',
                gutter: '#23294a',
                paint: '#1f2024',
                garden: 'rail',
                stack: 'right',
                bins: true,
                rear: [
                  [4.2, [4.6, 6.9, 'gable']],
                  [7.2, 3.5],
                ],
              },
              2: {
                lintel: 'render:#a9a7a1',
                sill: '#a9a7a1',
                bay: { ...lowStone('#a9a7a1', 'gault:#756a57'), top: 'battlement' },
                paint: '#23273f',
                stack: 'none',
                gardenWall: 'brick:#85584b',
                rear: [4.9, 7.1, 'shed'],
              },
              3: {
                lintel: 'render:#d6c8a8',
                sill: '#d6c8a8',
                sides: 'gault:#b9a980',
                quoins: 'brick:#8a5346',
                bay: { ...lowStone('#d6c8a8', 'gault:#756a57'), top: 'flat' },
                trim: '#33353a',
                doorStyle: 'half',
                paint: '#e9e8e3',
                stack: 'right',
                walls: { right: {} },
                rear: [4.9, 7.1, 'shed'],
              },
            },
          },
        ],
      ],
    },
    // South side. 256 and 254 opposite Holland Place.
    {
      ...terrace,
      type: 'stoneBayRow',
      edge: 3,
      eaves: 6.9,
      ridge: 8.5,
      depth: 8,
      wall: 'gault:#85765b',
      sides: 'gault:#ada07c',
      band: 'brick:#7f463a',
      bandAt: [3.3, 4.5, 6.05],
      bandHigh: [0.1, 0.1, 0.3],
      dentil: 'brick:#7f463a',
      cogged: 'eaves',
      lintel: `render:${cream}`,
      sill: cream,
      heads: [2.6, 5.75],
      tall: [1.75, 1.6],
      upperWindows: twin,
      bay: { ...lowStone(cream), roundels: true },
      potColour: '#9c4a35',
      gutter: '#a9a9a4',
      gardenWall: 'gault:#8a7758',
      rear: [
        [5.8, [5.7, 7.7, 'shed']],
        [2.4, 3.1],
      ],
      yard: { deep: 14, kind: 'fence', gate: 'none' },
      homes: [
        [
          'w129695132',
          'RL',
          {
            each: {
              0: { paint: '#b3262b', doorStyle: 'half', garden: 'privet', stack: 'left', walls: { left: {} } },
              1: { paint: '#26376b', doorStyle: 'half', frame: '#4a2a22', stack: 'none', walls: { right: {} } },
            },
          },
        ],
      ],
    },
    // The vicarage of St Philip's at 252, a later house behind a forecourt.
    {
      type: 'buffHouse',
      edge: 1,
      eaves: 5.5,
      ridge: 7.5,
      roof: ['gable', 'hip'],
      main: [2.3, 14.9],
      side: { eaves: 2.5, ridge: 3.6, roof: 'lean', garage: true },
      wall: 'brick:#977464',
      band: undefined,
      bandAt: [],
      cover: 'concrete:#4c4541',
      crest: '#4c4541',
      frame: '#ecebe5',
      upperWindows: [
        [0.12, 1.1, 2],
        [0.42, 1.1, 2],
        [0.75, 1.7, 3],
      ],
      lower: [
        [0.42, 1.1, 2],
        [0.75, 2.2, 3],
      ],
      garden: 'wall',
      gardenWall: 'brick:#8f7264',
      drive: 'front',
      paving: 'tarmac',
      bins: false,
      homes: [['w129695122', 'R']],
    },
    // 308, 306 and 304, flat fronts on the pavement.
    {
      ...terrace,
      type: 'lintelRow',
      edge: 1,
      eaves: 5.7,
      ridge: 7.8,
      depth: 8.6,
      porch: 'round',
      keystone: true,
      wall: 'gault:#97886a',
      sides: 'gault:#a89a74',
      dentil: 'gault:#97886a',
      lintel: `render:${white}`,
      sill: white,
      potColour: '#b59a6c',
      paint: '#1f2124',
      lower: [[0.66, 1.05, 1]],
      upperWindows: [
        [0.2, 0.84, 1],
        [0.7, 0.98, 1],
      ],
      yard: { deep: 16, gate: 'left' },
      homes: [
        [
          'w134111535',
          'LRL',
          {
            each: {
              0: {
                stack: 'none',
                outrigger: { side: 'left', two: 2.5, one: 1.5, wide: 2.1, eaves: 4.4, ridge: 5.3 },
              },
              1: {
                coat: 'painted:#e6dfc6',
                stack: 'left',
                outrigger: { side: 'right', two: 6.5, one: 3.5, wide: 2.4, eaves: 4.5, ridge: 5.5 },
              },
              2: {
                stack: 'right',
                walls: { right: {} },
                fences: [['fence', [4.95, 0.6], [7.3, 0.6], 2.3, '#1d1f21']],
                outrigger: { side: 'left', two: 6.5, one: 3.5, wide: 2.2, eaves: 4.5, ridge: 5.5 },
              },
            },
          },
        ],
      ],
    },
    // 316 to 310 from Suez Road. The bathroom wing of 316 stands on that street, behind a
    // small yard.
    {
      ...terrace,
      type: 'redBayRow',
      edge: 1,
      eaves: 5.6,
      ridge: 8.2,
      depth: 8.7,
      wall: 'gault:#a99a70',
      lintel: redBrick,
      dentil: redBrick,
      band: redBrick,
      bandAt: [3.35, 4.5],
      bandHigh: 0.09,
      porch: 'round',
      heads: [2.45, 4.95],
      tall: [1.6, 1.5],
      hood: slateHip,
      sill: white,
      potColour: '#a5553c',
      upperWindows: two,
      gardenWall: 'gault:#a8946a',
      yard: { deep: 16, gate: 'left' },
      homes: [
        [
          'w134111545',
          'RLRL',
          {
            at: [5, 10, 14.5],
            each: {
              0: {
                yard: false,
                stack: 'left',
                sides: 'gault:#b3a47c',
                walls: { left: {} },
                paint: '#5b3a28',
                add: [
                  wing(1.2, 4.4, 8.7, 11, 4.9, 5.5),
                  {
                    at: [0.28, 3.1, 11, 13.85],
                    wing: {
                      eaves: 5.3,
                      wall: 'gault:#a08a58',
                      trim: '#33342f',
                      walls: { left: {}, front: {} },
                    },
                  },
                ],
              },
              1: {
                ring: `render:${white}`,
                keystone: true,
                paint: '#6f7f7a',
                bay: { brick: `painted:${white}`, base: `painted:${white}` },
                stack: 'none',
                garden: 'privet',
              },
              2: {
                paint: '#5b3a86',
                doorStyle: 'stained',
                stack: 'left',
                outrigger: [
                  { side: 'left', two: 2, one: 1.5, wide: 1.9, eaves: 4.6, ridge: 5.3 },
                  { side: 'right', two: 1.5, one: 3.5, wide: 1.9, eaves: 4.6, ridge: 5.2 },
                ],
              },
              3: {
                coat: 'dash:#e6e5e0',
                lintel: 'render:#e6e5e0',
                ring: 'render:#2b2d30',
                sill: '#2b2d30',
                paint: '#e9e8e3',
                bay: { brick: 'dash:#e6e5e0', base: 'dash:#e6e5e0', at: 0.55 },
                trim: '#2b2d30',
                lower: [[0.89, 1.15]],
                storePaint: '#e9e8e4',
                upperWindows: [
                  [0.15, 0.75, 1],
                  [0.52, 0.92, 1],
                  [0.89, 0.75, 1],
                ],
                stack: 'right',
                gardenWall: 'painted:#e4e2da',
                bins: true,
                outrigger: false,
              },
            },
          },
        ],
      ],
    },
    // Sheds in the gardens behind 233 to 245.
    {
      type: 'shed',
      eaves: 2.1,
      ridge: 2.5,
      wall: 'plank:#51453a',
      cover: 'felt:#4a4a4b',
      homes: [
        ['w1504751994', 'C', { edge: 3, stretch: [0.05, 0.05, 0.1, 0.1] }],
        ['w1504751995', 'C'],
        ['w1504751996', 'C'],
        ['w1504751997', 'C'],
      ],
    },
  ],
} satisfies StreetStudy
