import type { HomeOptions } from './homeTypes'

// The houses of about 1980 behind Brackyn Road and in the loop of Corrie Road
// are one build: smooth orange-buff brick, low dark roofs, black gutters and
// plain white casements. Two forms are photographed. Both keep a brick store
// beside the front door under one steep tiled lean-to. Navigation reads this
// file too, so it holds data only.
export const estateBrick = 'gault:#ae8060'
export const estateRoof = 'pantile:#5f534b'
export const councilBrick = 'brick:#8c6652'
export const councilRoof = 'plain:#6c5b4e'
const porchTile = 'plain:#655548'
const dark = '#2b2826'
const white = '#e8e6de'

type Pieces = NonNullable<HomeOptions['add']>
type Fences = NonNullable<HomeOptions['fences']>

/**
 * Store and lean-to in front of a house. The store starts at `left` and the open part runs on to its
 * right over the front door, up to a white post at the corner. The store has its door in there.
 */
export function porch(left: number, reach = 2.4, store = 1.1): Pieces {
  const [eaves, ridge, front] = [2.12, 3.1, -1]
  const shell = { eaves, ridge, roof: 'lean', cover: porchTile } as const
  const plain = { front: {}, left: {}, right: { lower: [[0.5, 0.72, 0] satisfies [number, number, number]] } }
  const right = left + reach
  return [
    { at: [left, left + store, front, 0], wing: { ...shell, wall: estateBrick, paint: white, walls: plain } },
    { at: [left + store, right, front, 0], wing: { ...shell, open: 2.08 } },
    {
      at: [right - 0.12, right - 0.05, front + 0.05, front + 0.12],
      wing: { eaves: 2.08, wall: 'render:#e6e4dc', trim: '#e6e4dc' },
    },
  ]
}

/** What all of them share. The plan comes from one of the three below. */
const estate: HomeOptions = {
  roof: 'gable',
  cover: estateRoof,
  wall: estateBrick,
  trim: dark,
  gutter: dark,
  pipe: dark,
  frame: '#eceae4',
  sill: '#8a6a50',
  tall: [1.2, 1.05],
  heads: [2.12, 4.92],
  doorStyle: 'fan',
  paint: white,
  walls: { left: {}, right: {} },
  garden: 'open',
  drive: 'none',
  paving: 'flags',
}

/** Store at the left corner, then the door, one window beside them and one wide one upstairs. */
export const storeFirst = (wide: number): HomeOptions => ({
  ...estate,
  door: 1.74,
  lower: [[1 - 0.95 / wide, 1.3, 2]],
  upperWindows: [[0.67, 1.5, 3]],
  add: porch(0.08, 2.3),
})

/** Door in the right corner with the store on its left, and two windows upstairs. */
export const storeInside = (wide: number): HomeOptions => ({
  ...estate,
  door: 0.68,
  lower: [[(wide / 2 + 1.21) / wide, Math.min(1.5, wide - 2.92), 2]],
  upperWindows: [
    [0.24, 0.95, 2],
    [0.73, 1.45, 3],
  ],
  add: porch(wide - 2.42),
})

/**
 * A quarter of a block of four one-bedroom houses, back to back under one hipped roof. The slope
 * of each front climbs to the wall between the backs and the next front carries it down again.
 */
export const quarter = (wide: number, deep: number): HomeOptions => ({
  ...estate,
  eaves: 5.1,
  ridge: 7.3,
  roof: 'hip',
  depth: deep,
  ridgeAt: deep - 0.06,
  rearEaves: 7.28,
  door: wide - 2.07,
  lower: [
    [(wide - 4.55) / wide, 1, 2],
    [(wide - 0.84) / wide, 1.08, 2],
  ],
  upperWindows: [
    [(wide - 4.4) / wide, 1.15, 2],
    [(wide - 1.2) / wide, 1.6, 3],
  ],
  walls: {
    left: { lower: [[0.38, 1.55, 2]], upper: [[0.38, 1.55, 2]] },
    right: { lower: [[0.62, 1.55, 2]], upper: [[0.62, 1.55, 2]] },
  },
  add: porch(wide - 3.72, 2.18),
})

/** One of a pair of council blocks of about 1957, each with two flats, a stack and two doors. */
export const councilFlats: HomeOptions = {
  roof: 'gable',
  cover: councilRoof,
  crest: '#74503f',
  wall: councilBrick,
  trim: '#dcd9cf',
  gutter: '#3a3633',
  pipe: '#3a3633',
  frame: '#eceae4',
  sill: '#b9a994',
  glazing: 'mixed',
  tall: [1.2, 1.1],
  porch: 'hood',
  hood: '#c9c5ba',
  doorStyle: 'half',
  paint: '#dedcd3',
  door: 0.85,
  lower: [[0.64, 1.75, 3]],
  upperWindows: [
    [0.2, 0.95, 2],
    [0.66, 1.65, 3],
  ],
  walls: { left: {}, right: {} },
  stackWall: councilBrick,
  pots: 1,
  stackLong: 0.6,
  stackHigh: 1.05,
  screen: false,
}

const boards = ['#9b8870', '#8d7d69', '#a5917a', '#94866f'] as const
/**
 * Board fences around a back garden, `from` the rear wall `to` its end. Each house of a row owns
 * the fence on its right and the first one also that on its left. The survey is too coarse for
 * fences, so where they stand follows the depth of the gardens.
 */
export function yard(wide: number, from: number, to: number, first = false, tone = 0): Fences {
  const colour = boards[tone % boards.length]
  const lines: Fences = [
    ['fence', [wide, from], [wide, to], 1.7, colour],
    ['fence', [0, to], [wide, to], 1.7, colour],
  ]
  if (first) lines.push(['fence', [0, from], [0, to], 1.7, colour])
  return lines
}
