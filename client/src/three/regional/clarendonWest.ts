import type { Feature } from '../../geo'
import { opening, panel } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { backs, brown, coat, hipEnd, rear, stacks, wide, type Stack } from './clarendonParts'
import {
  buff,
  front,
  gault,
  gutter,
  mixed,
  red,
  ridgeTiles,
  roof,
  slates,
  smoke,
  type Entry,
  type House,
  type Light,
  type Look,
  type Plan,
  type Section,
} from './earlStreetParts'
import { streetPlate } from './emmanuelRoadParts'
import { houseSash } from './jesusLaneHouses'
import { brick, door, downpipe, onFront } from './parkerParts'
import { slope } from './wesleyCourt'

// 23 to 34 Clarendon Street, the west side on both sides of Earl Street.
// https://www.geograph.org.uk/photo/710722 and 710728 (22 February 2008), 23 to 27
// https://www.geograph.org.uk/photo/710726 (22 February 2008), the side in Earl Street
// https://www.geograph.org.uk/photo/710732 (22 February 2008), 34 and the row to the north
// https://www.geograph.org.uk/photo/6698928 (2020) and 6955832 (2 September 2021), the north end
// https://www.geograph.org.uk/photo/7655240 (19 November 2023), the roughcast of 34
// The photographs show eight fronts between Victoria Street and the vet. Their party lines
// follow the chimneys of the 2022 height survey, and so do eaves and ridges. Their rear
// walls are estimates.
const chalk = '#efece4',
  roughcast = '#e7e5de',
  cream = '#e2dccb',
  zinc = 'metal:#74797d'
type Own = { house: Omit<House, 'w'>; look?: Partial<Look>; roof?: Section; to: number }
const plain: Look = {
  top: 6,
  upper: [4, 5.65, 0.95],
  lower: [1, 2.75, 1],
  spring: 2.36,
  half: 0.43,
  step: 0.14,
}
const usual: Section = [
  [0, 6],
  [3.4, 7.75],
  [0, 5.8],
]
const fan = (at: number, tint: string, more: Partial<Entry> = {}): Entry => ({
  at,
  tint,
  ribs: 5,
  ring: chalk,
  impost: chalk,
  ...more,
})
const flat = (at: number, tint: string, more: Partial<Entry> = {}): Entry => ({
  at,
  tint,
  square: true,
  light: 0.3,
  w: 0.88,
  ...more,
})

/** Draw a run of houses and return the height of each above the foundation. */
function run(
  k: Kit,
  row: 'middle' | 'north',
  list: Own[],
  base: number,
  grade: (x: number, z: number) => number,
  depth: (u: number, side: 'l' | 'r') => number,
  hipRidge: number,
  /** How far the last party wall leans over at the back. */
  lean = 0
) {
  const lift = grade(wide(row) / 2, 0.6)
  let l = 0
  return list.map(({ house, look: own, roof: shape = usual, to }, i) => {
    const r = Math.min(to, wide(row)),
      plan: Plan = { l, r, L: l, R: i === list.length - 1 ? r + lean : r, dl: depth(l, 'r'), dr: depth(r, 'l') },
      look = { ...plain, ...own },
      up = (v: number) => v + lift
    const raise = (v: number | Light) =>
      typeof v === 'number' || v.sill === undefined ? v : { ...v, sill: up(v.sill), head: up(v.head!) }
    front(
      k,
      l,
      0,
      { ...house, w: r - l, upper: house.upper.map(raise), lower: house.lower.map(raise) },
      {
        ...look,
        top: up(look.top),
        upper: [up(look.upper[0]), up(look.upper[1]), look.upper[2]],
        lower: [up(look.lower[0]), up(look.lower[1]), look.lower[2]],
        spring: up(look.spring),
      },
      base,
      (x) => grade(x, 0.3) + 0.2
    )
    if (i) {
      const section = shape.map(([d, y, finish], j, all): [number, number, string?] => [
        j === all.length - 1 ? plan.dr : d,
        up(y),
        finish ?? slates,
      ])
      roof(k, plan, section, i % 3 === 1 ? mixed : gault, { from: up(4), ends: [up(4), i === list.length - 1 ? base : up(4)] })
      const peak = section.reduce((a, b) => (b[1] > a[1] ? b : a))
      ridgeTiles(k, l, r, peak[0], peak[1])
      rear(k, row, plan, base, section[section.length - 1][1], lift, grade(l + 1, -plan.dl - 0.4) + 0.06, i % 3 ? gault : mixed)
    } else {
      hipEnd(k, plan, 'l', [up(6), up(hipRidge), up(5.8)], 3.6, 3.7, gault, up(4))
      rear(k, row, plan, base, up(5.8), lift, grade(l + 1, -plan.dl - 0.4) + 0.06, house.wall.startsWith('#') ? house.wall : gault)
    }
    gutter(k, l, r, 0, up(look.top))
    l = r
    return lift
  })
}

const middle: Own[] = [
  // 34: roughcast, with its door to Victoria Street.
  { to: 4.7, house: { wall: roughcast, arch: 'none', upper: [2.3], lower: [2.3], doors: [], scraper: false } },
  {
    to: 9.2,
    house: {
      wall: cream,
      arch: 'none',
      upper: [1.3],
      lower: [1.3],
      doors: [flat(3.55, 'enamel:#e9e6dc')],
      scraper: false,
    },
  },
  { to: 13.8, house: { wall: gault, upper: [3.15], lower: [3.15], doors: [flat(0.75, 'enamel:#a02f33')] } },
  {
    to: 18.4,
    house: { wall: gault, upper: [3.1], lower: [3.1], doors: [flat(1, 'enamel:#ddd9c8', { cap: chalk })] },
  },
  {
    to: 23.4,
    house: { wall: gault, upper: [3.35], lower: [3.35], doors: [flat(1, 'enamel:#8f3a37', { cap: chalk })] },
  },
  // The narrow white one.
  {
    to: 28,
    house: {
      wall: coat,
      arch: 'none',
      upper: [{ at: 1.1, w: 0.8, blind: coat }, 3.3],
      lower: [3.3],
      doors: [flat(1.1, 'enamel:#2f4256')],
      scraper: false,
    },
  },
  // Two doors side by side, one under an arch. A box behind the ridge.
  {
    to: 33.7,
    roof: [
      [0, 6],
      [3.3, 7.75],
      [3.5, 8.3, zinc],
      [7.3, 8.2, zinc],
      [0, 5.8],
    ],
    house: {
      wall: gault,
      upper: [1.35, 4.2],
      lower: [1.35],
      doors: [fan(3.15, 'enamel:#e6e4dc'), flat(4.55, 'enamel:#7fa3c0', { cap: chalk })],
    },
  },
  // Next to the vet: an attic behind lead sheets, raised between 2014 and 2020.
  {
    to: 40,
    look: { top: 5.6, upper: [3.75, 5.35, 0.95] },
    roof: [
      [0, 5.6],
      [0.85, 6.02, zinc],
      [0.95, 6.98, zinc],
      [5.2, 6.9, zinc],
      [0, 5.5],
    ],
    house: {
      wall: brown,
      upper: [{ at: 0.95, w: 0.75 }, 4.5],
      lower: [{ at: 0.75, w: 0.6 }, 4.5],
      doors: [fan(2.1, 'enamel:#86b1cd')],
    },
  },
]

export function clarendonMiddle(k: Kit, site: Feature) {
  let lift = 0
  onFront(k, site, 0, (w, base, grade) => {
    ;[lift] = run(k, 'middle', middle, base, grade, (u, side) => {
      // The third house is shallower.
      if (Math.abs(u - (side === 'r' ? 9.2 : 13.8)) < 0.1) return 7.06
      return u > 33 || u < 7 ? 7.76 : 7.86
    }, 7.6)
    backs(k, 'middle', base)
    const s = (more: number) => lift + more
    const list: Stack[] = [
      [4.5, 3.7, [0.65, 2.1], s(9.35), [red, red, buff, smoke]],
      [9.2, 3.5, [0.6, 1.5], s(9.1), [smoke, red]],
      [13.8, 3.5, [0.6, 1.4], s(9), [red, red]],
      [18.4, 3.5, [0.6, 1.5], s(9), [smoke, red, red]],
      [23.4, 3.5, [0.62, 1.5], s(9.05), [red, red, red]],
      [28, 3.4, [0.6, 1.4], s(9.05), [red, red, red]],
      [33.7, 3.3, [0.65, 1.9], s(9.2), [buff, buff, buff]],
    ]
    stacks(k, s(5), list)
    // Tall pot in the middle of the last stack.
    k.cyl(33.7, s(10.1), -3.3, 0.11, 0.14, 1.75, buff, 8)
    // Upright seams of the lead attic.
    for (let x = 34.3; x < w - 0.2; x += 0.62) k.box(x, s(6.5), -0.86, 0.03, 0.92, 0.03, '#5f6468')
    for (const x of [4.7, 13.8, 23.45, 28.05, w - 0.12]) downpipe(k, x, 0, grade(x, 0.3) + 0.04, s(5.8))
    for (const x of [30.6, 22, 17]) k.box(x, grade(x, 0.3) + 0.22, 0.008, 0.45, 0.16, 0.02, 'metal:#2c2b29')
    // Black foot of the roughcast.
    k.box(2.35, grade(2, 0.3) + 0.1, 0.008, 4.6, 0.36, 0.024, '#2b2b2c')
  })
  // Victoria Street side of 34, with three sashes over a door between two.
  onFront(k, site, 17, (w, base, grade) => {
    const g = grade(3.45, 0.4) + 0.16
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      lift + 5.95,
      roughcast,
      [
        opening(1.35, 1, lift + 4, lift + 5.65, 0.13),
        opening(3.5, 0.75, lift + 4.3, lift + 5.6, 0.13),
        opening(5.85, 1.05, lift + 4, lift + 5.65, 0.13),
        opening(1.35, 1, lift + 1, lift + 2.75, 0.13),
        opening(5.85, 1.05, lift + 1, lift + 2.75, 0.13),
        opening(3.45, 0.92, g, g + 2.45, 0.16),
      ],
      (o) =>
        o.sill === g
          ? door(k, o, 'enamel:#283a63', { light: 0.34, bars: 1, frame: chalk })
          : houseSash(k, o, { columns: 3, rows: 2, sill: chalk, trim: chalk }),
      roughcast
    )
    k.box(3.45, g - 0.05, 0.06, 1.2, 0.14, 0.34, 'stone:#b3a78f')
    k.box(w / 2, grade(w / 2, 0.3) + 0.1, 0.008, 5.2, 0.32, 0.024, '#2b2b2c')
    gutter(k, 0, w, 0, lift + 6)
    streetPlate(k, 6.55, lift + 3.35, 1.3, 'VICTORIA STREET', 0.03)
    downpipe(k, 0.12, 0, grade(0, 0.3) + 0.05, lift + 5.8)
  })
  return true
}

const north: Own[] = [
  {
    to: 5.05,
    house: {
      wall: gault,
      upper: [1.15, 3.75],
      lower: [3.75],
      doors: [fan(1.1, 'enamel:#2c5fb4', { ring: undefined })],
      cellar: [3.75],
    },
  },
  {
    to: 10,
    house: {
      wall: coat,
      arch: 'none',
      upper: [1.15, 3.75],
      lower: [3.75],
      doors: [fan(1.1, 'enamel:#e6e5df', { ring: undefined })],
      cellar: [3.75],
    },
  },
  {
    to: 14.95,
    house: { wall: gault, upper: [1.15, 3.8], lower: [3.8], doors: [fan(1.1, 'enamel:#cfd8c4', { ring: undefined })], cellar: [3.8] },
  },
  {
    to: 19.9,
    house: {
      wall: gault,
      upper: [1.15, 3.8],
      lower: [{ at: 3.8, w: 1.05, cap: chalk }],
      doors: [fan(1.15, 'enamel:#8e2234', { ribs: 0 })],
      cellar: [3.8],
    },
  },
  {
    to: 25,
    house: {
      wall: gault,
      upper: [1.15, 3.8],
      lower: [{ at: 3.8, cap: chalk }],
      doors: [fan(1.15, 'enamel:#2d3138', { ribs: 0 })],
      cellar: [3.8],
    },
  },
]

export function clarendonNorthRow(k: Kit, site: Feature) {
  let lift = 0
  onFront(k, site, 0, (w, base, grade) => {
    ;[lift] = run(k, 'north', north, base, grade, (u) => (u > 24 ? 8.06 : 7.9), 7.75, 1.16)
    backs(k, 'north', base)
    const s = (more: number) => lift + more
    // Attic boxes behind the ridge of 26 and 25, with a strip of glass towards the street.
    for (const [l, r, trim] of [
      [5.35, 9.7, '#e9e6dc'],
      [10.35, 14.6, '#5b4438'],
    ] as const) {
      const mid = (l + r) / 2,
        n = 6
      k.box(mid, s(7.7), -5.15, r - l, 1.5, 4.5, 'matte:#6b6d70')
      k.box(mid, s(8.5), -5.1, r - l + 0.2, 0.1, 4.75, 'matte:#77797b')
      k.box(mid, s(8.13), -2.87, r - l, 0.62, 0.06, trim)
      for (let i = 0; i < n; i++)
        panel(k, l + ((i + 0.5) * (r - l)) / n, s(8.14), -2.83, (r - l) / n - 0.1, 0.4, 'glass:#8ea2b0')
    }
    const list: Stack[] = [
      [5.05, 3.5, [0.65, 1.9], s(9.3), [red, red]],
      [10, 3.4, [0.62, 1.7], s(9.25), [buff, red, red]],
      [14.95, 3.4, [0.65, 1.9], s(9.5), [red, red, smoke, red, red]],
      [19.9, 3.4, [0.62, 1.7], s(9.25), [red, red, red]],
      [w - 0.35, 3.4, [0.62, 1.7], s(9.3), [red, red, red]],
    ]
    stacks(k, s(5), list)
    for (const x of [5.05, 14.95, w - 0.1]) downpipe(k, x, 0, grade(x, 0.3) + 0.04, s(5.8))
  })
  // Earl Street: the side of 27 and its rear part, which reaches back to No. 30.
  onFront(k, site, 9, (w, base, grade) => {
    const y = lift + 5.95,
      back = 5.3
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      y,
      gault,
      [
        opening(1.1, 0.7, lift + 4.1, lift + 5.35, 0.12),
        opening(2.75, 1, lift + 3.9, lift + 5.6, 0.12),
        opening(1.35, 0.85, grade(1.3, 0.4) + 0.14, grade(1.3, 0.4) + 2.3, 0.16),
        opening(3.2, 0.95, lift + 1.05, lift + 2.7, 0.12),
      ],
      (o) =>
        o.sill < lift + 0.6
          ? door(k, o, 'enamel:#38423d', { light: 0.28, bars: 1, frame: chalk })
          : houseSash(k, o, { columns: 3, rows: 2, sill: chalk, trim: chalk }),
      chalk
    )
    // Low hipped slates over the rear part, up to the slope behind 27.
    const o = 0.14,
      far = w - 7.9
    k.at(0, 0, 0, 0, () => {
      const [a, b, c, d]: [number, number, number][] = [
        [-o, y, o],
        [far + 0.2, y, o],
        [far + 0.2, y, -back],
        [-o, y, -back - o],
      ]
      const top: [number, number, number] = [2.3, lift + 7.05, -back / 2],
        end: [number, number, number] = [far + 0.2, lift + 7.05, -back / 2]
      slope(k, slates, a, b, end, top)
      slope(k, slates, c, d, top, end)
      slope(k, slates, d, a, top)
      k.rod(...top, ...end, 0.07, 'slate:#6d6b69', 6)
    })
    brick(k, [0, -back - 0.02], [0, 0], base, y, gault)
    brick(k, [far + 0.1, -back - 0.02], [0, -back - 0.02], base, y, gault, [
      opening(1.4, 0.9, lift + 3.9, lift + 5.2, 0.1),
    ], (v) => houseSash(k, v, { columns: 2, rows: 1, sill: chalk, trim: chalk }))
    gutter(k, 0, w, 0, lift + 6)
    downpipe(k, 4.7, 0, grade(4.7, 0.3) + 0.05, lift + 5.8, 'metal:#d9d6cc')
    // Round tie plate in the bricks.
    k.ball(7.6, lift + 3.75, 0.01, 0.15, 0.15, 0.03, '#a6805c')
    k.at(4.95, 0, 0, 0, () => stacks(k, lift + 5.6, [[0, 1.2, [0.5, 0.5], lift + 8, [buff]]]))
  })
  return true
}
