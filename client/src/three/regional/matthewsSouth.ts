import type { Home, HomeChange, HomeOptions } from './homeTypes'
import { townHouse } from './matthewsRow'

// Changes to the town house of matthewsRow.ts for the southern half of St
// Matthew's Gardens: railings on the paving of places/matthewsFronts.ts, the
// houses without a lower ground floor, back gardens on the southern court and
// the wide houses 223 to 233.
type Hex = `#${string}`
type Side = 'L' | 'R'
type Patch = NonNullable<HomeOptions['patches']>[number]
type Fence = NonNullable<HomeOptions['fences']>[number]
type Piece = NonNullable<HomeOptions['add']>[number]
type Run = [from: number, to: number]
const white = '#ebe8df'
const brick = 'gault:#cbb483'
const head = 'gault:#d0b780'

/**
 * Railings `deep` metres before the wall with an end returned to it beside each door. The runs are in
 * metres from the left end.
 */
const railings = (deep: number, ...runs: Run[]): Fence[] =>
  runs.flatMap(([a, b]): Fence[] => [
    ['rail', [a, -deep], [b, -deep], 0.95],
    ['rail', [a, 0.06 - deep], [a, -0.06], 0.95],
    ['rail', [b, 0.06 - deep], [b, -0.06], 0.95],
  ])
/** Low planting at the foot of the wall where there is no lower ground floor. */
const planting = (...runs: Run[]): Fence[] =>
  runs.map(([a, b]): Fence => ['hedge', [a, -0.42], [b, -0.42], 0.38])

/**
 * Garden room behind the house: brick with white sashes under a white band and a small slate roof. The
 * real one is splayed and runs on into the sunk yard.
 */
const gardenRoom = (from: number, to: number, depth: number): Piece => ({
  at: [from, to, depth, depth + 0.65],
  wing: {
    eaves: 2.62,
    ridge: 3.15,
    roof: 'lean',
    wall: brick,
    cover: 'slate:#5d5f5e',
    trim: white,
    walls: {
      rear: {
        lower: [
          [0.27, 0.8, 1],
          [0.73, 0.8, 1],
        ],
      },
      left: {},
      right: {},
    },
  },
})

/** Back garden: boards on the left, a clipped hedge at the end, and boards on the right of the last one. */
export type Plot = { deep: number; from?: number; to?: number; last?: boolean }
const plotLines = (wide: number, depth: number, { deep, from = 0, to = wide, last }: Plot): Fence[] => {
  const [start, end] = [depth + 0.08, depth + deep]
  return [
    ['fence', [0, start], [from, end - 0.3], 1.6],
    ['hedge', [from + 0.05, end], [to - 0.05, end], 1.25],
    ...(last ? [['fence', [wide, start], [to, end - 0.3], 1.6] satisfies Fence] : []),
  ]
}

type About = {
  door?: Hex
  store?: Hex
  /** Low window heads and no railing: the houses without a lower ground floor. */
  level?: boolean
  planted?: boolean
  /** From the wall to the railing. */
  deep?: number
  plot?: Plot
  change?: HomeChange
}
/** Changes the front and the back of a town house from the shared plan. */
export function southHouse(id: string, end: Side, wide: number, about: About = {}): Home {
  const { door, store, level, planted, plot, deep = 1.02, change = {} } = about
  const depth = change.depth ?? 7.3
  const [, , plain] = townHouse(id, end, wide, { door, store, change })
  const run = (a: number, b: number): Run => (end === 'L' ? [a, b] : [wide - b, wide - a])
  const shop = wide * 0.86
  const front = level
    ? planted
      ? planting(run(0.1, 1.6), run(3.1, shop - 0.55))
      : []
    : railings(deep, run(0.07, 1.6), run(3.1, shop - 0.52))
  const [l, r] = run(wide - Math.min(2.65, wide * 0.7), wide - 0.22)
  return [
    id,
    end,
    {
      ...plain,
      ...(level && {
        lower: [[0.18, 0.95, 1, 2.3, 1.2]],
        upperWindows: [
          [0.18, 0.85, 1, 4.85, 1.35],
          [0.75, 0.85, 1, 4.85, 1.15],
        ],
      }),
      fences: [...front, ...(plot ? plotLines(wide, depth, plot) : [])],
      add: [gardenRoom(l, r, depth)],
      ...change,
    },
  ]
}

/** The house beside the middle block: one sash on each floor and no store. */
export function southNarrow(id: string, end: Side, wide: number, plot: Plot): Home {
  const [, , plain] = southHouse(id, end, wide, { plot })
  const gaps: Run[] = [end === 'L' ? [1.7, wide - 0.07] : [0.07, wide - 1.7]]
  return [
    id,
    end,
    {
      ...plain,
      door: 0.95,
      lower: [[0.66, 0.85, 1]],
      upperWindows: [[0.53, 0.8, 1, 4.85, 1.1]],
      dormers: [
        [0.29, 0.6, 2, 7.45, 0.5],
        [0.73, 0.6, 2, 7.45, 0.5],
      ],
      patches: [[0.25, 0.17, 4.3, 4.6, 'board:#e3e2dc']],
      fences: [...railings(1.02, ...gaps), ...plotLines(wide, 7.3, plot)],
    },
  ]
}

/**
 * 223 to 233 are seven metres wide and shallow. From the left: sash, front door, store, sash. No
 * photograph shows them, so the order of the openings is an estimate from the plan of the others.
 */
export function broadHouse(id: string, wide: number, { level = false } = {}): Home {
  const [sash, door, store, far] = [1, 2.45, 4.3, wide - 1.05]
  const at = (u: number) => u / wide
  const patches: Patch[] = [
    [at(store), 0.85, -0.3, 2.27, `plank:${white}`],
    [at(store), 0.97, 2.27, 2.49, head],
    [at(door), 0.45, 3.35, 5.05, 'gault:#bda878'],
    [at(door), 0.6, 3.21, 3.34, `board:${white}`],
    [at(1.88), 0.17, 4.3, 4.6, 'board:#e3e2dc'],
  ]
  return [
    id,
    'L',
    {
      door,
      paint: '#3a4046',
      patches,
      lower: level
        ? [
            [at(sash), 0.95, 1, 2.3, 1.2],
            [at(far), 0.95, 1, 2.3, 1.2],
          ]
        : [
            [at(sash), 0.85, 1],
            [at(far), 0.85, 1],
          ],
      upperWindows: [
        [at(sash), 0.85, 1],
        [at(store), 0.85, 1],
        [at(far), 0.85, 1],
      ],
      dormers: [0, 1, 2, 3].map((i): NonNullable<HomeOptions['dormers']>[number] => [
        at(sash + ((far - sash) * i) / 3),
        0.6,
        2,
        7.45,
        0.5,
      ]),
      fences: level ? [] : railings(1.02, [0.07, 1.7], [3.2, store - 0.5], [store + 0.52, wide - 0.07]),
      walls: {
        left: {},
        right: {},
        rear: {
          lower: [
            [0.2, 0.85, 1],
            [0.5, 0.85, 1],
            [0.8, 0.85, 1],
          ],
          upper: [
            [0.2, 0.85, 1],
            [0.8, 0.85, 1],
          ],
        },
      },
    },
  ]
}
