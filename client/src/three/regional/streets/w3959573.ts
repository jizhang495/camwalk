import type { HomeChange, HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Brampton Road, east side from 61 to 135, and the short piece of the road between the two back
// lanes and Fairfax Road. The west side, the kerbs, the parked cars and the trees of the long
// piece are in w307506876.ts. The houses are the same: rows of eight or six under one brown
// roof, white panels between the windows of tall bays, two doors under one tiled hood, and a
// broad timbered gable over the end pairs of every second row.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: ridges, hips,
// gables, stacks, the rooms behind, the longer end house at 123, the lean-to beside 125 and the
// garages at the lane. Seen in photographs:
// - 79 to 91, front and back: https://www.rightmove.co.uk/properties/87712341 (2026)
// - 111 with 109 and 107, front, back and garages: https://www.rightmove.co.uk/properties/151800185 (2024)
// - 131 to 135: https://www.rightmove.co.uk/properties/160884524 (2026)
// - the posts, trees and grass by Fairfax Road: https://www.geograph.org.uk/photo/5280977 (13 February 2017)
// Heights of hoods, panels and sills are scaled from these pictures. The fronts of 61 to 77, 93
// to 105 and 113 to 129 are not in any of them. Their doors, gardens and gable colours are
// estimates in the manner of the street, as are most finishes of the garages.
const brick = 'gault:#b3a27c',
  cleaned = 'gault:#c2b084',
  dull = 'gault:#a29474',
  panel = 'dash:#ece9e0',
  red = 'brick:#74483a',
  white = 'render:#efeee8',
  black = '#33302c'

const house = {
  type: 'renderedRow',
  road: 'w307506876',
  edge: 2,
  eaves: 5.5,
  ridge: 8,
  roof: 'hip',
  wall: brick,
  sides: brick,
  quoins: false,
  plinth: 'brick:#7a5448',
  cover: 'plain:#4c4138',
  crest: '#5b4c41',
  overhang: 0.28,
  bay: {
    shape: 'canted',
    splay: 'door',
    storeys: 2,
    wide: 2.1,
    out: 0.45,
    top: 'flat',
    lights: 3,
    at: 0.61,
    apron: panel,
  },
  upperWindows: [],
  door: 0.65,
  doorStyle: 'half',
  porch: 'lean',
  porchSize: [2.3, 0.75],
  porchShared: true,
  hood: 'plain:#564a3b',
  stack: 'far',
  stackWall: red,
  stackBand: red,
  stackHigh: 1.15,
  pots: 4,
  glazing: 'top',
  trim: '#f0eee6',
  gutter: '#e6e4dc',
  drive: 'none',
  screen: false,
  flatBacks: true,
} satisfies Omit<HomeRow, 'homes'>
/** One gable over both bays of a pair, level with their fronts. */
const gable = (timber: `#${string}` = black, wall: `render:#${string}` = white): HomeOptions => ({
  gables: [{ shared: true, wide: 5.4, top: 7.85, out: 0.47, wall, timber }],
  ...(timber === black && { trim: black, gutter: '#2b2c2e', porchPaint: '#f0eee6' }),
})
/** The free end of a row has a hood of its own and a boarded gate beside the house. */
const end = (side: 'left' | 'right'): HomeOptions => ({
  porchSize: [1.3, 0.75],
  screen: true,
  walls: {
    [side]:
      side === 'left'
        ? { upper: [[0.88, 0.5, 1]], lower: [[0.26, 1, 2]] }
        : { upper: [[0.12, 0.5, 1]], lower: [[0.74, 1, 2]] },
  },
})

type Room = [long: number, high?: number]
type Place = NonNullable<HomeOptions['add']>[number]
type Lot = {
  /** `gabled` is half of the brick wing which two homes share, on the side away from the door. */
  gabled?: number
  /** Flat rooms on that side, on the side of the door and across the whole house. */
  far?: Room
  near?: Room
  across?: Room
  /** Garage or shed at the lane: left, right, front, back, eaves, ridge, and its walls and roof. */
  shed?: [number, number, number, number, number, number, look?: 0 | 1 | 2 | 3 | 4]
  /** Where the fence at the back meets the left and right side. `false` leaves the end of the garden to a neighbour. */
  back?: [number, number] | false
  /** Where the fence on the left ends, if not there. */
  left?: number
  /** The survey shows a hedge on the left beyond the first few metres. */
  hedge?: boolean
}
type Home = [id: string, door: 'L' | 'R', lot: Lot, more?: HomeChange]
const looks = [
  { wall: 'gault:#c2ad84', cover: 'concrete:#6a5a4c' },
  { wall: 'render:#dcd8cc', cover: 'felt:#5a5856' },
  { wall: 'dash:#b5a692', cover: 'zinc:#7f827c' },
  { wall: 'plank:#7a6a58', cover: 'felt:#5f5a52' },
  { wall: 'gault:#b19e7a', cover: 'concrete:#53504a' },
] as const
const doors = ['#e6e4dc', '#5b3b2c', '#7d8684', '#2f5a48', '#8b8272'] as const

/** Rooms, garages and garden fences behind a row. Each home has the fence on its left. */
function row(wide: number, deep: number, back: number, homes: Home[]): HomeRow['homes'] {
  return homes.map(([id, door, lot, more = {}], i) => {
    const { gabled, far, near, across, shed } = lot
    const right = door === 'L'
    const add: Place[] = []
    const side = (away: boolean, w: number): [number, number] => (away === right ? [wide - w, wide] : [0, w])
    if (gabled)
      add.push({
        at: [...side(true, 2.3), deep, deep + gabled],
        wing: { eaves: 2.5, ridge: 3.8, roof: 'shed' },
      })
    if (far) add.push({ at: [...side(true, near ? 2.3 : 2.8), deep, deep + far[0]], wing: far[1] ?? 2.8 })
    if (near) add.push({ at: [...side(false, wide - 2.3), deep, deep + near[0]], wing: near[1] ?? 2.75 })
    if (across) add.push({ at: [0, wide, deep, deep + across[0]], wing: across[1] ?? 2.8 })
    const rooms = [...add, ...(more.add ?? [])]
    const reach = (p: (at: Place['at']) => boolean) =>
      rooms.reduce((v, { at }) => (at[2] > deep - 1 && at[2] < 20 && p(at) ? Math.max(v, at[3]) : v), deep)
    const [b0, b1] = lot.back || [back, back]
    const fences: NonNullable<HomeOptions['fences']> = []
    // A garage of this home or the next one stands on the line.
    const beside = homes[i - 1]?.[2].shed
    const stop = Math.min(
      lot.left ?? b0,
      shed && shed[0] < 0.4 ? shed[2] : b0,
      beside && beside[1] > wide - 0.4 ? beside[2] : b0
    )
    const start = Math.max(
      reach((at) => at[0] < 0.4),
      ends[i - 1] ?? 0
    )
    ends[i] = reach((at) => at[1] > wide - 0.4)
    if (!i) {
      // Boards beside the house, then a hedge down the garden.
      if (lot.back !== false)
        fences.push(
          ['fence', [-1.2, 1], [-1.2, deep + 5], 1.7],
          ['hedge', [-1.2, deep + 5.1], [-1.2, stop], 1.6]
        )
    } else if (stop > start + 0.6) {
      const turn = lot.hedge ? Math.max(start + 2, deep + 6) : stop
      fences.push(['fence', [0, start + 0.1], [0, turn], 1.7])
      if (lot.hedge) fences.push(['hedge', [0, turn + 0.1], [0, stop], 1.8])
    }
    const level = (u: number) => b0 + ((b1 - b0) * u) / wide
    const shut = lot.back !== false
    const from = i || !shut ? 0 : -1.2
    if (!shed && shut) fences.push(['fence', [from, b0], [wide - 1.1, level(wide - 1.1)], 1.75])
    if (shed) {
      if (shut && shed[0] - from > 0.7)
        fences.push(['fence', [from, b0], [shed[0] - 0.1, level(shed[0])], 1.75])
      if (shut && shed[1] < wide - 0.7)
        fences.push(['fence', [shed[1] + 0.1, level(shed[1])], [wide, b1], 1.75])
      const [l, r, f, k, eaves, ridge, look = 0] = shed
      const broad = r - l > 2.4
      add.push({
        at: [l, r, f, k],
        wing: {
          eaves,
          ridge,
          roof: 'gable',
          ...looks[look],
          paint: doors[look],
          walls: {
            front: { door: 0.7 },
            left: {},
            right: {},
            // The 0 makes it a garage door and not a window.
            rear: broad ? { lower: [[0.5, Math.min(2.4, r - l - 0.6), 0]] } : {},
          },
        },
      })
    }
    return [
      id,
      door,
      { ...more, add: [...add, ...(more.add ?? [])], fences: [...fences, ...(more.fences ?? [])] },
    ]
  })
}
/** Length of the rooms at the right side of the homes of a row, for the fence of the next one. */
const ends: number[] = []

const natural = '#a08c68'

export default {
  // As on the long piece, so that the two meet in one line.
  footway: 2.5,
  tarmac: true,
  verges: [
    [1, -1, 3.2, 8.2],
    [1, -1, 9.6, 15.4],
    [1, -1, 16.2, 19.4],
    [1, 1, 3.6, 9.2],
    [1, 1, 10.4, 15.6],
  ],
  homes: [
    // 61 and 63 end a row whose other homes are not described yet.
    {
      ...house,
      depth: 7.58,
      homes: row(4.44, 7.58, 37.6, [
        [
          'w430755411',
          'L',
          {},
          {
            porchSize: [1.3, 0.75],
            porchShared: false,
            garden: 'hedge',
            paint: '#2f4a3f',
            add: [{ at: [0.2, 4.2, 7.58, 13.3], wing: { eaves: 2.5, ridge: 3.5, roof: 'gable' } }],
          },
        ],
        [
          'w430755414',
          'R',
          { shed: [0.1, 4.3, 28, 37.4, 2.2, 2.8, 2] },
          { ...end('right'), garden: 'wall', paint: '#eceae4' },
        ],
      ]),
    },
    // 65 to 79
    {
      ...house,
      depth: 6.85,
      homes: row(4.06, 6.85, 37.4, [
        [
          'w132045660',
          'L',
          { gabled: 4.7, near: [3.6, 3], shed: [0.1, 4, 30.5, 36.6, 2.2, 2.6, 1] },
          { ...end('left'), ...gable('#4a3a30'), garden: 'hedge', paint: '#33465a' },
        ],
        [
          'w430755419',
          'R',
          { gabled: 4.7, shed: [0.1, 3.2, 30.5, 36.6, 2.2, 2.6, 2] },
          { ...gable('#4a3a30'), garden: 'wall', paint: '#eceae4' },
        ],
        [
          'w430755423',
          'L',
          { gabled: 3.1, near: [3.1, 2.7], shed: [0.05, 2.5, 30.2, 37.2, 2.2, 3.4, 4] },
          { garden: 'picket', paint: '#5b2f2c' },
        ],
        ['w430755429', 'R', { near: [1.6, 2.7] }, { garden: 'wall', paint: '#2f4a3f', wall: dull }],
        [
          'w430755433',
          'L',
          { gabled: 4.2, near: [2.6, 2.75], shed: [0.05, 2.9, 27.6, 37.2, 2.2, 3.2, 0], hedge: true },
          { garden: 'hedge', paint: '#eceae4' },
        ],
        ['w430755437', 'R', {}, { garden: 'open', divider: 'fence', paint: '#4a3527', loft: ['light'] }],
        // Dark timbers on white. A tiled box across the back of the roof and a small timbered wing.
        [
          'w430755441',
          'L',
          { near: [3, 2.9], shed: [0.05, 4, 31, 36.2, 2.2, 2.5, 1] },
          {
            ...gable(),
            garden: 'hedge',
            paint: '#26384d',
            loft: ['box'],
            dormerWall: 'tile:#4a3f3a',
            add: [
              {
                at: [1.76, 4.06, 6.85, 10.4],
                wing: { eaves: 2.5, ridge: 3.6, roof: 'gable', timber: '#33302c' },
              },
            ],
          },
        ],
        // Dark brown door, a hood on black brackets, a felted shed in the front garden and red metal
        // roofs over the rooms at the back. The shed stands a little left of its place, clear of the path.
        [
          'w430755445',
          'R',
          { shed: [0.05, 3.9, 31, 35.8, 2.2, 2.6, 3], hedge: true },
          {
            ...end('right'),
            ...gable(),
            porchPaint: '#2b2a28',
            garden: 'picket',
            divider: 'hedge',
            paint: '#3a2820',
            add: [
              {
                at: [0, 1.5, 6.85, 9.9],
                wing: {
                  eaves: 2.6,
                  ridge: 3.5,
                  roof: 'shed',
                  cover: 'zinc:#9c5d50',
                  walls: { left: {}, right: {} },
                },
              },
              {
                at: [1.5, 3.98, 6.85, 12.4],
                wing: {
                  eaves: 2.6,
                  ridge: 3.5,
                  roof: 'gable',
                  cover: 'zinc:#9c5d50',
                  walls: { rear: { lower: [[0.3, 1, 2]], door: 0.72 }, right: {} },
                },
              },
              {
                at: [0.35, 2.25, -4.6, -2.9],
                wing: {
                  eaves: 2.05,
                  ridge: 2.3,
                  roof: 'gable',
                  wall: 'plank:#6d4c38',
                  cover: 'felt:#55585a',
                  paint: '#5e4030',
                  walls: { front: {}, left: {}, right: {}, rear: { door: 0.5 } },
                },
              },
            ],
          },
        ],
      ]),
    },
    // 81 to 95
    {
      ...house,
      depth: 7.2,
      homes: row(4.39, 7.2, 36.2, [
        // Violet door. A thick clipped hedge over a low red wall, boards on concrete posts beside the path.
        [
          'w132045664',
          'L',
          { gabled: 3, near: [2.4, 2.8], shed: [0.05, 4.3, 30, 34.8, 2.3, 3, 0] },
          {
            ...end('left'),
            garden: 'privet',
            gardenWall: 'brick:#7d4c3f',
            leaves: '#6a7a42',
            paint: '#4a35a8',
            doorStyle: 'panel',
            stepColour: '#7a4038',
            hood: 'plain:#463f38',
            add: [{ at: [2.09, 4.35, 10.2, 13.8], wing: { eaves: 2.65, ridge: 2.65, wall: white } }],
            fences: [['fence', [-1.2, -4.7], [-1.2, 0.95], 1.7, '#94593a']],
          },
        ],
        // White all over in front, with a felted roof over the two doors carried by short walls.
        [
          'w430755454',
          'R',
          { across: [8.2, 2.95], shed: [0.3, 4.3, 30, 35.8, 2.3, 2.6, 1] },
          {
            coat: 'render:#e9eaea',
            sides: 'render:#e9eaea',
            bay: { apron: 'render:#e9eaea', base: 'render:#e9eaea' },
            gutter: '#2f3236',
            hood: 'felt:#3a3c3e',
            porchSize: [2.7, 0.75],
            porchFoot: 'far',
            porchBase: 'render:#e9eaea',
            porchPaint: '#e9eaea',
            garden: 'open',
            divider: 'hedge',
            fences: [['fence', [0.08, -4.9], [3.1, -4.9], 0.95, '#565d66']],
            paint: '#64766b',
            doorStyle: 'panel',
          },
        ],
        [
          'w430755457',
          'L',
          { gabled: 3.1, shed: [0.1, 4.3, 30.4, 35, 2.2, 2.5, 2] },
          {
            hood: 'felt:#3a3c3e',
            porchSize: [2.7, 0.75],
            porchFoot: 'far',
            porchBase: 'brick:#7b5a45',
            garden: 'open',
            divider: 'picket',
            fences: [
              ['picket', [1.25, -4.9], [4.3, -4.9], 0.95],
              ['picket', [4.33, -4.8], [4.33, -1.1], 0.95],
            ],
            paint: '#f0efea',
            doorStyle: 'fan',
            bins: true,
          },
        ],
        [
          'w430755463',
          'R',
          { gabled: 3.1, shed: [0.05, 3, 29.4, 34.2, 2.1, 2.4, 3] },
          {
            garden: 'open',
            divider: 'picket',
            fences: [['picket', [0.08, -4.9], [3.1, -4.9], 0.95]],
            paint: '#8a9ba6',
          },
        ],
        // Blue-grey door, a hedge down the side and a long room under a grey metal roof.
        [
          'w430755468',
          'L',
          { hedge: true },
          {
            garden: 'open',
            divider: 'hedge',
            paint: '#6f8796',
            add: [
              {
                at: [1.5, 4.37, 7.2, 12.2],
                wing: {
                  eaves: 2.4,
                  ridge: 3.7,
                  roof: 'gable',
                  cover: 'zinc:#868c91',
                  walls: { rear: { lower: [[0.5, 1.9, 3]] }, left: { door: 0.75 } },
                },
              },
            ],
          },
        ],
        [
          'w430755473',
          'R',
          { far: [3, 2.9], shed: [0.4, 2.3, 32.4, 35.4, 1.9, 2.3, 3] },
          { garden: 'wall', paint: '#eceae4', loft: ['box'], dormerWall: 'tile:#4a3f3a' },
        ],
        [
          'w430755478',
          'L',
          { far: [6.7, 2.9], shed: [0.6, 3.5, 30.6, 35, 2, 2.4, 2] },
          { garden: 'hedge', paint: '#4a3527' },
        ],
        // Two floors at the back beside the free end, with a low room behind them.
        [
          'w430755482',
          'R',
          { shed: [0.1, 3.1, 30, 34, 2, 2.3, 1] },
          {
            ...end('right'),
            garden: 'open',
            drive: 'front',
            paving: 'block',
            divider: 'fence',
            paint: '#2f4a3f',
            add: [
              { at: [0, 1.95, 7.1, 13.3], wing: 3 },
              {
                at: [1.95, 4.35, 7.1, 10.2],
                wing: { eaves: 5, ridge: 6, roof: 'hip', walls: { rear: { upper: [[0.5, 1, 2]] } } },
              },
              { at: [1.95, 4.35, 10.2, 13.7], wing: 2.75 },
            ],
          },
        ],
      ]),
    },
    // 97 to 111
    {
      ...house,
      depth: 7.8,
      homes: row(4.43, 7.8, 36.7, [
        [
          'w132045659',
          'L',
          {},
          {
            ...end('left'),
            ...gable('#dcd9cf'),
            garden: 'hedge',
            paint: '#eceae4',
            add: [{ at: [0.15, 4.4, 7.8, 15.9], wing: { eaves: 2.6, ridge: 3.6, roof: 'gable' } }],
          },
        ],
        [
          'w430755490',
          'R',
          { gabled: 7.6, shed: [0.6, 2.9, 31.6, 36, 1.9, 2.3, 3] },
          { ...gable('#dcd9cf'), garden: 'picket', paint: '#6a2b28', wall: dull },
        ],
        [
          'w430755181',
          'L',
          { gabled: 6.1, shed: [1.9, 4.35, 27.6, 30.6, 2.2, 3, 1] },
          { garden: 'wall', paint: '#26384d' },
        ],
        [
          'w430755185',
          'R',
          { across: [5.6, 2.9], shed: [0.1, 3.1, 31.2, 36.5, 2.1, 2.5, 2] },
          { garden: 'hedge', paint: '#eceae4' },
        ],
        [
          'w430755191',
          'L',
          { gabled: 4.2, near: [3.3, 2.9], shed: [1.2, 3.4, 32.2, 36.2, 1.9, 2.2, 3] },
          { garden: 'wall', paint: '#2f4a3f' },
        ],
        // 107: brick with a white panel, two roof lights at the back, a pebbled garage.
        [
          'w430755196',
          'R',
          { gabled: 5.2, shed: [0.05, 2.5, 32, 36.4, 2, 2.35, 2] },
          { garden: 'hedge', paint: '#eceae4', wall: cleaned },
        ],
        // The front of 109 is painted. Golden privet stands before it, and the door is red.
        [
          'w430755200',
          'L',
          { gabled: 3, shed: [0.1, 3.6, 30, 36.2, 2.3, 3.5, 4] },
          {
            ...gable('#f1ecdf', 'render:#dbcfb2'),
            coat: 'painted:#e9e6dc',
            garden: 'privet',
            leaves: '#9a9a3e',
            paint: '#8f2f2a',
          },
        ],
        // Number stone, brick step, two tall lights in a white door. The rooms at the back are of 1980s
        // buff brick under a hip, with a garage to match at the lane.
        [
          'w430755206',
          'R',
          { gabled: 3, shed: [0.7, 4.1, 29.6, 35.6, 2.4, 3.8, 0] },
          {
            ...end('right'),
            ...gable('#f1ecdf', 'render:#dbcfb2'),
            wall: cleaned,
            sides: cleaned,
            trim: '#f0eee6',
            hood: 'plain:#5c4a40',
            garden: 'open',
            divider: 'hedge',
            leaves: '#5f7a3c',
            flank: 'fence',
            drive: 'front',
            paving: 'gravel',
            paint: '#f2f1ec',
            doorStyle: 'tall',
            stepColour: '#7a4a3c',
            add: [
              {
                at: [2.3, 4.36, 7.7, 10.6],
                wing: {
                  eaves: 5.3,
                  ridge: 6.5,
                  roof: 'hip',
                  wall: 'gault:#c3a873',
                  walls: { rear: { upper: [[0.5, 0.95, 2]], door: 0.55 }, right: {} },
                },
              },
            ],
          },
        ],
      ]),
    },
    // 113 to 123
    {
      ...house,
      depth: 7.38,
      homes: row(4.5, 7.38, 38.6, [
        [
          'w132045662',
          'L',
          { shed: [0.7, 4.4, 33.4, 38.2, 2.2, 2.6, 2] },
          {
            ...end('left'),
            garden: 'wall',
            paint: '#33465a',
            add: [
              {
                at: [0.05, 2.6, 7.3, 10],
                wing: {
                  eaves: 5.3,
                  ridge: 6.4,
                  roof: 'hip',
                  wall: 'gault:#c3a873',
                  walls: { rear: { upper: [[0.5, 1.3, 2]] }, left: {}, right: {} },
                },
              },
              { at: [0.05, 2.6, 10, 13.1], wing: { eaves: 2.8, ridge: 2.8, walls: { left: {}, right: {} } } },
              { at: [2.6, 4.45, 7.38, 13.1], wing: { eaves: 3, ridge: 3, walls: { left: {}, right: {} } } },
            ],
          },
        ],
        ['w430755213', 'R', { far: [2, 2.4] }, { garden: 'hedge', paint: '#eceae4', loft: ['light'] }],
        [
          'w430755217',
          'L',
          { gabled: 5.6, shed: [1.3, 3.3, 33.6, 37.4, 1.9, 2.3, 3], hedge: true },
          { garden: 'hedge', paint: '#4a3527', wall: dull },
        ],
        [
          'w430755222',
          'R',
          { across: [5, 2.8], shed: [0.3, 2.4, 32.6, 37.2, 1.9, 2.3, 1], hedge: true },
          { garden: 'wall', paint: '#2f4a3f' },
        ],
        [
          'w430755228',
          'L',
          { gabled: 8, shed: [0.9, 3.6, 33.2, 38.2, 2.1, 2.5, 2] },
          { garden: 'picket', paint: '#eceae4' },
        ],
        // The survey shows the roof run on by two metres and more past the end of the map. The windows
        // of this part are an estimate. Its plot opens out behind, with a garage at the lane.
        [
          'w430755232',
          'R',
          { back: [38.6, 38.6] },
          {
            stretch: [0, 2.2],
            ...end('right'),
            screen: false,
            door: 2.85,
            bay: { at: 0.746 },
            lower: [[0.16, 1.15, 2]],
            upperWindows: [[0.16, 1.15, 2]],
            garden: 'hedge',
            drive: 'none',
            paint: '#26384d',
            add: [
              {
                at: [4.7, 9.1, 29.5, 33.8],
                wing: { eaves: 2.3, ridge: 3.6, roof: 'gable', ...looks[4], walls: { front: { door: 0.3 } } },
              },
              {
                at: [4.7, 9.1, 33.8, 38.4],
                wing: { eaves: 2.3, ridge: 2.3, ...looks[2], walls: { rear: { lower: [[0.5, 2.4, 0]] } } },
              },
            ],
            fences: [
              ['fence', [6.65, 7.7], [6.65, 29.4], 1.75],
              ['fence', [3.4, 38.6], [4.6, 38.6], 1.75],
            ],
          },
        ],
      ]),
    },
    // 125 to 135. The gardens of the first three end at that of 123, those of the others at the lane.
    {
      ...house,
      edge: 3,
      depth: 7.9,
      homes: row(4.36, 7.9, 34, [
        [
          'w132045649',
          'L',
          { back: false },
          {
            ...end('left'),
            ...gable(),
            screen: false,
            walls: { left: { upper: [[0.88, 0.5, 1]], lower: [] } },
            garden: 'wall',
            paint: '#eceae4',
            add: [
              {
                at: [-1.7, 0, 1.4, 7.3],
                wing: { eaves: 2.6, ridge: 3.9, roof: 'lean', walls: { front: { door: 0.5 }, left: {} } },
              },
            ],
            fences: [['fence', [-1.7, 7.2], [-3.3, 8.7], 1.8]],
          },
        ],
        [
          'w430755238',
          'R',
          { across: [3.1, 3], back: false, left: 21.8 },
          { ...gable(), garden: 'hedge', paint: '#2f4a3f' },
        ],
        [
          'w430755242',
          'L',
          { gabled: 5.2, near: [3.6, 2.9], back: false, left: 26.6 },
          { garden: 'open', drive: 'front', paving: 'concrete', divider: 'fence', paint: '#5b3b2c' },
        ],
        // Two roof lights in front, iron rails before the bay and a board fence before the doors.
        [
          'w430755245',
          'R',
          { gabled: 6, back: [33.6, 34.2], left: 31.2 },
          {
            garden: 'rail',
            divider: 'hedge',
            loft: ['lights'],
            paint: '#e3e4dd',
          },
        ],
        [
          'w430755249',
          'L',
          { back: [34.2, 31.2] },
          {
            ...gable(),
            porchPaint: '#2b2a28',
            garden: 'open',
            divider: 'fence',
            fences: [
              ['fence', [1.25, -4.9], [2.1, -4.9], 1, natural],
              ['picket', [2.15, -4.9], [4.3, -4.9], 0.95],
            ],
            paint: '#1f7a4c',
            doorStyle: 'half',
          },
        ],
        // Orange render from side to side, a black door with a fan light and a tall clipped hedge
        // beside the house. Beyond it the lane turns in.
        [
          'w430755252',
          'R',
          { gabled: 5.6, shed: [1.9, 4.3, 23.6, 27.6, 1.9, 2.3, 3], back: false, left: 31.1 },
          {
            ...end('right'),
            ...gable(),
            screen: false,
            wall: 'render:#c79a6c',
            sides: 'render:#c79a6c',
            bay: { apron: 'render:#c79a6c', base: 'render:#c79a6c' },
            plinth: 'render:#b98d62',
            porchPaint: '#2b2a28',
            garden: 'open',
            divider: 'hedge',
            fences: [
              ['picket', [0.08, -4.9], [3.1, -4.9], 0.95],
              ['hedge', [6.1, -4.4], [6.1, 0.7], 2.8],
              ['hedge', [6.25, 0.8], [6.25, 22.4], 2.1],
              ['fence', [6.25, 22.5], [4.4, 27.7], 1.8],
              ['fence', [0, 31.2], [4.3, 28], 1.8],
            ],
            paint: '#23272b',
            doorStyle: 'fan',
          },
        ],
      ]),
    },
  ],
} satisfies StreetStudy
