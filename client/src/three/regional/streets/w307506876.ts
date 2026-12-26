import type { HomeChange, HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Brampton Road, west side from 66 to 144, with the trees, parked cars and lamps of both
// sides down to Fairfax Road. One builder's street of the 1930s: rows of eight under one
// brown roof, white panels between the windows of tall bays, two doors under one tiled
// hood, and a broad timbered gable over the two bays at each end of every second row.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: ridges,
// hips, gables, stacks, the length and height of the rooms behind and the garages at the lane.
// Seen in photographs:
// - 114 to 118: https://www.rightmove.co.uk/properties/150292724 (2024)
// - 82: https://www.rightmove.co.uk/properties/162886328 (2025)
// - 96, 98 and part of 94: https://www.rightmove.co.uk/properties/166014953 (2026)
// - 66 to 80 from the north: https://www.geograph.org.uk/photo/6755382 (16 February 2021)
// - 120 to 128 and 144 from the south: https://www.geograph.org.uk/photo/5280977 (13 February 2017)
// Heights of hoods, panels and sills are scaled from these pictures. The fronts of 84 to 94,
// 100 to 112 and 130 to 142 are not in any of them. Their doors, gardens and gable colours
// are estimates in the manner of the street, as are the finishes of all garages.
const brick = 'gault:#b3a27c',
  cleaned = 'gault:#c2b084',
  dull = 'gault:#a29474',
  panel = 'dash:#ece9e0',
  red = 'brick:#86543e',
  white = 'render:#efeee8',
  black = '#33302c'

const house = {
  type: 'renderedRow',
  edge: 0,
  eaves: 5.5,
  ridge: 8,
  roof: 'hip',
  wall: brick,
  sides: brick,
  quoins: false,
  plinth: 'brick:#8c6655',
  cover: 'plain:#5b4b3b',
  crest: '#6a5748',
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
  // The garden walls stand 5.7 m from the axis, behind a road of 8 m and a narrow footway.
  footway: 5.7,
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
type Lot = {
  /** `gabled` is half of the brick wing which two homes share, on the side away from the door. */
  gabled?: number
  /** Flat rooms on that side, on the side of the door and across the whole house. */
  far?: Room
  near?: Room
  across?: Room
  /** Garage or shed at the lane: left, right, front, back, eaves, ridge, and its walls and roof. */
  shed?: [number, number, number, number, number, number, look?: 0 | 1 | 2 | 3]
  /** The lane runs past the free end, so the fence begins at the rear wall. */
  lane?: boolean
  /** Where the fence at the back meets the left and right side, when the lane is not square to them. */
  back?: [number, number]
}
type Home = [id: string, door: 'L' | 'R', lot: Lot, more?: HomeChange]
const looks = [
  { wall: 'gault:#c2ad84', cover: 'zinc:#8f938f' },
  { wall: 'render:#dcd8cc', cover: 'felt:#5a5856' },
  { wall: 'dash:#c3b8a2', cover: 'concrete:#7b6353' },
  { wall: 'plank:#7a6a58', cover: 'zinc:#7c857c' },
] as const
const doors = ['#5b3b2c', '#2f5a48', '#33506e', '#e6e4dc']

/** Rooms, garages and garden fences behind a row. Each home has the fence on its left. */
function row(wide: number, deep: number, back: number, homes: Home[]): HomeRow['homes'] {
  return homes.map(([id, door, lot, more = {}], i) => {
    const { gabled, far, near, across, shed } = lot
    const right = door === 'L'
    const add: NonNullable<HomeOptions['add']> = []
    const side = (away: boolean, w: number): [number, number] => (away === right ? [wide - w, wide] : [0, w])
    if (gabled)
      add.push({
        at: [...side(true, 2.3), deep, deep + gabled],
        wing: { eaves: 2.5, ridge: 3.8, roof: 'shed' },
      })
    if (far) add.push({ at: [...side(true, near ? 2.3 : 2.8), deep, deep + far[0]], wing: far[1] ?? 2.8 })
    if (near) add.push({ at: [...side(false, wide - 2.3), deep, deep + near[0]], wing: near[1] ?? 2.75 })
    if (across) add.push({ at: [0, wide, deep, deep + across[0]], wing: across[1] ?? 2.8 })
    const left = add.reduce((v, { at }) => (at[0] < 0.4 ? Math.max(v, at[3]) : v), deep)
    const [b0, b1] = lot.back ?? [back, back]
    const fences: NonNullable<HomeOptions['fences']> = []
    // A garage of this home or the next one stands on the line.
    const beside = homes[i - 1]?.[2].shed
    const stop = Math.min(
      b0,
      shed && shed[0] < 0.4 ? shed[2] : b0,
      beside && beside[1] > wide - 0.4 ? beside[2] : b0
    )
    const start = Math.max(left, homes[i - 1] ? reach(homes[i - 1], deep) : 0)
    const beyond = !i && !lot.lane
    if (beyond) fences.push(['fence', [-1.2, 1], [-1.2, stop], 1.7])
    else if (stop > start + 0.6) fences.push(['fence', [0, start + 0.1], [0, stop], 1.7])
    const level = (u: number) => b0 + ((b1 - b0) * u) / wide
    if (!shed) fences.push(['fence', [0, b0], [wide - 1.1, level(wide - 1.1)], 1.75])
    else {
      if (shed[0] > 1) fences.push(['fence', [0, b0], [shed[0] - 0.1, level(shed[0])], 1.75])
      if (shed[1] < wide - 1) fences.push(['fence', [shed[1] + 0.1, level(shed[1])], [wide, b1], 1.75])
      const [l, r, f, k, eaves, ridge, look = 0] = shed
      add.push({
        at: [l, r, f, k],
        wing: {
          eaves,
          ridge,
          roof: 'gable',
          ...looks[look],
          paint: doors[(i + look) % 4] as `#${string}`,
          walls: {
            front: { door: 0.7 },
            left: {},
            right: {},
            rear: { lower: [[0.5, Math.max(1.3, Math.min(2.4, r - l - 0.6)), 0]] },
          },
        },
      })
    }
    return [id, door, { ...more, add: [...add, ...(more.add ?? [])], fences: [...fences, ...(more.fences ?? [])] }]
  })
}
/** Length of the rooms behind a home at its right side. */
function reach([, door, { gabled = 0, far, near, across }]: Home, deep: number) {
  const beside = door === 'L' ? Math.max(gabled, far?.[0] ?? 0) : (near?.[0] ?? 0)
  return deep + Math.max(across?.[0] ?? 0, beside)
}

export default {
  // From the kerb, 4 m from the axis. Trees stand in beds between the parked cars.
  footway: 1.45,
  tarmac: true,
  posts: [
    [0, 1, 10.4, 'lamp'],
    [5, 1, 76, 'lamp'],
    [5, -1, 86.6, 'lamp'],
    [5, 1, 14, 'lamp'],
    [0, -1, 13.8, 'pole'],
    [5, -1, 11.6, 'pole'],
    [5, 1, 52, 'pole'],
    [5, -1, 103.2, 'pole'],
    [5, 1, 125.4, 'pole'],
  ],
  // At both kerbs between the beds and the drives, with a gap here and there. Both are illustrative.
  parking: [
    [0, 10.6, -2.98, 4],
    [2, 5.3, -2.98, 2],
    [4, 3.6, -2.98, 0],
    [4, 15.2, -2.98, 6],
    [5, 3.6, -2.98, 3],
    [5, 14.4, -2.98, 1],
    [5, 19.6, -2.98, 4],
    [5, 25.6, -2.98, 2],
    [5, 36.9, -2.98, 5],
    [5, 64, -2.98, 1],
    [5, 75.8, -2.98, 0],
    [5, 81, -2.98, 2],
    [5, 86.4, -2.98, 7],
    [5, 104.8, -2.98, 3],
    [5, 110.2, -2.98, 6],
    [5, 121, -2.98, 0],
    [1, 7.8, 2.98, 1],
    [4, 11.9, 2.98, 3],
    [4, 16.6, 2.98, 0],
    [5, 2.6, 2.98, 5],
    [5, 12.4, 2.98, 7],
    [5, 22, 2.98, 1],
    [5, 27.2, 2.98, 2],
    [5, 37.4, 2.98, 4],
    [5, 48.6, 2.98, 6],
    [5, 65, 2.98, 4],
    [5, 75.4, 2.98, 0],
    [5, 80.6, 2.98, 3],
    [5, 85.8, 2.98, 6],
    [5, 99.8, 2.98, 1],
    [5, 105, 2.98, 7],
    [5, 110.2, 2.98, 2],
    [5, 123, 2.98, 5],
    [5, 133.4, 2.98, 3],
  ],
  homes: [
    // 80 to 66
    {
      ...house,
      depth: 8.3,
      homes: row(4.2, 8.3, 37.4, [
        [
          'w430755450',
          'L',
          { far: [3.5], shed: [0.1, 3.2, 32, 37.4, 2, 2.5, 3] },
          { ...end('left'), ...gable('#dcd9cf'), garden: 'hedge', wall: cleaned },
        ],
        [
          'w430755442',
          'R',
          { gabled: 5.5, near: [4.2, 3], shed: [1.9, 4.15, 30.5, 37.4, 2.2, 2.9, 0] },
          { ...gable('#dcd9cf'), garden: 'wall', paint: '#33465a' },
        ],
        [
          'w430755438',
          'L',
          { far: [2, 2.6], near: [3.5], shed: [0.05, 2.2, 30.5, 37.4, 2.2, 2.9, 1] },
          { garden: 'picket', paint: '#eceae4' },
        ],
        ['w430755435', 'R', { gabled: 4 }, { garden: 'wall', paint: '#5b2f2c' }],
        ['w430755431', 'L', {}, { garden: 'hedge', paint: '#2f4a3f' }],
        [
          'w430755428',
          'R',
          { gabled: 3.1, near: [3, 2.9], shed: [0.1, 3.4, 31.5, 37.2, 2, 2.5, 1] },
          { garden: 'fence', wall: dull, paint: '#eceae4', loft: ['lights'] },
        ],
        [
          'w430755421',
          'L',
          { across: [2.7, 2.7] },
          { ...gable(), garden: 'hedge', leaves: '#7a4a3a', paint: '#26282a' },
        ],
        [
          'w132045658',
          'R',
          { across: [2.7, 2.7], shed: [0.1, 4.1, 31, 37, 2.2, 3, 2] },
          { ...end('right'), ...gable(), garden: 'hedge', paint: '#4a3527' },
        ],
      ]),
    },
    // 96 to 82
    {
      ...house,
      depth: 7.65,
      homes: row(4.42, 7.65, 32, [
        // The porch of 96 is a brick box with a hipped roof of its own.
        [
          'w430755485',
          'L',
          { far: [8, 3], shed: [0.6, 4.4, 26, 32, 2.1, 2.6, 0] },
          {
            ...end('left'),
            wall: cleaned,
            porch: 'none',
            doorStyle: 'none',
            add: [
              {
                at: [0, 1.58, -1.3, 0],
                wing: {
                  eaves: 2.45,
                  ridge: 3.1,
                  roof: 'hip',
                  wall: 'brick:#8f7158',
                  trim: '#2b2c2e',
                  paint: '#2a78c0',
                  walls: { front: { door: 0.52 }, left: {}, right: {} },
                },
              },
            ],
            garden: 'wall',
            gardenWall: 'gault:#b9a582',
            piers: 'cap',
            divider: 'picket',
            paving: 'block',
            pots: 2,
            gutter: '#2b2c2e',
          },
        ],
        [
          'w430755480',
          'R',
          { across: [7.5, 2.9], shed: [0.05, 4.4, 26, 32, 2.1, 2.9, 1] },
          { wall: cleaned, garden: 'hedge', paint: '#3b5a72' },
        ],
        [
          'w430755475',
          'L',
          { across: [3.4], shed: [0.05, 4.4, 25.5, 32, 2.2, 3, 0] },
          { garden: 'wall', paint: '#2f4a3f' },
        ],
        [
          'w430755470',
          'R',
          { gabled: 5, shed: [0.05, 4.4, 26.5, 32, 2, 2.5, 3] },
          { garden: 'picket', paint: '#eceae4' },
        ],
        [
          'w430755465',
          'L',
          {},
          { garden: 'open', drive: 'front', paving: 'gravel', paint: '#4a3527', loft: ['lights'] },
        ],
        [
          'w430755460',
          'R',
          { gabled: 3.5, shed: [2, 4.4, 27, 32, 2, 2.4, 3] },
          { garden: 'wall', wall: dull, paint: '#26384d' },
        ],
        [
          'w430755455',
          'L',
          { gabled: 3, shed: [2, 4.4, 26, 32, 2.2, 2.9, 2] },
          { garden: 'fence', divider: 'fence', paint: '#eceae4' },
        ],
        // The end wall is painted white. The garage at the lane is new.
        [
          'w132045666',
          'R',
          { gabled: 3.3, near: [3], shed: [1.8, 4.4, 25, 32, 2.4, 3.4, 1] },
          {
            ...end('right'),
            sides: white,
            garden: 'wall',
            gardenWall: 'gault:#b99f80',
            piers: 'cap',
            divider: 'fence',
            flank: 'hedge',
            paving: 'gravel',
            paint: '#2286bd',
          },
        ],
      ]),
    },
    // 112 to 98
    {
      ...house,
      depth: 7.95,
      homes: row(4.42, 7.95, 34, [
        [
          'w430755208',
          'L',
          { shed: [0.5, 4.4, 24.5, 34, 2.4, 3.2, 0] },
          { ...end('left'), ...gable(), garden: 'hedge', paint: '#eceae4' },
        ],
        [
          'w430755204',
          'R',
          { gabled: 3.2, shed: [0.05, 1.9, 24.5, 34, 2.3, 2.6, 0] },
          { ...gable(), garden: 'wall', paint: '#2f4a3f' },
        ],
        ['w430755197', 'L', { gabled: 4.7, near: [2.6, 2.9] }, { garden: 'picket', paint: '#6a2b28' }],
        ['w430755194', 'R', { gabled: 5.2 }, { garden: 'hedge', wall: dull, paint: '#eceae4' }],
        [
          'w430755188',
          'L',
          {},
          { garden: 'open', drive: 'front', paving: 'block', paint: '#33465a', loft: ['light'] },
        ],
        ['w430755183', 'R', { gabled: 4.7 }, { garden: 'fence', paint: '#4a3527' }],
        ['w430755179', 'L', {}, { ...gable('#4a3a30'), garden: 'wall', paint: '#eceae4' }],
        // White render all over, with a black gutter and a green door.
        [
          'w132045677',
          'R',
          { gabled: 3.5, near: [2.6, 2.9], shed: [1, 4.4, 26.5, 32, 2.2, 3, 2] },
          {
            ...end('right'),
            ...gable('#4a3a30'),
            wall: 'render:#ebe8de',
            sides: 'render:#ebe8de',
            bay: { apron: 'render:#ebe8de' },
            plinth: 'render:#dedbd0',
            gutter: '#2b2c2e',
            garden: 'wall',
            paint: '#7f8d62',
          },
        ],
      ]),
    },
    // 128 to 114. 118 and 120 have a tiled box across the rear slope.
    {
      ...house,
      depth: 7.75,
      homes: row(4.5, 7.75, 34.6, [
        [
          'w430755239',
          'L',
          { gabled: 3, shed: [0.2, 4.45, 29, 34.8, 2.3, 3.1, 0] },
          { ...end('left'), garden: 'hedge', paint: '#eceae4' },
        ],
        [
          'w430755236',
          'R',
          { across: [4.8, 2.9], shed: [0.05, 4.45, 28, 34.6, 2.3, 3.1, 1] },
          { garden: 'wall', paint: '#2f4a3f' },
        ],
        [
          'w430755233',
          'L',
          { across: [3, 2.9], shed: [0.05, 4.45, 27, 33.8, 2.3, 3, 0] },
          { garden: 'hedge', paint: '#2b2523', hood: 'plain:#463c34' },
        ],
        [
          'w430755229',
          'R',
          { gabled: 3.1, shed: [0.05, 4.45, 26, 32.6, 2.1, 2.7, 3] },
          { garden: 'open', drive: 'front', paving: 'concrete', paint: '#2563b0' },
        ],
        [
          'w430755225',
          'L',
          { far: [6.2, 2.7], shed: [2, 4.45, 26, 34.6, 2.2, 2.8, 2] },
          {
            garden: 'fence',
            cover: 'concrete:#58584c',
            loft: ['box', 'lights'],
            dormerWall: 'tile:#5a4238',
            paint: '#4a3527',
          },
        ],
        [
          'w430755219',
          'R',
          { far: [6.2, 2.9], shed: [0.05, 4.45, 26, 34, 2.5, 3.7, 1] },
          {
            garden: 'open',
            divider: 'hedge',
            loft: ['box', 'lights'],
            dormerWall: 'tile:#5a4238',
            paint: '#e9e7e0',
          },
        ],
        // Pale green render from side to side. Its red and green fence is in places/bramptonGardensSouth.ts.
        [
          'w430755215',
          'L',
          { far: [4.7, 2.7], shed: [1, 4.45, 31, 34.6, 2, 2.4, 3] },
          {
            coat: 'render:#dfe1d2',
            bay: { apron: 'render:#dfe1d2', base: 'render:#dfe1d2' },
            gutter: '#26392f',
            garden: 'open',
            paint: '#f0efea',
          },
        ],
        [
          'w132045681',
          'R',
          { gabled: 3.5 },
          { ...end('right'), wall: cleaned, garden: 'fence', paint: '#c7d3bb', doorStyle: 'half' },
        ],
      ]),
    },
    // 144 to 130. The lane to the garages runs past the end wall of 144 and round behind.
    {
      ...house,
      depth: 7.85,
      homes: row(4.4, 7.85, 37, [
        [
          'w430755266',
          'L',
          { gabled: 7, near: [2.1, 2.6], lane: true, back: [9.9, 23.4] },
          { ...end('left'), ...gable(), screen: false, garden: 'hedge', paint: '#eceae4' },
        ],
        [
          'w430755264',
          'R',
          { back: [28.2, 32] },
          { ...gable(), garden: 'hedge', wall: dull, paint: '#33465a' },
        ],
        [
          'w430755261',
          'L',
          { gabled: 7, near: [2.1, 2.5], back: [31.6, 34.4] },
          { garden: 'wall', paint: '#2f4a3f' },
        ],
        [
          'w430755257',
          'R',
          { gabled: 6.7, near: [3.4, 3], back: [34.4, 37] },
          { garden: 'open', drive: 'front', paving: 'block', paint: '#eceae4' },
        ],
        [
          'w430755253',
          'L',
          { far: [5.8, 2.9], near: [3.1, 2.9], shed: [0.05, 3.3, 28.5, 34.6, 2.2, 3, 0] },
          { garden: 'picket', paint: '#6a2b28', loft: ['light'] },
        ],
        [
          'w430755250',
          'R',
          { far: [8, 2.9], near: [4.2, 2.9], back: [37, 38.4] },
          { garden: 'hedge', paint: '#4a3527' },
        ],
        [
          'w430755246',
          'L',
          { gabled: 3.1, near: [4.6, 2.85], back: [38.4, 39] },
          { ...gable('#dcd9cf'), garden: 'wall', paint: '#eceae4' },
        ],
        [
          'w132045657',
          'R',
          { across: [2.8, 2.9], shed: [0.05, 4.4, 33, 39, 2.3, 3.2, 2] },
          { ...end('right'), ...gable('#dcd9cf'), garden: 'hedge', paint: '#26384d' },
        ],
      ]),
    },
  ],
} satisfies StreetStudy
