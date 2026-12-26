import type { HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cromwell Road, even side from 36 to 126. The estate was begun in February 1934
// (https://capturingcambridge.org/romsey/cromwell-road/). Pairs line the bend in the
// south, rows of six and eight the straight part.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019:
// eaves, ridges, hips, the broad gables over two bays, box lofts, and the length and
// height of the rooms behind. It also shows both kerbs and the front walls. The kerbs
// lie within 0.7 m of the mapped road, and so does the front of 116 to 126. The
// outlines from 48 to 114 stand 2.5 to 3.5 m too near the road, so `setBack` puts
// those houses close to where the survey has them, behind gardens deep enough for a car.
// It stays under 0.45 of the depth, or the kit draws a verge between two roofs. The
// outlines from 36 to 46 are out by the same amount, but so are the garages behind
// them, and they keep their place.
//
// Seen in photographs:
// 60, 62, 64 and 66: https://www.rightmove.co.uk/properties/90063207 (2026)
// 52, 54 and the backs of 64: https://www.rightmove.co.uk/properties/166484015 (2025)
// 80 to 90 from the south: https://www.geograph.org.uk/photo/6744157 (2012)
// The bays, lean-tos and orange brick of the row to the north, for the build:
// https://www.rightmove.co.uk/properties/173081324 (2026)
//
// Estimates: the fronts of 36 to 50, 56, 58 and 100 to 126, all doors and window
// colours not named above, which bays stand on brick, most front gardens, and the boards
// round the rear ones, which run to the mapped lane. The boards and garages behind 48 to 70 are
// in places/plans/cromwellEast.ts.
const buff = 'gault:#b7a076',
  terrace = 'gault:#c2a478',
  northern = 'gault:#bd9c70',
  orange = 'brick:#bd8a60',
  white = 'render:#f1efe9',
  cream = 'render:#ebe6d8',
  panel = 'render:#ece9e0',
  tiles = 'plain:#776148',
  stack = 'brick:#83533f'

type Rooms = Exclude<NonNullable<HomeChange['outrigger']>, false | unknown[]>
/** Single-storey room with a flat felt roof. */
const flat = (side: 'left' | 'right' | 'both', one: number, low = 2.8): Rooms => ({
  side,
  one,
  low,
  lowRoof: 'flat',
})
/** One under a slope which falls from the party wall. */
const shed = (side: 'left' | 'right', one: number): Rooms => ({ side, one, low: 2.4, lowRoof: 'shed' })
/** Rendered to the ground over a black foot, as on 138. */
const toGround = (colour: `render:#${string}`): HomeChange => ({ bay: { base: colour, apron: colour } })

/**
 * Boards round the rear garden, with a gap for the gate to the lane: from the end of the rooms at the
 * left party wall to the lane, then the width of the house. The last of a row closes its right side.
 */
const plot = (from: number, back: number, wide: number, right?: number): HomeChange => ({
  fences: [
    ['fence', [0, from], [0, back], 1.7],
    ['fence', [0, back], [wide - 1.1, back], 1.8],
    ...(right
      ? [
          ['fence', [wide, right], [wide, back], 1.75] as [
            kind: 'fence',
            from: [number, number],
            to: [number, number],
            high: number,
          ],
        ]
      : []),
  ],
})

/**
 * The same with a garage across the foot of the garden, its door to the lane: its height and length, and
 * its left and right side where it is narrower than the garden. Those of 72 to 126 are measured in the survey.
 */
const garden = (
  from: number,
  back: number,
  wide: number,
  high: number,
  {
    deep = 5.4,
    left = 0.1,
    to = wide - 0.1,
    right,
    wall = 'render:#cfc8b8',
  }: {
    deep?: number
    left?: number
    to?: number
    right?: number
    wall?: `render:#${string}` | `gault:#${string}`
  } = {}
): HomeChange => {
  const { fences } = plot(from, back, wide, right)
  const [party, , ...side] = fences!
  return {
    fences: [
      party,
      ...(left > 1 ? [['fence', [0, back], [left, back], 1.8] as (typeof fences & object)[number]] : []),
      ...(to < wide - 1 ? [['fence', [to, back], [wide, back], 1.8] as (typeof fences & object)[number]] : []),
      ...side,
    ],
    add: [
      {
        at: [left, to, back - deep, back],
        wing: {
          eaves: high,
          wall,
          walls: { front: { door: 0.75 }, left: {}, right: {}, rear: { lower: [[0.5, 2.3, 0]] } },
        },
      },
    ],
  }
}

// Two canted bays side by side through both floors, under one broad gable with timbers.
const gablePair = {
  type: 'rowOfFour',
  wall: buff,
  cover: tiles,
  crest: '#6d5444',
  stackWall: stack,
  stackBand: stack,
  stackHigh: 1.1,
  pots: 6,
  bay: { wide: 2.55, out: 0.6, splay: 'door', base: buff, apron: 'render:#f1efe9' },
  upperWindows: [[0.2, 0.6, 1, 4.95, 0.7]],
  porch: 'gable',
  porchSize: [1.35, 0.7],
  porchFace: 'board:#f1efe9',
  doorStyle: 'half',
  paint: '#eceae4',
  garden: 'wall',
  drive: 'front',
  screen: false,
} satisfies Omit<HomeRow, 'homes'>
// Hipped and plain, with a recess behind a round arch at each outer end.
const plainPair = {
  type: 'councilPlain',
  wall: buff,
  cover: tiles,
  crest: '#8a5c42',
  stackWall: stack,
  stackHigh: 1.1,
  pots: 6,
  glazing: 'top',
  porch: 'arch',
  porchSize: [1.3, 1],
  door: 0.95,
  stepColour: '#6e3c33',
  lower: [[0.67, 1.9, 3]],
  upperWindows: [[0.67, 1.8, 3]],
  gutter: '#e6e4dd',
  garden: 'fence',
  drive: 'front',
  screen: false,
} satisfies Omit<HomeRow, 'homes'>
// Rows with the bays in pairs. Two doors side by side share one tiled lean-to.
const row = {
  type: 'rowOfFour',
  cover: 'plain:#6b5a43',
  crest: '#64503f',
  hood: 'plain:#75614a',
  stackWall: stack,
  stackBand: stack,
  stackHigh: 1.1,
  pots: 4,
  gutter: '#2f3134',
  bay: { wide: 2.6, out: 0.6, splay: 'door', base: panel, apron: panel },
  upperWindows: [],
  porch: 'lean',
  porchShared: true,
  porchSize: [2.9, 0.8],
  drive: 'none',
  screen: false,
} satisfies Omit<HomeRow, 'homes'>
/** Half of the gable over the two bays at the end of a row. */
const gable: HomeChange = { gables: [{ shared: true, wide: 5.2, top: 7.35, wall: white, timber: '#33302c' }] }

export default {
  footway: 1.9,
  tarmac: true,
  // Telegraph poles and slim grey lamps stand on the west side, as in 2012.
  posts: [
    [8, 1, 52, 'lamp'],
    [9, 1, 7, 'pole'],
    [9, 1, 24, 'lamp'],
    [9, 1, 38, 'pole'],
    [9, 1, 60, 'lamp'],
  ],
  // East side, between the drives.
  parking: [
    [8, 68.2, -1.93, 4],
    [9, 10.4, -1.93, 1],
    [9, 31.9, -1.93, 6],
  ],
  homes: [
    // 38 and 36, at the corner of Sedgwick Street.
    {
      ...plainPair,
      edge: 2,
      eaves: 5.4,
      ridge: 8.1,
      depth: 7.9,
      homes: [
        ['w430376485', 'L', { wall: cream, outrigger: shed('right', 4.3), garden: 'hedge', paint: '#2d3a34' }],
        [
          'w132619140',
          'R',
          { outrigger: flat('left', 4.3), flank: 'fence', garden: 'fence', paint: '#7a2f2a' },
        ],
      ],
    },
    // 42 and 40
    {
      ...plainPair,
      edge: 2,
      eaves: 5.4,
      ridge: 8.2,
      depth: 8.3,
      homes: [
        ['w430376498', 'L', { garden: 'wall', paint: '#33465a' }],
        ['w132619138', 'R', { wall: white, garden: 'hedge', paint: '#26282a' }],
      ],
    },
    // 46 and 44
    {
      ...plainPair,
      edge: 2,
      eaves: 5.4,
      ridge: 8.1,
      depth: 8,
      homes: [
        ['w430376506', 'L', { outrigger: flat('right', 3.8), garden: 'fence', paint: '#e8e6df' }],
        ['w132619137', 'R', { outrigger: flat('left', 3.4), garden: 'wall', paint: '#3c5144' }],
      ],
    },
    // 50 and 48, set across the corner of Fairfax Road. 48 has a gable since its loft conversion.
    {
      ...plainPair,
      edge: 3,
      eaves: 5.4,
      ridge: 7.7,
      setBack: 2.4,
      depth: 7.1,
      door: 0.9,
      lower: [[0.67, 1.6, 3]],
      upperWindows: [[0.67, 1.5, 3]],
      homes: [
        [
          'w430376517',
          'L',
          {
            wall: cream,
            outrigger: { side: 'right', wide: 3, two: 3.6, one: 3, eaves: 5, ridge: 6.8, roof: 'shed' },
            garden: 'hedge',
            paint: '#26282a',
          },
        ],
        [
          'w132631595',
          'R',
          {
            roof: ['hip', 'gable'],
            outrigger: { side: 'left', wide: 2.6, two: 3.4, one: 3, eaves: 4.9, ridge: 6.8, roof: 'shed' },
            flank: 'hedge',
            garden: 'hedge',
            paint: '#5b2f2c',
          },
        ],
      ],
    },
    // 54 and 52. The hip of 54 has become a brick gable under new red-brown tiles.
    {
      ...gablePair,
      edge: 3,
      eaves: 5.6,
      ridge: 8.2,
      setBack: 2.7,
      depth: 8.15,
      gables: [{ shared: true, wide: 5.4, top: 7.75, wall: white, timber: '#2f2d2a' }],
      homes: [
        [
          'w430376525',
          'L',
          {
            stretch: [0, 0.05],
            roof: ['gable', 'hip'],
            cover: 'plain:#86604b',
            loft: ['box', 'light'],
            outrigger: [
              { side: 'left', two: 3.6, eaves: 5.4, ridge: 6 },
              { side: 'right', one: 3.3, low: 3 },
            ],
            garden: 'open',
            paint: '#26282a',
          },
        ],
        ['w132631593', 'R', { wall: white, bay: { base: white }, garden: 'hedge', paint: '#35506b' }],
      ],
    },
    // 58 and 56. A flat-topped storey fills the rear slope, with single rooms behind it.
    {
      ...plainPair,
      edge: 3,
      eaves: 5.7,
      ridge: 7.8,
      setBack: 2.6,
      depth: 7.5,
      homes: [
        [
          'w430376535',
          'L',
          {
            wall: cream,
            add: [
              { at: [0, 5.17, 7.5, 9.1], wing: 6.45 },
              { at: [0, 5.17, 9.1, 12], wing: 2.8 },
            ],
            garden: 'wall',
            paint: '#6b7f86',
          },
        ],
        [
          'w132631599',
          'R',
          {
            panels: 'render:#e9e2cc',
            add: [
              { at: [0, 5.26, 7.5, 9.1], wing: 6.45 },
              { at: [0, 5.26, 9.1, 12.4], wing: [2.6, 3.9, 'lean'] },
            ],
            garden: 'hedge',
            paint: '#26282a',
          },
        ],
      ],
    },
    // 62 and 60, both rendered. Red blocks and dark red boards in front of 62.
    {
      ...plainPair,
      edge: 3,
      eaves: 5.5,
      ridge: 8,
      setBack: 3.3,
      depth: 7.5,
      homes: [
        [
          'w430376548',
          'L',
          {
            wall: 'render:#e6e6e3',
            outrigger: [shed('right', 4.8), { side: 'left', one: 3.2, low: 2.4, lowRoof: 'lean' }],
            doorStyle: 'panel',
            paint: '#26282a',
            paving: 'block',
            garden: 'fence',
          },
        ],
        ['w132631597', 'R', { wall: cream, outrigger: flat('left', 4.4), garden: 'hedge', paint: '#26282a' }],
      ],
    },
    // 66 and 64, blue timbers. 64 is three flats now: its hip was made into a gable, and a
    // brick wing with a tile-hung storey under a flat top stands behind.
    {
      ...gablePair,
      edge: 2,
      eaves: 5.6,
      ridge: 8.4,
      setBack: 3.5,
      depth: 8.7,
      cover: 'plain:#8a6a52',
      gutter: '#3a3d42',
      porchPaint: '#2f4a63',
      gables: [{ shared: true, wide: 5.2, top: 7.9, wall: white, timber: '#2f4a63' }],
      homes: [
        [
          'w430376557',
          'L',
          {
            stretch: [0, 0.05],
            wall: cream,
            bay: { base: cream },
            outrigger: flat('left', 3.8, 2.75),
            add: [
              {
                at: [-1.9, 0, 3.6, 8.4],
                wing: { eaves: 2.1, ridge: 3.1, roof: 'lean', cover: 'slate:#4a4d52' },
              },
            ],
            garden: 'hedge',
          },
        ],
        [
          'w132631596',
          'R',
          {
            roof: ['hip', 'gable'],
            sides: 'gault:#c6b690',
            walls: { right: { lower: [[0.7, 0.5, 1, 2.1, 0.9]], upper: [[0.64, 0.7, 1]] } },
            bay: { base: white },
            loft: ['box', 'lights'],
            add: [
              { at: [0, 5.1, 8.7, 11.4], wing: { eaves: 5.5, wall: 'brick:#a9714c' } },
              {
                at: [0.15, 4.95, 7.6, 11.2],
                wing: {
                  eaves: 8.3,
                  wall: 'tile:#a9583f',
                  walls: { front: {}, left: {}, right: {}, rear: { upper: [[0.5, 2.4, 3, 7.9, 1.5]] } },
                },
              },
            ],
            garden: 'wall',
            gardenWall: 'brick:#96583f',
            drive: 'none',
            paint: '#26282a',
          },
        ],
      ],
    },
    // 70 and 68: the same bays under plain eaves. A lane passes on the left.
    {
      ...gablePair,
      edge: 2,
      eaves: 5.5,
      ridge: 7.8,
      setBack: 2.9,
      depth: 6.75,
      bay: { ...gablePair.bay, wide: 2.5 },
      porch: 'hood',
      homes: [
        [
          'w430376571',
          'L',
          { outrigger: [flat('right', 2.8, 3.1), flat('left', 2.6)], garden: 'fence', paint: '#3c5144' },
        ],
        [
          'w132631598',
          'R',
          {
            outrigger: { side: 'both', two: 2.7, one: 1.6, eaves: 5.1, ridge: 5.6 },
            garden: 'hedge',
            drive: 'none',
          },
        ],
      ],
    },
    // 82 to 72, with a gable over the bays at both ends.
    {
      ...row,
      wall: terrace,
      edge: 2,
      eaves: 5.5,
      ridge: 7.8,
      setBack: 2.95,
      depth: 6.8,
      homes: [
        [
          'w430755453',
          'L',
          {
            ...plot(6.8, 34.8, 4.61),
            ...gable,
            porchShared: false,
            porchSize: [1.4, 0.8],
            outrigger: shed('right', 3),
            garden: 'fence',
            paint: '#e8e6df',
            drive: 'front',
            paving: 'gravel',
          },
        ],
        [
          'w430755452',
          'R',
          {
            ...plot(9.9, 34.8, 4.48),
            ...gable,
            outrigger: [flat('left', 3), shed('right', 4.6)],
            garden: 'open',
            drive: 'front',
            paint: '#7a2f2a',
            paving: 'block',
          },
        ],
        [
          'w430755444',
          'L',
          {
            stretch: [0, 0.05],
            ...garden(11.4, 34.7, 4.57, 2.5, { wall: terrace }),
            outrigger: [flat('left', 2), flat('right', 5, 3)],
            garden: 'hedge',
            drive: 'front',
            paving: 'block',
            paint: '#26282a',
            bay: { base: panel, apron: 'render:#e9e1c8' },
          },
        ],
        [
          'w430755440',
          'R',
          {
            ...plot(11.9, 34.6, 4.52),
            bay: { base: terrace },
            outrigger: flat('both', 2.7),
            garden: 'open',
            drive: 'front',
            paint: '#e8e6df',
            paving: 'concrete',
          },
        ],
        [
          'w430755436',
          'L',
          {
            ...garden(9.6, 34.6, 4.57, 2.5),
            ...gable,
            outrigger: shed('right', 5),
            garden: 'wall',
            paint: '#33465a',
            bay: { base: terrace },
          },
        ],
        [
          'w132630637',
          'R',
          {
            ...garden(12, 34.4, 4.48, 3, { right: 6.8 }),
            ...gable,
            outrigger: { side: 'left', wide: 3.3, two: 4.3, one: 1, eaves: 5.05, ridge: 5.5 },
            garden: 'hedge',
            paint: '#3c5144',
          },
        ],
      ],
    },
    // 98 to 84. No gable here, and the bay tops lie under one long gutter.
    {
      ...row,
      wall: terrace,
      edge: 2,
      eaves: 5.4,
      ridge: 7.7,
      setBack: 3.1,
      depth: 7.1,
      homes: [
        [
          'w430755489',
          'L',
          { ...plot(7.1, 36.7, 4.39), outrigger: shed('right', 4.8), garden: 'fence', paint: '#26282a' },
        ],
        [
          'w430755487',
          'R',
          {
            ...plot(11.9, 36.6, 4.25),
            outrigger: flat('left', 4.8),
            garden: 'hedge',
            paint: '#e8e6df',
            drive: 'front',
            paving: 'gravel',
            bay: { base: terrace },
          },
        ],
        [
          'w430755481',
          'L',
          {
            ...garden(12.2, 36.6, 4.39, 2.5, { wall: terrace }),
            bay: { base: terrace },
            loft: ['box'],
            outrigger: flat('both', 5),
            garden: 'fence',
            paint: '#5b2f2c',
          },
        ],
        [
          'w430755477',
          'R',
          {
            ...garden(12.2, 36.5, 4.35, 2.2),
            outrigger: flat('both', 4.8),
            garden: 'wall',
            paint: '#3c5144',
            drive: 'front',
            paving: 'block',
            bay: { base: terrace },
          },
        ],
        [
          'w430755472',
          'L',
          {
            ...garden(12.1, 36.4, 4.3, 2.6),
            outrigger: flat('both', 5, 3),
            garden: 'open',
            drive: 'front',
            paint: '#26282a',
            paving: 'block',
            bay: { base: terrace, apron: 'render:#e8e0c6' },
          },
        ],
        [
          'w430755467',
          'R',
          {
            ...garden(12.1, 36.4, 4.35, 2.7, { to: 3.2, wall: terrace }),
            wall: white,
            outrigger: flat('both', 2.6),
            garden: 'picket',
            paint: '#e8e6df',
          },
        ],
        [
          'w430755462',
          'L',
          {
            ...garden(11.1, 36.3, 4.39, 2.3, { to: 3.2 }),
            ...toGround('render:#ebe2ba'),
            outrigger: flat('both', 4),
            garden: 'hedge',
            leaves: '#8d9a48',
            paint: '#33465a',
          },
        ],
        [
          'w132630636',
          'R',
          {
            ...garden(11.1, 36.2, 4.25, 2.2, { left: 1.3, deep: 4.4, right: 9.6 }),
            pipe: '#2b3f63',
            outrigger: flat('both', 2.5),
            garden: 'fence',
            paint: '#7a2f2a',
            drive: 'front',
            paving: 'concrete',
          },
        ],
      ],
    },
    // 114 to 100
    {
      ...row,
      wall: northern,
      edge: 2,
      eaves: 5.5,
      ridge: 7.7,
      setBack: 3,
      depth: 7.2,
      homes: [
        [
          'w430755212',
          'L',
          {
            ...garden(12.7, 36.6, 4.16, 2.7, { deep: 6.4, wall: northern }),
            ...gable,
            outrigger: [{ side: 'left', two: 3.4, one: 2, eaves: 5, ridge: 5.5 }, shed('right', 3)],
            garden: 'hedge',
            paint: '#26282a',
            bay: { base: northern },
          },
        ],
        [
          'w430755210',
          'R',
          {
            ...garden(10.2, 36.5, 4.25, 2.7, { wall: northern }),
            ...gable,
            outrigger: flat('both', 2.7),
            garden: 'fence',
            paint: '#e8e6df',
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w430755205',
          'L',
          {
            ...garden(10.2, 36.5, 4.2, 2.5),
            bay: { base: northern },
            outrigger: [flat('left', 3), flat('right', 4.6)],
            garden: 'open',
            drive: 'front',
            paint: '#35506b',
            paving: 'block',
          },
        ],
        [
          'w430755199',
          'R',
          {
            ...garden(11.8, 36.5, 4.16, 2.6, { wall: northern }),
            outrigger: flat('both', 4.2),
            garden: 'hedge',
            paint: '#26282a',
            drive: 'front',
            paving: 'gravel',
            bay: { base: northern, apron: 'render:#e4dfd2' },
          },
        ],
        [
          'w430755195',
          'L',
          {
            ...plot(12, 36.5, 4.2),
            ...toGround('render:#e6dcc4'),
            outrigger: [flat('left', 4.8), flat('right', 3)],
            garden: 'wall',
            paint: '#5b2f2c',
          },
        ],
        [
          'w430755190',
          'R',
          {
            ...plot(10.2, 36.5, 4.16),
            bay: { base: northern },
            outrigger: flat('both', 2.3),
            garden: 'hedge',
            paint: '#e8e6df',
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w430755184',
          'L',
          {
            ...garden(9.5, 36.5, 4.2, 2.4),
            ...gable,
            outrigger: [flat('left', 1.8, 3.2), flat('right', 3.4, 3.3)],
            garden: 'fence',
            paint: '#3c5144',
            drive: 'front',
            paving: 'concrete',
          },
        ],
        [
          'w132630633',
          'R',
          {
            ...garden(10.7, 36.5, 4.25, 2.6, { wall: northern, right: 9.8 }),
            ...gable,
            outrigger: flat('both', 2.6),
            garden: 'privet',
            paint: '#7a2f2a',
            drive: 'front',
            paving: 'block',
            bay: { base: northern },
          },
        ],
      ],
    },
    // 126 to 116. The row runs on into 128 and 130.
    {
      ...row,
      wall: orange,
      edge: 2,
      eaves: 5.7,
      ridge: 7.9,
      depth: 7.2,
      drive: 'front',
      homes: [
        [
          'w430755237',
          'L',
          {
            ...garden(11.5, 36.1, 4.35, 3),
            loft: ['box'],
            outrigger: [flat('left', 4.3), shed('right', 5)],
            garden: 'hedge',
            paving: 'block',
            paint: '#26282a',
            bay: { base: orange },
          },
        ],
        [
          'w430755235',
          'R',
          {
            ...garden(12.6, 36, 4.35, 2.6, { wall: terrace }),
            bay: { base: orange },
            outrigger: { side: 'both', two: 3.4, one: 2, eaves: 5.2, ridge: 5.7 },
            garden: 'open',
            paving: 'flags',
            paint: '#2e4f86',
          },
        ],
        [
          'w430755231',
          'L',
          {
            ...garden(12.7, 35.9, 4.39, 2.2),
            ...toGround('render:#e7dfe2'),
            loft: ['box'],
            outrigger: { side: 'both', two: 3.4, one: 2, eaves: 5.4, ridge: 5.9 },
            garden: 'fence',
            paving: 'block',
            paint: '#26282a',
          },
        ],
        [
          'w430755227',
          'R',
          {
            ...plot(12.8, 35.8, 4.35),
            ...toGround('render:#ebe0b8'),
            outrigger: [{ side: 'left', two: 4, one: 1.5, eaves: 5.5, ridge: 6 }, flat('right', 3.4)],
            garden: 'hedge',
            drive: 'none',
            paint: '#e8e6df',
          },
        ],
        [
          'w430755221',
          'L',
          {
            ...garden(12.6, 35.7, 4.35, 3.2, { deep: 7.6, wall: terrace }),
            ...gable,
            loft: ['box'],
            outrigger: { side: 'both', one: 5.3, low: 3.9, lowRoof: 'flat' },
            garden: 'hedge',
            drive: 'none',
            paint: '#5b2f2c',
          },
        ],
        [
          'w132630640',
          'R',
          {
            ...plot(12.6, 35.6, 4.35, 9.3),
            ...gable,
            wall: white,
            sides: orange,
            outrigger: [flat('left', 3.8), flat('right', 2)],
            garden: 'fence',
            paving: 'concrete',
            paint: '#33465a',
          },
        ],
      ],
    },
    // Garden buildings behind 46, 40 and 38.
    { type: 'shed', edge: 1, eaves: 2.3, ridge: 3.3, homes: [['w1387835790', 'C']] },
    { type: 'garage', wall: buff, edge: 3, eaves: 2.6, ridge: 2.6, homes: [['w1387835810', 'C']] },
    { type: 'shed', edge: 0, eaves: 2.3, ridge: 2.8, homes: [['w1387835811', 'C']] },
  ],
} satisfies StreetStudy
