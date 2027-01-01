import type { HomeChange, HomeRow } from './homeTypes'

// Whitehill Road, D07 B423, B429 and B445. The estate repeats several
// plans. Keep each pair on one roof, including where OSM splits the pair or
// the terrace into separate outlines. Door hands follow a street observer.
//
// Eaves, ridges and changes of plan use 1 m EA last return DSM above DTM,
// P_10771, 11 December 2019. The grid puts several rows 1–2 m east of
// their mapped walls. Retain the mapped footways and shared walls. The
// four street files identify the photographed addresses. Use neighbouring
// examples for unseen joinery, gardens, doors, finishes and services.
type Front = Omit<HomeRow, 'homes'>

export const red = 'brick:#b37552:#d5a180:0.36'
export const stock = 'brick:#ad7056:#ce9d73:0.41'
export const greyTiles = 'concrete:#61574f'
export const darkTiles = 'concrete:#50433f'
export const chalk = '#efefeb'
export const paving = { garden: 'open', drive: 'full', paving: 'block' } satisfies HomeChange

// At the two junctions the front walls turn 23–27 degrees. The common
// party wall projects to different depths on the two fronts. Meet halfway
// along it, with the same absolute eaves and ridge over the sloping ground.
export function corner(depth: number, levels: [number, number]) {
  return { depth, ridgeAt: depth / 2, levels }
}

// Pairs flanking the 1930s houses. The hoods, hand of the doors and
// width of the upper stair lights differ from those in the short rows.
export const pair = {
  type: 'postWarSemi',
  wall: stock,
  cover: greyTiles,
  crest: '#66574a',
  trim: '#e5e0d6',
  gutter: '#3f3731',
  sill: '#92533c',
  overhang: 0.16,
  eaves: 5.18,
  ridge: 7.55,
  heads: [2.23, 4.79],
  tall: [1.34, 1.09],
  lower: [[0.71, 1.96, 3]],
  upperWindows: [
    [0.22, 1.19, 2],
    [0.52, 0.95, 2],
    [0.78, 1.04, 2],
  ],
  stack: 'far',
  stackHigh: 0.94,
  stackWall: 'brick:#8f5845',
  pots: 1,
  door: 1.47,
  porch: 'lean',
  porchSize: [1.68, 0.85],
  porchPaint: chalk,
  hood: 'concrete:#534d47',
  garden: 'open',
  gardenWall: red,
  sideLight: false,
  drive: 'front',
  paving: 'block',
} satisfies Front

// Four homes between end chimneys. The middle stack belongs to the
// shared wall opposite the two entrances, and each hood covers two doors.
export const terrace = {
  ...pair,
  cover: darkTiles,
  wall: red,
  ridge: 7.46,
  lower: [[0.64, 2.14, 3]],
  upperWindows: [
    [0.17, 0.99, 2],
    [0.64, 2.08, 3],
  ],
  door: 1.04,
  porch: 'hood',
  porchShared: true,
  porchSize: [3.93, 0.86],
  hood: '#796353',
  stackIn: 0.31,
  stackLong: 0.87,
  screen: false,
  drive: 'none',
  paving: 'concrete',
} satisfies Front

// Wider pair with a central entrance and a two-light window on each
// side. The door to No. 45 stands within a later glazed porch.
export const broad = {
  ...pair,
  door: 4.5,
  porch: 'hood',
  lower: [
    [0.19, 1.46, 2],
    [0.8, 1.56, 2],
  ],
  upperWindows: [
    [0.19, 1.53, 2],
    [0.53, 0.94, 2],
    [0.83, 1.02, 2],
  ],
  drive: 'side',
  garden: 'wall',
} satisfies Front

// A longer plan in the projecting half turns its ridge through 90 degrees.
// A plain wall to the street has the entrance in the return.
export const projecting = {
  ...pair,
  ridges: 'across',
  ridge: 8.04,
  stack: 'none',
  doorStyle: 'none',
  porch: 'none',
  lower: [[0.49, 2.09, 3, 2.32, 1.56]],
  upperWindows: [[0.49, 2.05, 3]],
  drive: 'side',
} satisfies Front

export const inset = {
  ...pair,
  ridge: 7.31,
  door: 2.85,
  porch: 'gable',
  porchFace: 'board:#e9e9e6',
  lower: [
    [0.18, 0.82, 1],
    [0.76, 1.08, 2],
  ],
  upperWindows: [[0.46, 0.93, 2]],
  stack: 'middle',
  garden: 'fence',
  drive: 'none',
} satisfies Front

// The gabled hoods and three windows of each upper flat continue
// along the southern side of the road. See 124 and 140a.
export const flats = {
  ...pair,
  door: 1.79,
  glazing: 'top',
  porch: 'gable',
  porchFoot: 'posts',
  porchSize: [1.67, 0.84],
  porchFace: 'board:#f1f0eb',
  lower: [
    [0.51, 0.59, 1, 2.2, 1.06],
    [0.81, 1.57, 3, 2.23, 1.08],
  ],
  upperWindows: [
    [0.24, 0.57, 1],
    [0.51, 0.57, 1],
    [0.81, 1.56, 3],
  ],
  drive: 'none',
  paving: 'concrete',
  screen: false,
} satisfies Front

// Original brick stores seen between the pairs. Keep the passage or gate
// clear. Some have no window in the street wall.
export function store(left: number, right: number, behind = 0, glazed = true): NonNullable<HomeChange['add']> {
  return [
    {
      at: [left, right, behind, behind + 3.12],
      wing: {
        eaves: 2.56,
        roof: 'flat',
        wall: red,
        cover: 'felt:#43403d',
        trim: '#433f3b',
        walls: {
          front: glazed ? { lower: [[0.5, 0.8, 1, 2.25, 1.05]] } : {},
          left: {},
          right: {},
          rear: { door: 0.5 },
        },
      },
    },
  ]
}
