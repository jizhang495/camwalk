import type { HomeChange, HomeOptions, WallPlan, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Suez Road, Romsey Town, from Marmora Road to the closed junction with Hobart
// Road: the long council rows 51 to 105 and 52 to 106, and round the corner 104 to
// 114 Hobart Road. The first tenants of 78 came in 1927:
// https://capturingcambridge.org/romsey/suez-road/78-suez-road/
//
// Measured: eaves, ridge, hips, stacks, box lofts, every room and shed behind the
// houses and beside their ends, the hedges and cars in the front gardens and the
// line of the footway come from the Environment Agency 1 m height survey flown on 11
// December 2019. The map draws these rows about 2 m away from their surveyed roofs.
// Each row was fitted to its roof first, so that rooms and hedges belong to the
// right house. The mapped place is kept.
//
// John Sutton, 11 October 2017, looking north from about 81:
// https://www.geograph.org.uk/photo/5566334
// The three stacks fix the row 67–77. Its dark eaves, red pots, pale pointing,
// white porches and the fences by the numbered bins are visible in this view.
//
// Seen, not in this stretch but in the same rows round the corner:
// - brick, tiles, stacks with a red cap and four or five red pots, doors in pairs with a
//   light over them, bays in pairs under one dark hood, the black pipe between them,
//   the one small window high in the end wall:
//   https://www.geograph.org.uk/photo/7549252 (July 2023)
// - a row of ten in 1953, clipped hedges in front, the outer doors at the ends:
//   https://capturingcambridge.org/coleridge/st-martin/
// - tarmac footways, the brick and the parked cars in Hobart Road:
//   https://www.geograph.org.uk/photo/6227979 (August 2019)
//
// Behind the houses the survey shows the lines between the gardens as low strips, up to
// the back lane on the east side and about 25 m deep on the west side. That they are
// boarded fences 1.6 m high with a gate to the lane is an estimate.
//
// Estimated: door colours, what the drives are paved with, whether a low edge is a
// fence, a paling or a wall away from the photographed fronts, the porch sizes
// and the places of poles, lamps and cars at the kerb.

// The same build as in w4196808.ts. Homes run L, R, L, R from the left end, which puts
// a stack and a pair of bays on every other party wall.
const council: HomeChange = {
  cover: 'concrete:#4d4039',
  bay: { wide: 2.35, at: 0.67 },
  upperWindows: [
    [0.19, 0.98, 2],
    [0.67, 1.16, 2],
  ],
  pipes: 'stack',
  stackBand: 'brick:#a8573f',
  eaves: 5.4,
  ridge: 8.4,
  depth: 8.2,
}
// One small window near the back is all these flanks have.
const flank = {
  left: { left: { upper: [[0.14, 0.5, 1]] } },
  right: { right: { upper: [[0.86, 0.5, 1]] } },
} satisfies Record<string, { left?: WallPlan; right?: WallPlan }>

type Piece = NonNullable<HomeOptions['add']>[number]
type Fence = NonNullable<HomeOptions['fences']>[number]
/** Room behind or beside the house: left, right, front and back, then the wing. */
const room = (left: number, right: number, front: number, back: number, wing: Wing): Piece => ({
  at: [left, right, front, back],
  wing,
})
/** Flat brick room on the left of an end house, lit from the front with a door to the back. */
const side = (left: number, front: number, back: number, high: number): Piece =>
  room(left, 0, front, back, {
    eaves: high,
    walls: { front: { lower: [[0.5, 1.1, 2]] }, left: {}, right: {}, rear: { door: 0.5 } },
  })
/**
 * Boarded shed in the back garden with its door towards the house. Heights count from the floor
 * of the house. Where the garden rises behind it, add the rise.
 */
const shed = (
  left: number,
  right: number,
  front: number,
  back: number,
  high = 2.3,
  wall = '#7d6a52'
): Piece => ({
  at: [left, right, front, back],
  wing: {
    eaves: high - 0.35,
    ridge: high + 0.1,
    roof: 'gable',
    wall: `plank:${wall as `#${string}`}`,
    cover: 'felt:#57534f',
    walls: { front: { lower: [[0.5, 0.85]] }, left: {}, right: {}, rear: {} },
  },
})
/** Flat outbuilding of brick or block. */
const store = (left: number, right: number, front: number, back: number, high: number): Piece => ({
  at: [left, right, front, back],
  wing: {
    eaves: high,
    wall: 'gault:#b3a078',
    cover: 'felt:#6b655e',
    trim: '#8b867c',
    walls: { front: { door: 0.3, lower: [[0.7, 1.1, 2]] }, left: {}, right: {}, rear: {} },
  },
})
/** Boards between the back gardens. Where a mapped path crosses, the kit ends them before it. */
const back = (deep: number, gate: 'right' | 'none' = 'none') =>
  ({ deep, kind: 'fence', high: 1.6, gate }) as const
/** Hedge along the party line from the footway to the bays. */
const hedge = (u: number, from: number, high: number, to = -1.1): Fence => ['hedge', [u, -from], [u, to], high]
const boards = (u: number, from: number, high: number): Fence => ['fence', [u, -from], [u, -0.9], high]

export default {
  // Hedges and garden walls stand 6.2 to 6.5 m from the axis on both sides. The drawn
  // carriageway is 2 m narrower than the real one, so the footways take the rest.
  footway: 3,
  tarmac: true,
  // Patched, warm grey tarmac on the east side. The small blocks are on the drive.
  walks: [[3, 1, 'asphalt:#b5a47d']],
  // The survey has a car at the kerb by every second or third house. These stand between
  // the drives, and none opposite another, so that routes find a way between them.
  parking: [
    [3, 8.9, -1.9, 2],
    [3, 21, 1.9, 5],
    [3, 31.9, -1.88, 0],
    [3, 46.6, 1.92, 3],
    [3, 58.2, -1.9, 6],
    [3, 69.2, 1.9, 1],
    [3, 85.8, -1.92, 4],
    [3, 96.4, 1.9, 0],
    [3, 107.9, 1.88, 2],
    [3, 134.5, 1.92, 5],
    [3, 145.8, -1.9, 1],
    [3, 157.6, -1.92, 3],
  ],
  posts: [
    [3, 1, 33, 'lamp'],
    [3, -1, 39.5, 'pole'],
    [3, -1, 77.6, 'lamp'],
    [3, 1, 86.3, 'pole'],
    [3, -1, 115.2, 'lamp'],
    [3, 1, 121.9, 'pole'],
    [3, -1, 165.5, 'lamp'],
  ],
  homes: [
    // West side, from the junction with Hobart Road to Marmora Road.
    // 106 to 92. A flat brick room fills the side of 106.
    {
      type: 'councilRow',
      ...council,
      yard: back(20),
      edge: 0,
      homes: [
        [
          'w430376231',
          'L',
          {
            garden: 'hedge',
            footway: 6.4,
            drive: 'none',
            walls: flank.left,
            add: [side(-2.3, 0.9, 8.2, 2.9), shed(1.1, 5.1, 19, 22.4, 2.75)],
          },
        ],
        [
          'w430376229',
          'R',
          {
            garden: 'open',
            drive: 'front',
            fences: [hedge(0.3, 5.5, 1.8)],
            add: [room(0.5, 5.6, 8.2, 11.3, [2.5, 3.1])],
          },
        ],
        ['w430376227', 'L', { garden: 'hedge', drive: 'front', add: [room(0, 5.4, 8.2, 10.9, 2.7)] }],
        [
          'w430376224',
          'R',
          { garden: 'fence', drive: 'front', divider: 'hedge', add: [room(0.1, 5.3, 8.2, 11.6, 2.8)] },
        ],
        ['w430376645', 'L', { garden: 'picket', drive: 'none' }],
        [
          'w430376641',
          'R',
          {
            garden: 'open',
            drive: 'front',
            fences: [hedge(0.3, 5.5, 1.3)],
            yard: back(24),
            add: [shed(0.8, 4.8, 26, 30.8, 3.25, '#6d5f50')],
          },
        ],
        ['w430376637', 'L', { garden: 'open', drive: 'front', add: [room(0.1, 3.9, 8.2, 10.4, [2.5, 3.2])] }],
        ['w172639998', 'R', { garden: 'fence', drive: 'front', walls: flank.right }],
      ],
    },
    // 90 to 80. From here to 78 and 67 the rows stand 3 m further back.
    {
      type: 'councilRow',
      ...council,
      yard: back(25),
      edge: 0,
      homes: [
        [
          'w430376629',
          'L',
          { garden: 'open', drive: 'front', walls: flank.left, add: [shed(-1.4, 1.9, 11.6, 15.2, 2.5)] },
        ],
        ['w430376618', 'R', { garden: 'open', drive: 'front', fences: [hedge(0.3, 5.5, 0.95)] }],
        ['w430376615', 'L', { garden: 'hedge', drive: 'front' }],
        [
          'w430376612',
          'R',
          { garden: 'fence', drive: 'front', divider: 'hedge', add: [room(0.1, 5.1, 8.2, 11, [2.5, 3.3])] },
        ],
        ['w430376607', 'L', { garden: 'hedge', drive: 'none' }],
        // A tall hedge closes this garden on the left and round to its gate.
        [
          'w172639987',
          'R',
          {
            garden: 'open',
            drive: 'front',
            walls: flank.right,
            fences: [hedge(0.36, 8.6, 2.5), ['hedge', [0.8, -8.3], [2.1, -8.3], 2.5]],
            add: [shed(0.2, 2.5, 12, 15.8, 2.6)],
          },
        ],
      ],
    },
    // 78 to 68. Two lofts side by side.
    {
      type: 'councilRow',
      ...council,
      yard: back(25),
      edge: 0,
      homes: [
        ['w430376597', 'L', { garden: 'fence', drive: 'front', walls: flank.left }],
        ['w430376591', 'R', { garden: 'hedge', drive: 'none', loft: ['box'] }],
        [
          'w430376585',
          'L',
          {
            garden: 'open',
            drive: 'front',
            loft: ['box'],
            fences: [boards(0.05, 8.5, 1.2)],
            add: [room(0, 4.7, 8.2, 11.5, 2.9)],
          },
        ],
        ['w430376577', 'R', { garden: 'hedge', drive: 'front', add: [shed(0.3, 3.9, 11.2, 15.4)] }],
        ['w430376573', 'L', { garden: 'open', drive: 'full', add: [room(0.2, 3.1, 8.2, 10.5, [2.4, 3])] }],
        [
          'w172639996',
          'R',
          {
            garden: 'fence',
            drive: 'front',
            walls: flank.right,
            add: [room(5.6, 6.7, 1.4, 7.7, [2.2, 2.8, 'lean'])],
          },
        ],
      ],
    },
    // 66 to 52. The last house has rooms on two floors behind and a lean-to down its side.
    {
      type: 'councilRow',
      ...council,
      yard: back(25),
      edge: 0,
      homes: [
        [
          'w430376559',
          'L',
          { garden: 'open', drive: 'full', walls: flank.left, add: [room(1.2, 4.8, 8.2, 10.4, [2.1, 2.7])] },
        ],
        ['w430376553', 'R', { garden: 'picket', drive: 'front', add: [room(0.7, 5, 8.2, 11.2, [2.6, 3.4])] }],
        ['w430376550', 'L', { garden: 'open', drive: 'front', fences: [boards(0.05, 5.6, 1)] }],
        ['w430376545', 'R', { garden: 'open', drive: 'front', fences: [hedge(0.3, 5.5, 0.9)] }],
        [
          'w430376537',
          'L',
          { garden: 'hedge', drive: 'front', loft: ['box'], add: [room(0.6, 4.8, 8.2, 14.4, 3.2)] },
        ],
        ['w430376532', 'R', { garden: 'hedge', drive: 'front', add: [room(0.6, 5.1, 8.2, 14.8, [2.2, 3.1])] }],
        ['w430376527', 'L', { garden: 'open', drive: 'front', add: [store(1.9, 5.2, 25.4, 31.4, 2.6)] }],
        [
          'w172639995',
          'R',
          {
            yard: back(26),
            garden: 'open',
            drive: 'front',
            flank: 'hedge',
            walls: flank.right,
            fences: [hedge(0.3, 5.5, 1.3)],
            add: [
              room(5.6, 7.7, 0.5, 8.2, [2.4, 3.9, 'lean']),
              room(3.4, 6.4, 8.2, 12, [4.6, 5.7, 'hip']),
              store(0.4, 4.8, 28.2, 32.8, 2.7),
            ],
          },
        ],
      ],
    },

    // East side, from Marmora Road to the junction.
    // 51 to 65. The mapped path to the back lane runs close to the end wall of 65, so the
    // low part which the survey shows there is left out.
    {
      type: 'councilRow',
      ...council,
      yard: back(34, 'right'),
      edge: 2,
      homes: [
        [
          'w172639997',
          'L',
          { garden: 'open', drive: 'full', walls: flank.left, add: [shed(-3.4, 0.6, 9.2, 11.8, 2.2)] },
        ],
        [
          'w430376523',
          'R',
          {
            garden: 'picket',
            drive: 'front',
            divider: 'hedge',
            add: [room(2.1, 4.6, 8.2, 11, 2.5), shed(1.3, 3, 26, 29.3, 2.2)],
          },
        ],
        ['w430376529', 'L', { garden: 'fence', drive: 'front' }],
        ['w430376534', 'R', { garden: 'open', drive: 'full' }],
        ['w430376539', 'L', { garden: 'open', drive: 'front', fences: [boards(0.05, 5.6, 1.2)] }],
        ['w430376546', 'R', { garden: 'open', drive: 'front', fences: [hedge(0.3, 5.5, 0.9)] }],
        ['w430376552', 'L', { garden: 'open', drive: 'full' }],
        ['w430376555', 'R', { garden: 'open', drive: 'front', walls: flank.right }],
      ],
    },
    // 67 to 77. A long flat store behind 75 opens on to the back lane.
    {
      type: 'councilRow',
      ...council,
      wall: 'gault:#c6b48e:#dfd2b8:0.78',
      cover: 'concrete:#503b2e',
      gutter: '#312e29',
      trim: '#494139',
      potColour: '#ac4e33',
      yard: back(34, 'right'),
      edge: 2,
      homes: [
        [
          'w172639994',
          'L',
          {
            garden: 'open',
            drive: 'front',
            walls: flank.left,
            add: [shed(-1.3, 1.4, 16.2, 21.8, 2.2), shed(2.7, 5.2, 16.8, 20, 2.2, '#6a6353')],
          },
        ],
        ['w430376564', 'R', { garden: 'open', drive: 'front', add: [room(0.7, 5.3, 8.2, 10.9, 2.8)] }],
        ['w430376575', 'L', { garden: 'hedge', drive: 'front' }],
        [
          'w430376582',
          'R',
          {
            garden: 'fence',
            drive: 'front',
            // Centre the porch under the upper light, clear of the boards at 75.
            door: 1.08,
            porch: 'glazed',
            porchPaint: '#f2f1ea',
            paint: '#e9e8e1',
          },
        ],
        [
          'w430376588',
          'L',
          {
            porch: 'gable',
            porchSize: [1.7, 1.35],
            porchFoot: 'near',
            porchBase: 'gault:#c8a374:#d9c6a8:0.8',
            porchPaint: '#f2f1ea',
            paint: '#e9e8e1',
            garden: 'open',
            drive: 'front',
            fences: [boards(0.05, 8.5, 1)],
            add: [store(0.2, 4.4, 23.6, 32.6, 2.9)],
          },
        ],
        [
          'w430376594',
          'R',
          {
            paint: '#eeeae1',
            garden: 'open',
            drive: 'front',
            leaves: '#57763b',
            fences: [hedge(0.3, 8.5, 0.92), ['hedge', [0.54, -8.5], [3.32, -8.5], 1.03]],
            walls: flank.right,
          },
        ],
      ],
    },
    // 79 to 89. The path to the back lane touches the end wall of 89.
    {
      type: 'councilRow',
      ...council,
      yard: back(34, 'right'),
      edge: 2,
      homes: [
        [
          'w172639993',
          'L',
          { garden: 'beds', drive: 'front', divider: 'picket', dividerHigh: 0.76, walls: flank.left },
        ],
        [
          'w430376604',
          'R',
          {
            // The 3 m drive starts at 2.58 m. The bins have their own pad behind the boards.
            garden: 'open',
            drive: 'front',
            paving: 'block',
            bins: false,
            fences: [
              ['picket', [0.08, -8.61], [0.08, -4.1], 0.81],
              ['fence', [0.04, -8.66], [2.49, -8.66], 0.86, '#d2c5a9'],
            ],
          },
        ],
        ['w430376609', 'L', { garden: 'open', drive: 'front', fences: [boards(0.05, 8.5, 0.95)] }],
        ['w430376613', 'R', { garden: 'open', drive: 'front', fences: [hedge(0.3, 8.5, 1.5)] }],
        ['w430376617', 'L', { garden: 'hedge', drive: 'none', add: [room(0, 4.8, 8.2, 10.7, 2.7)] }],
        [
          'w430376620',
          'R',
          {
            garden: 'fence',
            drive: 'front',
            divider: 'hedge',
            walls: flank.right,
            add: [
              room(2.1, 4.9, 8.2, 13.2, 3.4),
              store(0.1, 3, 14.6, 18.8, 2.4),
              store(0.1, 2, 20.2, 25.2, 2.7),
              store(0.2, 4.9, 26.6, 30.6, 2.8),
            ],
          },
        ],
      ],
    },
    // 91 to 105.
    {
      type: 'councilRow',
      ...council,
      yard: back(34, 'right'),
      edge: 2,
      homes: [
        [
          'w172639989',
          'L',
          {
            garden: 'open',
            drive: 'front',
            // The store at the lane closes the end of this garden.
            yard: false,
            fences: [
              ['fence', [0.05, 8.3], [0.05, 26.9], 1.6],
              ['fence', [5.68, 8.5], [5.68, 32.5], 1.6],
            ],
            walls: flank.left,
            add: [room(0.6, 2.8, 8.2, 10.6, [2.4, 3.4]), store(0.5, 5.2, 27, 32.6, 2.8)],
          },
        ],
        ['w430376633', 'R', { garden: 'open', drive: 'full' }],
        ['w430376639', 'L', { garden: 'fence', drive: 'none' }],
        ['w430376643', 'R', { garden: 'open', drive: 'front', fences: [hedge(0.3, 5.5, 1.7)] }],
        ['w430376647', 'L', { garden: 'open', drive: 'front' }],
        ['w430376225', 'R', { garden: 'hedge', drive: 'none', add: [shed(0.2, 2.2, 17.4, 20, 2.2)] }],
        ['w430376228', 'L', { garden: 'picket', drive: 'front' }],
        ['w430376230', 'R', { garden: 'hedge', footway: 6.4, drive: 'none', walls: flank.right }],
      ],
    },

    // Hobart Road, north side of the bend: 114 to 108. The mapped path west of 114 stays open.
    {
      type: 'councilRow',
      ...council,
      yard: back(20),
      road: 'w4196808',
      edge: 3,
      homes: [
        ['w430376240', 'L', { garden: 'open', drive: 'full', walls: flank.left }],
        ['w430376239', 'R', { garden: 'open', drive: 'front', add: [room(0.5, 5.7, 8.2, 11.2, 2.9)] }],
        [
          'w430376237',
          'L',
          { garden: 'open', drive: 'front', loft: ['box'], add: [room(0, 4.8, 8.2, 12.8, 3.2)] },
        ],
        ['w172640757', 'R', { garden: 'fence', drive: 'front', walls: flank.right }],
      ],
    },
    // 106 and 104, a pair set across the corner. A flat room fills the side of 106.
    {
      type: 'councilRow',
      ...council,
      road: 'w4196808',
      edge: 0,
      depth: 8.4,
      homes: [
        // The road bends away in front of this one.
        [
          'w172640766',
          'L',
          {
            garden: 'hedge',
            drive: 'none',
            plot: 8.2,
            walls: flank.left,
            add: [side(-3, 0.9, 7.4, 3.3)],
          },
        ],
        [
          'w172640762',
          'R',
          { garden: 'open', drive: 'front', walls: flank.right, fences: [hedge(0.3, 8, 1.7)] },
        ],
      ],
    },
  ],
} satisfies StreetStudy
