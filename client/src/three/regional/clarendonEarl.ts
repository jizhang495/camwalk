import type { Feature, Vec2 } from '../../geo'
import { opening, panel } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { carriage as way, earlDepths, earlLines } from './clarendonPlan'
import { coat, rear, stacks, wide, yellow } from './clarendonParts'
import {
  buff,
  clean,
  front,
  gault,
  gauged,
  gutter,
  lead,
  mixed,
  plainLight,
  red,
  ridgeTiles,
  roof,
  slates,
  smoke,
  type House,
  type Look,
  type Plan,
  type Section,
} from './earlStreetParts'
import { brick, door, downpipe, gable, onFront } from './parkerParts'

// 25 to 37 Earl Street, from the vet at the corner towards Christ's Pieces.
// https://www.geograph.org.uk/photo/1182418 (17 February 2009), 37 and its neighbours
// https://www.geograph.org.uk/photo/5469291 (20 July 2017), the garage door of 37 in cream
// https://www.geograph.org.uk/photo/8450292 (2026), the house beside the vet
// Party lines, eaves and ridges follow the 2022 height survey. The fronts of the last four
// houses are seen only at a glancing angle, so their openings are read from the rhythm.
const white = '#efece4',
  cream = '#e5e0d2',
  string = '#cfc6b2',
  dark = 'stock:#a8a79f',
  modern = 'stock:#d2ccb8'

const small: Look = {
  top: 5.45,
  upper: [3.45, 4.95, 0.82],
  lower: [0.95, 2.5, 0.9],
  spring: 2.2,
  half: 0.41,
  step: 0.13,
}
type Own = { house: Omit<House, 'w'>; roof: Section; look?: Partial<Look>; sides?: string; rear?: string }
const cottage = (wall: string, tint: string, at: number, window: number, more: Partial<Own['house']> = {}) => ({
  wall,
  arch: white,
  upper: [0.95, 2.95].map((x) => ({ at: x, cap: gauged })),
  lower: [window],
  doors: [{ at, tint, ring: wall === clean || wall === gault ? undefined : gauged }],
  ...more,
})
const low = (eaves: number, ridge: number, back: number, end = eaves - 0.1): Section => [
  [0, eaves],
  [back, ridge],
  [99, end],
]
const list: Own[] = [
  // The house over the carriage opening beside the vet.
  {
    house: {
      wall: modern,
      arch: 'none',
      upper: [
        { at: 1, w: 0.78, sill: 4.1, head: 5.35 },
        { at: 3.7, w: 0.78, sill: 4.1, head: 5.35 },
        { at: 6.4, w: 0.78, sill: 4.1, head: 5.35 },
      ],
      lower: [{ at: 1, w: 0.78, sill: 1.5, head: 2.35, columns: 2 }],
      doors: [],
      scraper: false,
    },
    roof: low(6.2, 6.85, 2.6, 5.9),
    look: { top: 6.2, sill: white },
    sides: modern,
  },
  // 37, with its tall garage door.
  {
    house: {
      wall: dark,
      arch: dark,
      upper: [
        { at: 1.7, w: 1, sill: 4.7, head: 6.5 },
        { at: 5.6, w: 1, sill: 4.7, head: 6.5 },
      ],
      lower: [{ at: 5.75, w: 1.05, sill: 1.75, head: 3.4 }],
      doors: [],
      scraper: false,
    },
    roof: low(7.3, 9.55, 5.2, 7.2),
    look: { top: 7.3, sill: white },
    sides: gault,
  },
  { house: cottage(mixed, 'enamel:#d9d6c8', 0.75, 2.75), roof: low(5.45, 6.6, 3.3) },
  { house: cottage(clean, 'enamel:#d6d3c4', 0.8, 2.95), roof: low(5.5, 7.4, 4.5) },
  { house: cottage(mixed, 'enamel:#3b4a52', 0.8, 2.95), roof: low(5.5, 7.4, 4.5) },
  { house: cottage(gault, 'enamel:#5a6d55', 0.75, 2.7), roof: low(5.5, 6.7, 3.3) },
  { house: cottage(coat, 'enamel:#2d3b4c', 0.75, 2.7, { arch: 'none' }), roof: low(5.5, 6.7, 3.3) },
  {
    house: cottage(yellow, 'enamel:#6b3028', 0.85, 3.4, {
      upper: [
        { at: 1.1, w: 0.95 },
        { at: 3.9, w: 0.95 },
      ],
      lower: [{ at: 3.4, w: 1 }],
    }),
    roof: low(6, 8.3, 3.3),
    look: { top: 6, upper: [3.65, 5.25, 0.95] },
  },
]

/** The way through beside the vet: a white door inside it and a brown pier. */
function carriage(k: Kit, l: number, base: number, lift: number, g: number) {
  const { r, deep } = way,
    top = lift + 2.65,
    y = (g + top) / 2,
    h = top - g
  k.box((l + r) / 2, g - 0.02, -deep / 2, r - l, 0.06, deep, 'setts:#8f8a80')
  k.box((l + r) / 2, top + 0.02, -deep / 2, r - l, 0.05, deep, '#8d8a83')
  brick(k, [l, -deep], [r, -deep], base, top, modern, [opening(1.15, 0.95, g + 0.05, g + 2.1, 0.08), opening(3.2, 1.7, g + 0.02, g + 2.35, 0.08)], (o) => {
    if (o.w < 1) door(k, o, 'enamel:#e8e6de', { light: 0.02, bars: 1 })
    else {
      k.box(o.x, (o.sill + o.head) / 2, -0.06, o.w, o.head - o.sill, 0.05, '#4b4f50')
      for (let i = 1; i < 6; i++) k.box(o.x, o.sill + (i * (o.head - o.sill)) / 6, -0.03, o.w, 0.02, 0.012, '#37393a')
    }
  })
  brick(k, [l, 0], [l, -deep], base, top, modern)
  brick(k, [r, -deep], [r, 0], base, top, modern)
  // Pier of brown brick in the middle, with a steel beam above.
  k.box(l + way.pier, y, -0.2, 0.36, h, 0.36, 'stock:#d3aa92')
  k.box((l + r) / 2, top + 0.1, 0.004, r - l + 0.2, 0.2, 0.05, 'stock:#b39c7c')
}

/** Tall boarded door of 37 with its number and a strip of glass. */
function garage(k: Kit, l: number, lift: number, g: number) {
  const [a, b] = [l + 0.3, l + 3.55],
    x = (a + b) / 2,
    w = b - a,
    top = lift + 3.55,
    h = top - g,
    tint = '#c4bfb0'
  k.box(x, g + h / 2, 0.012, w + 0.3, h + 0.16, 0.05, '#f0ede4')
  k.box(x, g + h / 2 - 0.02, 0.03, w, h - 0.06, 0.05, tint)
  const n = 22
  for (let i = 1; i < n; i++) k.box(x, g + (i * h) / n, 0.057, w, 0.014, 0.006, '#a19c8e')
  for (const u of [-w / 4, 0, w / 4]) k.box(x + u, g + h / 2, 0.06, u ? 0.02 : 0.03, h - 0.1, 0.01, '#8f8b7f')
  panel(k, b - 0.5, g + h - 0.72, 0.062, 0.34, 1.05, 'glass:#3a444a')
  // The large 37, in white.
  const m = g + h - 1.95,
    bar = (u: number, v: number, wide: number, tall: number, turn = 0) =>
      k.box(b - 0.62 + u, m + v, 0.066, wide, tall, 0.006, '#fbfaf5', 0, 0, turn)
  for (const v of [-0.38, 0, 0.38]) bar(-0.22, v, 0.3, 0.11)
  bar(-0.12, 0, 0.11, 0.87)
  bar(0.22, 0.38, 0.36, 0.11)
  bar(0.22, -0.04, 0.11, 0.84, -0.27)
  k.box(x, g + 0.02, 0.1, w + 0.2, 0.08, 0.24, 'stone:#a39d90')
}

export function clarendonEarl(k: Kit, site: Feature) {
  onFront(k, site, 3, (w, base, grade) => {
    const at = [...earlLines, wide('earl')]
    list.forEach((own, i) => {
      const [l, r] = [at[i], Math.min(w, at[i + 1])],
        deep = earlDepths[i],
        plan: Plan = { l, r, L: l, R: r, dl: deep, dr: deep },
        lift = grade((l + r) / 2, 0.4),
        up = (v: number) => v + lift,
        shape: Look = { ...small, sill: white, ...own.look },
        house: House = {
          ...own.house,
          w: r - l,
          upper: own.house.upper.map((v) =>
            typeof v === 'number' ? v : { ...v, ...(v.sill === undefined ? {} : { sill: up(v.sill), head: up(v.head!) }) }
          ),
          lower: own.house.lower.map((v) =>
            typeof v === 'number' ? v : { ...v, ...(v.sill === undefined ? {} : { sill: up(v.sill), head: up(v.head!) }) }
          ),
        },
        put: Look = {
          ...shape,
          top: up(shape.top),
          upper: [up(shape.upper[0]), up(shape.upper[1]), shape.upper[2]],
          lower: [up(shape.lower[0]), up(shape.lower[1]), shape.lower[2]],
          spring: up(shape.spring),
        },
        foot = (x: number) => grade(x, 0.3) + 0.17
      if (i === 0) {
        // Whole wall above the opening, then the piece beside it.
        const parted = way.l,
          g = grade(parted + 2, 0.3)
        front(k, l, 0, { ...house, w: parted - l, upper: [house.upper[0]] }, put, base, foot)
        brick(
          k,
          [parted, 0],
          [r, 0],
          up(2.75),
          put.top,
          modern,
          [3.7, 6.4].map((x) => opening(x - 3.55 + 0.35, 0.78, up(4.1), up(5.35), 0.13)),
          (o) => {
            k.at(0, 0, 0, 0, () => plainLight(k, o))
          },
          white
        )
        brick(k, [parted + 4.6, 0], [r, 0], base, up(2.75), modern)
        carriage(k, parted, base, lift, g)
      } else front(k, l, 0, house, put, base, foot)
      const section = own.roof.map(([d, y]): [number, number, string?] => [
        d === 99 ? deep : d,
        up(y),
        i === 0 ? lead : slates,
      ])
      roof(k, plan, section, own.sides ?? gault, { near: i > 1 ? 0.16 : 0.12, from: up(i < 2 ? 0 : 4), ends: [i < 2 ? base : up(3.6), i < 2 || i === 7 ? base : up(3.6)] })
      ridgeTiles(k, l, r, section[1][0], section[1][1])
      if (deep > 7)
        for (const [a, b] of [
          [[r, -4.5], [r, -deep]],
          [[l, -deep], [l, -4.5]],
        ] as [Vec2, Vec2][])
          gable(k, a, b, base, [[0, up(4)], [deep - 4.5, up(4)]], gault)
      rear(k, 'earl', plan, base, section[2][1], lift, grade(l + 1, -deep - 0.4) + 0.06, i % 2 ? mixed : gault)
      gutter(k, l, r, 0, put.top)
      if (i === 1) {
        garage(k, l, lift, grade(l + 1.9, 0.3))
        k.box((l + r) / 2, up(4.25), 0.03, r - l, 0.17, 0.12, string)
        k.box((l + r) / 2, up(7.12), 0.04, r - l, 0.16, 0.14, string)
        // Light of the cellar, low on the right.
        const o = opening(l + 5.75, 0.8, up(0.35), up(0.95), 0.06)
        k.box(o.x, (o.sill + o.head) / 2, 0.012, 0.94, 0.74, 0.05, white)
        panel(k, o.x, (o.sill + o.head) / 2, 0.04, 0.76, 0.54, 'glass:#333c42')
        panel(k, o.x, (o.sill + o.head) / 2, 0.044, 0.035, 0.54, white)
        k.box(l + 7.7, up(1.7), 0.02, 0.2, 0.3, 0.04, cream)
      }
    })
    const g = (x: number) => grade(x, 0.4)
    stacks(k, g(20) + 5, [
      [17.75, 5.2, [0.7, 1.7], g(17) + 10.4, [red, buff, red]],
      [21.2, 3.4, [0.66, 1.6], g(21) + 8.2, [buff, buff, buff, red]],
      [25.35, 4.5, [0.66, 1.9], g(25) + 8.7, [red, red, buff, red, buff]],
      [29.5, 4.4, [0.66, 1.9], g(29) + 8.6, [red, red, smoke, red]],
      [33.3, 3.4, [0.62, 1.6], g(33) + 8.1, [buff, red, buff]],
      [37.1, 3.4, [0.7, 1.8], g(37) + 9.4, [red, buff, buff, red]],
    ])
    for (const x of [earlLines[1] + 0.02, 17.35, 25.3, 33.35, 36.9]) downpipe(k, x, 0, grade(x, 0.3) + 0.04, g(x) + 5.4)
  })
  return true
}
