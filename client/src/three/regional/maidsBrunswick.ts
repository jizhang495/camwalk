import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { balcony, basement, both, french, onLine, wideDormer } from './brunswickParts'
import { rows, steps, type Step } from './brunswickPlan'
import { back } from './dollsVillas'
import { dark, eavesLine, gauged, lowLight, sash, slate } from './dollsCloseParts'
import { chimney, ridgeTiles, type Section } from './earlStreetParts'
import { shutter } from './emmanuelRoadParts'
import {
  archedDoor,
  buff,
  casedDoor,
  doorway,
  flatDormer,
  house,
  outshot,
  red,
  stoop,
  wedge,
  white,
  type Floor,
  type Home,
} from './maidsRowParts'
import type { Stoop } from './maidsRowPlan'
import { brick, downpipe, gable, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// 39 to 71 Maids' Causeway, two terraces of about 1825 listed Grade II.
// https://britishlistedbuildings.co.uk/101347789-39-53-maids-causeway-cambridge-market-ward
// https://britishlistedbuildings.co.uk/101126166-55-71-maids-causeway-cambridge-market-ward
// The photographs there, about autumn 2022, show from the west: No 39 under a hipped roof with a
// blind window between two sashes, Nos 41 to 47 on white painted basements with doors at the
// head of steps, Nos 49 to 53 taller with iron balconies, a wide white dormer and doors in
// turquoise, red and blue. East of Brunswick Terrace follow the tall gable of No 55, whose door
// and stair windows are on that side, Nos 57 to 69 with white wedge lintels, and No 71 with plain
// brick arches, a string course and a hip. The gable of No 55 is in
// https://capturingcambridge.org/barnwell/maids-causeway/55-maids-causeway/ (file dated 2021).
// Party walls, ridges and depths follow the 2022 height survey of the Environment Agency. Estimates:
// the backs and yard rooms, the fronts of Nos 55 and 57 behind their tree, the doors of Nos 57 to
// 61, and all inner sizes of the windows.
const warm = 'stock:#c8c9b9',
  mellow = 'stock:#d3d1ba',
  sooty = 'stock:#acb0a6',
  brown = 'stock:#b7baac'

const stoopOf = (s: Step) => s as unknown as Stoop
/** Two storeys on a half basement. */
const G: Omit<Floor, 'xs'> = { sill: 1.84, head: 3.68, w: 1.06 },
  F: Omit<Floor, 'xs'> = { sill: 4.9, head: 6.66, w: 1.03 }
/** The taller houses, with a low basement. */
const GT: Omit<Floor, 'xs'> = { sill: 0.98, head: 3.52, w: 1.16, draw: french },
  FT: Omit<Floor, 'xs'> = { sill: 4.95, head: 7.12, w: 1.06 }
/** East of Brunswick Terrace. */
const GE: Omit<Floor, 'xs'> = { sill: 1.3, head: 3.18, w: 1.04 },
  FE: Omit<Floor, 'xs'> = { sill: 4.4, head: 6.2, w: 1.02 }

type Extra = {
  /** Height of the white basement. */
  base?: number
  /** Shutters beside windows of a floor: [floor, x, tint]. */
  shutters?: [floor: number, x: number, tint: string][]
  /** Square door in a painted case. */
  square?: { tint: string; light?: number }
}
type Town = Home & Extra
const both2 = (l: number, w: number, tone: string, rest: Partial<Town>): Town => ({
  l,
  w,
  tone,
  floors: [],
  top: 7,
  section: [],
  deep: 8.2,
  ends: [5.4, 5.4],
  ...rest,
})

/** One house with whatever the shared painter does not know: painted basement, shutters and a square door. */
function town(k: Kit, h: Town, base: number, grade: Grade) {
  const { l, w } = h,
    square = h.square && h.stoop
  const g = house(
    k,
    h,
    base,
    grade,
    square
      ? (g) => ({
          hole: opening(h.stoop!.x, 1, g + h.stoop!.high, g + h.stoop!.high + 2.42, 0.18),
          draw: (o) => casedDoor(k, o, h.square!.tint, { light: h.square!.light ?? 0.32 }),
        })
      : undefined
  )
  if (h.base) {
    const c = h.cellar
    basement(
      k,
      [l + 0.02, l + w - 0.02],
      [base, g + h.base],
      (c?.xs ?? []).map((x) => {
        const low = grade(l + x, 0.2) + (c!.low ?? 0.1)
        return { x: l + x, w: c!.w ?? 0.95, low, top: low + (c!.high ?? 0.55) }
      })
    )
  }
  for (const [floor, x, tint] of h.shutters ?? []) {
    const f = h.floors[floor]
    for (const s of both) shutter(k, l + x + s * ((f.w ?? 1) / 2 + 0.33), g + f.sill, g + f.head, 0.5, tint, false)
  }
  return g
}

/** Rear windows of both storeys, as heights of sill and head. */
const yards: Vec2[] = [[1.9, 3.4], [4.7, 6.2]], // prettier-ignore
  high: Vec2[] = [[1.5, 3.3], [4.9, 6.7]] // prettier-ignore
const guard = '#f0eee6'
const low: Town[] = [
  both2(8, 7.1, warm, {
    floors: [
      { ...G, xs: [4.6] },
      { ...F, xs: [1.25, 4.6] },
    ],
    section: [
      [0, 7],
      [3.1, 9.25],
      [6.7, 6.3],
    ],
    deep: 6.7,
    rear: { floors: [[4.8, 6.05]], xs: [0.28, 0.7] },
    base: 1.32,
    cellar: { xs: [2.75, 4.9], w: 1.05, low: 0.12, high: 0.72 },
    shutters: [[0, 4.6, guard]],
    stoop: stoopOf(steps.no41),
    square: { tint: '#1a1c1e', light: 0.5 },
    stack: { back: 3.1, plan: [0.74, 1.35], top: 11.2, pots: [red, red, '#4a423c'] },
    pipes: [15],
  }),
  both2(15.1, 7, brown, {
    floors: [
      { ...G, xs: [4.4] },
      { ...F, xs: [1.15, 4.4] },
    ],
    section: [
      [0, 7],
      [4, 9.2],
      [8.2, 6.7],
    ],
    ends: [-1, 5.4],
    rear: { floors: yards, xs: [0.16] },
    base: 1.32,
    cellar: { xs: [3.1, 4.7], w: 1.05, low: 0.12, high: 0.72 },
    stoop: stoopOf(steps.no43),
    entry: { tint: '#171b26', ribs: 0, jambs: true },
    stack: { back: 3.6, plan: [0.72, 1.3], top: 11.3, pots: [red, red, red, '#4a423c'] },
    pipes: [22],
  }),
  both2(22.1, 7, brown, {
    floors: [
      { ...G, xs: [4.4] },
      { ...F, xs: [1.15, 4.4] },
    ],
    section: [
      [0, 7],
      [4.2, 9.1],
      [8.2, 6.7],
    ],
    rear: { floors: [[4.5, 6.1]], xs: [0.2] },
    base: 1.32,
    cellar: { xs: [3.1, 4.7], w: 1.05, low: 0.12, high: 0.72 },
    stoop: stoopOf(steps.no45),
    entry: { tint: '#e7e6e0', ribs: 0, jambs: true },
    stack: { back: 3.6, plan: [0.72, 1.2], top: 11.4, pots: [red, red] },
    pipes: [],
  }),
  both2(29.1, 6.9, warm, {
    floors: [
      { ...G, xs: [4.5] },
      { ...F, xs: [1.15, 4.5] },
    ],
    section: [
      [0, 7],
      [4.9, 9.75],
      [9, 7],
    ],
    deep: 9,
    ends: [-1, 5.4],
    rear: { floors: [[4.5, 6.1]], xs: [0.28] },
    base: 1.32,
    cellar: { xs: [3.1, 4.8], w: 1.05, low: 0.12, high: 0.72 },
    stoop: stoopOf(steps.no47),
    entry: { tint: '#b9cdb6', ribs: 0, jambs: true },
    stack: { back: 4.2, plan: [0.78, 1.9], top: 12.2, pots: [red, red, '#a9745a', red] },
    pipes: [],
  }),
]
const no49: Town = both2(0, rows.n49.w, warm, {
  floors: [
    { ...GT, xs: [2.4] },
    { ...FT, xs: [2.4, 5.75] },
  ],
  top: 8,
  section: [
    [0, 8],
    [5, 10.5],
    [11.1, 7.2],
  ],
  deep: 11.1,
  lean: -0.92,
  ends: [-1, 7],
  rear: { floors: high, xs: [0.2, 0.5] },
  cellar: { xs: [2.4], w: 0.95, low: 0.08, high: 0.5 },
  stoop: stoopOf(steps.no49),
  entry: { tint: '#7cc6d2', ribs: 6, jambs: true },
  stack: { back: 5.4, plan: [0.66, 1.3], top: 12, pots: [red, red, red] },
  pipes: [rows.n49.w - 0.12],
})
const tall: Town[] = [
  both2(0, 6.65, warm, {
    floors: [
      { ...GT, xs: [1.65] },
      { ...FT, xs: [1.65, 5.35] },
    ],
    top: 8,
    section: [
      [0, 8],
      [5.3, 10.9],
      [11.2, 7.8],
    ],
    deep: 11.2,
    ends: [-1, 7.4],
    rear: { floors: high, xs: [0.28, 0.7] },
    shutters: [[0, 1.65, '#23272a']],
    cellar: { xs: [1.65], w: 0.95, low: 0.08, high: 0.5 },
    stoop: stoopOf(steps.no51),
    entry: { tint: '#8d2630', ribs: 6, jambs: true },
    stack: { back: 5.8, plan: [0.72, 2.1], top: 12.7, pots: [buff, buff, buff, buff, buff, buff] },
    pipes: [6.55],
  }),
  both2(6.65, rows.tall.w - 6.65, sooty, {
    floors: [
      { ...GT, xs: [2.7, 6.6] },
      { ...FT, xs: [2.7, 6.6, 10.6] },
    ],
    top: 8,
    section: [
      [0, 8],
      [5.5, 11.35],
      [10.7, 8],
    ],
    deep: 10.7,
    ends: [7.4, -1],
    rear: { floors: high, xs: [0.19, 0.415] },
    cellar: { xs: [3.4, 7.3], w: 0.95, low: 0.08, high: 0.5 },
    stoop: stoopOf(steps.no53),
    entry: { tint: '#a5c3d4', ribs: 6, jambs: true },
    stack: { x: rows.tall.w - 0.42, back: 5.5, plan: [0.7, 1.6], top: 12.8, pots: [buff, red, buff, red] },
    pipes: [19.9],
  }),
]

/** The hipped house at the west end, with its door on the side of the lane. */
function thirtyNine(k: Kit, base: number, grade: Grade) {
  const w = 8,
    deep = 8.5,
    g = grade(4, 0.4),
    E = g + 7,
    R = g + 9.2,
    tone = mellow
  const blind = { ...opening(4, 0.95, g + 1.84, g + 3.68, 0.1), kind: 'blind' } as Opening & { kind: string }
  brick(
    k,
    [0, 0],
    [w, 0],
    base,
    E,
    tone,
    [
      ...[1.75, 6.3].flatMap((x) => [opening(x, 1.05, g + G.sill, g + G.head, 0.13), opening(x, 1.03, g + F.sill, g + F.head, 0.13)]), // prettier-ignore
      blind,
      opening(4.1, 0.95, grade(4.1, 0.2) + 0.12, grade(4.1, 0.2) + 0.68, 0.12),
    ],
    (o) => {
      if ('kind' in o) {
        panel(k, o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, 'plaster:#c9bda0', 0.95, 0.8)
        return k.box(o.x, o.sill - 0.04, 0.02, o.w + 0.14, 0.09, 0.2, 'stone:#b9b1a0')
      }
      if (o.head < g + 1.4) {
        lowLight(k, o, 4)
        return wedge(k, o, 0.16, 0.1)
      }
      sash(k, o, Math.round(o.x))
      wedge(k, o)
    },
    white
  )
  const O = 0.24,
    r = deep / 2,
    P = (x: number, y: number, z: number): Point => [x, y, z],
    e = E - 0.12,
    [a, b, c, d] = [P(-O, e, O), P(w + O, e, O), P(w + O, e, -deep - O), P(-O, e, -deep - O)],
    m = P(r - 0.45, R, -r),
    n = P(w - r + 0.45, R, -r)
  slope(k, slate, a, b, n, m)
  slope(k, slate, b, c, n)
  slope(k, slate, c, d, m, n)
  slope(k, slate, d, a, m)
  for (const [p, q] of [[a, m], [d, m], [b, n], [c, n], [m, n]] as [Point, Point][]) k.rod(p[0], p[1] + 0.03, p[2], q[0], q[1] + 0.03, q[2], 0.07, 'slate:#6f6f72', 6) // prettier-ignore
  k.box(w / 2, E - 0.08, 0.12, w + 0.3, 0.06, 0.26, '#2c2b29')
  k.box(w / 2, E - 0.06, 0.29, w + 0.6, 0.11, 0.12, dark)
  for (const [x, s] of [[0, -1], [w, 1]]) { // prettier-ignore
    k.box(x + s * 0.1, E - 0.08, -deep / 2, 0.24, 0.06, deep + 0.3, '#2c2b29')
    k.box(x + s * 0.27, E - 0.06, -deep / 2, 0.12, 0.11, deep + 0.6, dark)
  }
  k.box(w / 2, E - 0.06, -deep - 0.29, w + 0.6, 0.11, 0.12, dark)
  // The door is on the lane, by the plan. No photograph shows this side.
  const y = grade(-0.5, -4.5)
  brick(
    k,
    [0, -deep],
    [0, 0],
    base,
    E,
    tone,
    [
      opening(deep - 4.4, 1, y + 0.42, y + 2.85, 0.16),
      opening(deep - 4.4, 1, g + F.sill, g + F.head, 0.13),
      opening(deep - 1.7, 1, g + F.sill, g + F.head, 0.13),
      opening(1.6, 1, g + F.sill, g + F.head, 0.13),
      opening(1.6, 1, g + G.sill, g + G.head, 0.13),
    ],
    (o) => {
      if (o.sill < y + 1) {
        casedDoor(k, o, '#2c4152', { light: 0.36 })
        k.box(o.x, y + 0.1, 0.42, 1.36, 0.56, 0.84, 'stone:#b3ab99')
        return k.box(o.x, y - 0.06, 0.98, 1.36, 0.5, 0.3, 'stone:#a49c8b')
      }
      sash(k, o, 2)
      wedge(k, o)
    },
    white
  )
  brick(k, [w, 0], [w, -deep], base, E, tone)
  back(k, [0, w], -deep, base, E, tone, [1.8, 6].flatMap((x) => [opening(x, 0.95, g + 4.9, g + 6.4, 0.1), opening(x, 0.95, g + 1.8, g + 3.4, 0.1)])) // prettier-ignore
  outshot(k, [0.1, 7], [-deep, -9.4], base, [g + 3.6, g + 3.1], tone)
  chimney(k, 1.75, 3.7, [0.72, 1.2], g + 7.4, g + 10.6, ['#8f8778', '#8f8778', '#8f8778'], sooty, 0.55)
  chimney(k, w - 0.1, 2.9, [0.76, 1], g + 6.4, g + 11, [buff, buff], sooty, 0.62)
  downpipe(k, 0.1, 0, grade(0.1, 0.2), E - 0.1, dark)
}

export function maidsWest(k: Kit, site: Feature) {
  onLine(k, site, rows.low.a, rows.low.b, (base, grade) => {
    thirtyNine(k, base, grade)
    for (const h of low) town(k, h, base, grade)
    // Rooms towards the yards, inside the mapped outline.
    const y = (x: number, z: number) => grade(x, z)
    const a = y(10.5, -12)
    outshot(k, [7.15, 8.06], [-9.3, -11.4], base, [a + 3.84, a + 3.3], sooty)
    outshot(k, [8.05, 13.5], [-6.7, -11.4], base, [a + 4.5, a + 3.3], sooty, [opening(1.4, 1.1, a + 0.9, a + 2.2, 0.1), opening(3.9, 0.9, a + 0.1, a + 2.2, 0.1)]) // prettier-ignore
    const b = y(16.5, -12)
    outshot(k, [13.6, 19.9], [-6.7, -11.3], base, [b + 7.4, b + 5.1], brown, [opening(1.6, 1, b + 3.4, b + 4.7, 0.1), opening(4.6, 1, b + 3.4, b + 4.7, 0.1), opening(1.6, 1.1, b + 0.9, b + 2.4, 0.1), opening(4.6, 0.95, b + 0.1, b + 2.3, 0.1)]) // prettier-ignore
    const c = y(24.4, -13)
    outshot(k, [22.9, 25.9], [-8.2, -12.2], base, [c + 6.2, c + 4.8], sooty, [opening(1.5, 1, c + 3.2, c + 4.4, 0.1), opening(1.5, 1.1, c + 0.9, c + 2.3, 0.1)]) // prettier-ignore
    outshot(k, [26, 29.8], [-8.2, -9.1], base, [c + 3, c + 2.7], sooty)
    const d = y(33.5, -13)
    outshot(k, [29.95, 32], [-9, -12], base, [d + 6, d + 5.3], brown, [opening(1, 0.9, d + 3.5, d + 4.8, 0.1)])
    outshot(k, [32.05, 37.9], [-9, -12], base, [d + 3.6, d + 3], brown, [opening(1.5, 1.1, d + 0.9, d + 2.1, 0.1), opening(4, 0.95, d + 0.1, d + 2.2, 0.1)]) // prettier-ignore
  })
  onLine(k, site, rows.n49.a, rows.n49.b, (base, grade) => {
    const g = tallHouse(k, no49, base, grade)
    wideDormer(k, 3.45, -1.35, g + 8.35)
  })
  onLine(k, site, rows.tall.a, rows.tall.b, (base, grade) => {
    const g = tallHouse(k, tall[0], base, grade)
    flatDormer(k, 1.9, -1.35, g + 8.5, { w: 1.02, h: 1.25, deep: 2.2, cheek: '#8d9194', lights: 2, tall: true })
    tallHouse(k, tall[1], base, grade)
    // East gable over Brunswick Terrace, with a tall round-headed stair window.
    const w = rows.tall.w,
      h = tall[1],
      y = grade(17.6, 0.4)
    gable(k, [w, 0], [w, -h.deep], base, h.section.map(([d, v]): [number, number] => [d, y + v - 0.04]), sooty) // prettier-ignore
    k.at(w, 0, -5.4, Math.PI / 2, () => stairWindow(k, 0, y + 4.4, 1, 2.5))
    k.at(w, 0, -2.6, Math.PI / 2, () => blankRound(k, 0, y + 0.9, 0.95, 2.3))
    // Rear wing beside Brunswick Terrace, two storeys.
    const f = grade(10, -20)
    const wing = [opening(2.2, 1, f + 3.4, f + 4.8, 0.1), opening(2.2, 1.1, f + 0.9, f + 2.4, 0.1), opening(5.6, 1, f + 3.4, f + 4.8, 0.1), opening(5.6, 0.95, f + 0.1, f + 2.3, 0.1)] // prettier-ignore
    const [l, r, n, far, E, R] = [7.8, 12.2, -10.7, -19, f + 5.4, f + 6.7]
    brick(k, [r, n], [r, far], base, E, brown, wing, (o) => sash(k, o, 1))
    brick(k, [l, far], [l, n], base, E, brown, wing, (o) => sash(k, o, 2))
    back(k, [l, r], far, base, E, brown, [opening(2.2, 1, f + 3.4, f + 4.8, 0.1)])
    gable(k, [r, far], [l, far], E, [[0, E], [(r - l) / 2, R - 0.03], [r - l, E]], brown)
    const m = (l + r) / 2
    slope(k, slate, [l - 0.14, E - 0.06, far - 0.14], [l - 0.14, E - 0.06, n + 0.3], [m, R, n + 0.3], [m, R, far - 0.14])
    slope(k, slate, [r + 0.14, E - 0.06, n + 0.3], [r + 0.14, E - 0.06, far - 0.14], [m, R, far - 0.14], [m, R, n + 0.3])
    chimney(k, m, 18.3, [1.2, 0.62], f + 6, f + 7.7, [buff, buff], brown, 0.5)
  })
  return true
}

/** Nos 49, 51 and 53: iron balconies at the upper windows of the first two. */
function tallHouse(k: Kit, h: Town, base: number, grade: Grade) {
  const g = town(k, h, base, grade),
    upper = h.floors[1]
  if (h.tone !== sooty)
    for (const x of upper.xs) balcony(k, opening(h.l + x, upper.w!, g + upper.sill, g + upper.head))
  return g
}

/** Round-headed stair window with a dark arch of bricks, on the plane of a gable. */
function stairWindow(k: Kit, x: number, sill: number, w: number, h: number) {
  const r = w / 2,
    spring = sill + h - r,
    n = 10
  k.box(x, sill - 0.05, 0.06, w + 0.24, 0.1, 0.18, 'stone:#a8a08e')
  for (let i = 0; i < n; i++) {
    const [s, t] = [i, i + 1].map((j) => (j * Math.PI) / n),
      p = (a: number, q: number, z: number): Point => [x + q * Math.cos(a), spring + q * Math.sin(a), z]
    k.tri([x, spring, 0.022], p(s, r, 0.022), p(t, r, 0.022), 'glass:#354153')
    k.tri(p(s, r, 0.012), p(s, r + 0.24, 0.012), p(t, r + 0.24, 0.012), 'stock:#6f6a5c')
    k.tri(p(s, r, 0.012), p(t, r + 0.24, 0.012), p(t, r, 0.012), 'stock:#6f6a5c')
    const a = (s + t) / 2
    k.box(x + (r - 0.04) * Math.cos(a), spring + (r - 0.04) * Math.sin(a), 0.03, 0.08, (r * Math.PI) / n + 0.02, 0.05, white, 0, 0, a) // prettier-ignore
  }
  panel(k, x, (sill + spring) / 2, 0.022, w, spring - sill, 'glass:#354153')
  for (const s of both) k.box(x + s * (r - 0.04), (sill + spring) / 2, 0.03, 0.08, spring - sill, 0.05, white)
  for (const y of [sill + 0.04, (sill + spring) / 2 + 0.15]) k.box(x, y, 0.034, w - 0.1, 0.08, 0.05, white)
  for (const s of both) k.box(x + s * 0.15, (sill + spring + r * 0.8) / 2, 0.03, 0.024, spring - sill + r * 0.8, 0.03, white)
  for (const y of [sill + 0.45, sill + 1.25, sill + 1.62]) if (y < spring) k.box(x, y, 0.03, w - 0.12, 0.024, 0.03, white)
}
function blankRound(k: Kit, x: number, sill: number, w: number, h: number) {
  const r = w / 2,
    spring = sill + h - r,
    tint = 'stock:#8d8775'
  panel(k, x, (sill + spring) / 2, 0.008, w, spring - sill, tint)
  for (let i = 0; i < 10; i++) {
    const [s, t] = [i, i + 1].map((j) => (j * Math.PI) / 10)
    k.tri([x, spring, 0.008], [x + r * Math.cos(s), spring + r * Math.sin(s), 0.008], [x + r * Math.cos(t), spring + r * Math.sin(t), 0.008], tint) // prettier-ignore
  }
}

const rearEast: Vec2[] = [[1.2, 2.8], [4.3, 5.9]] // prettier-ignore
const e = (l: number, w: number, tone: string, rest: Partial<Town>): Town => ({
  l,
  w,
  tone,
  floors: [
    { ...GE, xs: [w - 1.5] },
    { ...FE, xs: [1.3, w - 1.5] },
  ],
  top: 6.75,
  section: [
    [0, 6.75],
    [4.2, 8.95],
    [7.7, 7.1],
  ],
  deep: 7.7,
  ends: [6, 6],
  cellar: { xs: [w - 1.5], w: 0.95, low: 0.08, high: 0.5 },
  pipes: [l + w - 0.1],
  rear: { floors: rearEast, xs: [0.28, 0.72] },
  ...rest,
})
const flipped = (w: number): Floor[] => [
  { ...GE, xs: [1.5] },
  { ...FE, xs: [1.5, w - 1.3] },
]
const east: Town[] = [
  e(0, 4.6, sooty, {
    floors: [
      { ...GE, sill: 1.5, head: 3.5, xs: [2.4] },
      { ...FE, sill: 4.95, head: 6.9, xs: [1.25, 3.4] },
    ],
    top: 7.75,
    section: [
      [0, 7.75],
      [5.25, 11.45],
      [10.6, 7.65],
    ],
    deep: 10.6,
    ends: [-1, 6],
    rear: { floors: rearEast, xs: [0.5] },
    cellar: { xs: [2.4], w: 0.95, low: 0.08, high: 0.6 },
    stack: { back: 5.2, plan: [0.72, 1.9], top: 12.9, pots: [red, red, buff, red] },
    pipes: [0.14],
  }),
  // A little inside the wall of No 55, so that the two bricks do not share a plane.
  e(4.62, 4.98, warm, {
    floors: flipped(5).map((f, i) => ({ ...f, xs: i ? [0.95, 2.55, 4.1] : [1.4] })),
    top: 7,
    section: [
      [0, 7],
      [5, 10.35],
      [10.7, 6.7],
    ],
    deep: 10.7,
    cellar: { xs: [1.4], w: 0.95, low: 0.08, high: 0.5 },
    stoop: stoopOf(steps.no57),
    square: { tint: '#39525c' },
    stack: { back: 4.6, plan: [0.72, 1.7], top: 11.8, pots: [red, red, red] },
  }),
  // The same for the wall between No 57 and No 59
  e(9.62, 5.58, brown, {
    section: [
      [0, 6.75],
      [4.6, 9.2],
      [10.6, 6.2],
    ],
    deep: 10.6,
    ends: [6, -1],
    stoop: stoopOf(steps.no59),
    entry: { tint: '#49604f', ribs: 0, jambs: true },
    stack: { back: 4.1, plan: [0.72, 1.6], top: 10.9, pots: [red, red, red, '#4a423c'] },
  }),
  e(15.2, 6.3, sooty, {
    rear: { floors: rearEast, xs: [0.16] },
    stoop: stoopOf(steps.no61),
    entry: { tint: '#1c2430', ribs: 0, jambs: true },
    stack: { back: 4.1, plan: [0.72, 1.9], top: 10.7, pots: [buff, buff, buff, buff, buff, buff] },
  }),
  e(21.5, 5.9, warm, {
    rear: { floors: rearEast, xs: [0.19] },
    stoop: stoopOf(steps.no63),
    entry: { tint: '#efeee8', ribs: 0, jambs: true },
    stack: { back: 4.1, plan: [0.72, 1.7], top: 10.7, pots: [red, red, '#4a423c', red] },
    base: 0.9,
  }),
  e(27.4, 5.5, mellow, {
    shutters: [
      [0, 4, guard],
      [1, 4, guard],
    ],
    stoop: stoopOf(steps.no65),
    entry: { tint: '#1f2723', ribs: 0, jambs: true },
    base: 0.9,
    stack: { back: 4.1, plan: [0.72, 1.5], top: 10.8, pots: [buff, buff] },
    pipes: [27.5],
  }),
  e(32.9, 6.2, mellow, {
    floors: [
      { ...GE, xs: [4.1], w: 1.12 },
      { ...FE, xs: [1.3, 4.1], w: 1.08 },
    ],
    cellar: { xs: [4.1], w: 0.95, low: 0.08, high: 0.5 },
    section: [
      [0, 6.75],
      [4.1, 9.1],
      [7.7, 7.2],
    ],
    rear: { floors: rearEast, xs: [0.2] },
    stoop: stoopOf(steps.no67),
    square: { tint: '#b7babb', light: 0.42 },
    stack: { back: 4.1, plan: [0.72, 1.6], top: 10.8, pots: [red, red, red, red] },
  }),
  e(39.1, 6.3, mellow, {
    floors: [
      { ...GE, xs: [4] },
      { ...FE, xs: [1.35, 4.35] },
    ],
    cellar: { xs: [4], w: 1, low: 0.08, high: 0.5 },
    shutters: [[0, 4, '#5e7268']],
    section: [
      [0, 6.75],
      [4.1, 9],
      [7.7, 7.2],
    ],
    stoop: stoopOf(steps.no69),
    square: { tint: '#54685c', light: 0.42 },
    stack: { back: 3.7, plan: [0.78, 1.8], top: 11.1, pots: [buff, buff, buff] },
    pipes: [45.25],
  }),
]

/** The east end: brick arches in place of lintels, a string course, a hip and the door round the corner. */
function seventyOne(k: Kit, base: number, grade: Grade) {
  const l = 45.4,
    r = rows.east.w,
    w = r - l,
    deep = 9.95,
    g = grade(48.3, 0.4),
    E = g + 6.7,
    R = g + 8.95,
    tone = mellow
  brick(
    k,
    [l, 0],
    [r, 0],
    base,
    E,
    tone,
    [1.45, 4.35].flatMap((x) => [
      opening(x, 1.12, g + 1.25, g + 3.2, 0.12),
      opening(x, 1.12, g + 4.35, g + 6.15, 0.12),
      opening(x, 0.95, grade(l + x, 0.2) + 0.06, grade(l + x, 0.2) + 0.62, 0.12),
    ]),
    (o) => {
      if (o.head < g + 1.1) return lowLight(k, o, 3)
      sash(k, o, Math.round(o.x), 3, 2)
      gauged(k, o)
    },
    white
  )
  k.box(l + w / 2, g + 4.12, 0.012, w, 0.05, 0.05, 'stock:#9a917c')
  const side = (d: number) => g + d
  const y = grade(r + 0.6, -6)
  brick(
    k,
    [r, 0],
    [r, -deep],
    base,
    E,
    tone,
    [
      ...[2.4, 5.9, 8.7].map((x) => opening(x, 1.05, side(4.35), side(6.15), 0.12)),
      { ...opening(2.5, 1.02, side(1.1), side(3.25), 0.14), kind: 'blind' } as Opening,
      doorway(6.2, y + 0.75),
    ],
    (o) => {
      if ('kind' in o) {
        panel(k, o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, tone, 0.75, 0.6)
        gauged(k, o)
        return k.box(o.x, o.sill - 0.04, 0.03, o.w + 0.16, 0.1, 0.2, 'stone:#b9b1a0')
      }
      if (o.sill < g + 2) {
        archedDoor(k, o, tone, { tint: '#e9e8e2', ribs: 0, jambs: true })
        return stoop(k, { high: 0.75 } as Stoop, o.x, y)
      }
      sash(k, o, 1)
      gauged(k, o)
    },
    white
  )
  k.box(r + 0.012, g + 4.12, -deep / 2, 0.05, 0.05, deep, 'stock:#9a917c')
  k.box(r + 0.012, g + 0.35, -deep / 2, 0.04, 0.9, deep - 0.02, 'plaster:#b9b2a2')
  // One slope to the street and one behind, with a hip at the end.
  const O = 0.18,
    pitch = (R - E) / 4.1,
    e0 = E - O * pitch,
    P = (x: number, h: number, z: number): Point => [x, h, z],
    end = r - 3.2,
    B = -7.7,
    behind = g + 7.2
  slope(k, slate, P(l, e0, O), P(r + O, e0, O), P(end, R, -4.1), P(l, R, -4.1))
  slope(k, slate, P(r + O, e0, O), P(r + O, e0, -deep - O), P(end, R, -deep + 3.4), P(end, R, -4.1))
  slope(k, slate, P(r + O, e0, -deep - O), P(46.5 - O, e0, -deep - O), P(end, R, -deep + 3.4))
  slope(k, slate, P(l, behind, B - 0.14), P(l, R, -4.1), P(end, R, -4.1), P(end, R, -deep + 3.4), P(46.5 - O, e0, -deep - O), P(46.5 - O, behind, B - 0.14)) // prettier-ignore
  for (const [p, q] of [[P(r + O, e0, O), P(end, R, -4.1)], [P(r + O, e0, -deep - O), P(end, R, -deep + 3.4)]]) k.rod(p[0], p[1] + 0.03, p[2], q[0], q[1] + 0.03, q[2], 0.06, 'slate:#6f6f72', 6) // prettier-ignore
  ridgeTiles(k, l, end, 4.1, R)
  brick(k, [46.5, -deep], [46.5, B], base, E, tone, [opening(1.1, 0.9, g + 4.3, g + 5.8, 0.1)], (o) => sash(k, o, 1))
  back(k, [46.5, r], -deep, base, E, tone, [opening(2.3, 1, g + 4.2, g + 5.8, 0.1), opening(2.3, 1.1, g + 1.2, g + 2.9, 0.1)]) // prettier-ignore
  brick(k, [46.5, B], [l, B], base, behind, tone)
  gable(k, [l, B], [l, 0], g + 6, [[0, behind - 0.04], [3.6, R - 0.04], [-B, E - 0.04]], tone)
  gable(k, [46.5, B + 0.4], [46.5, -deep], E - 0.4, [[0, E + 0.5], [2.6, E - 0.02]], tone)
  eavesLine(k, l, r + 0.12, E)
  k.box(r + 0.17, E - 0.05, -deep / 2, 0.12, 0.1, deep + 0.2, dark)
  k.box((46.5 + r) / 2, E - 0.05, -deep - 0.17, r - 46.5 + 0.3, 0.1, 0.12, dark)
  downpipe(k, l + 0.12, 0, grade(l, 0.2), E - 0.1, dark)
}

export function maidsEastRow(k: Kit, site: Feature) {
  onLine(k, site, rows.east.a, rows.east.b, (base, grade) => {
    // The west wall of No 55 has its door, so it is drawn below as far as the eaves.
    const wall = grade(east[0].w / 2, 0.4) + 7.59
    for (const h of east) town(k, h === east[0] ? { ...h, ends: [wall, 6] } : h, base, grade)
    seventyOne(k, base, grade)
    // The gable of No 55 on Brunswick Terrace: a white door in a round head and two stair windows over it.
    const h = east[0],
      g = grade(h.w / 2, 0.4),
      deep = h.deep,
      x = deep - 5.2,
      foot = grade(-0.4, -5.2) + 0.46
    // Brick up to the eaves with the door in it. The house draws the triangle above.
    const E = g + 7.6
    brick(k, [0, -deep], [0, 0], base, E, sooty, [doorway(x, foot)], (o) => {
      archedDoor(k, o, sooty, { tint: '#e6e4dc', jambs: true })
      k.box(o.x, o.sill - 0.13, 0.2, 1.3, 0.26, 0.44, 'stone:#8f8a7d')
      k.box(o.x - 0.05, o.sill - 0.36, 0.3, 1.5, 0.26, 0.62, 'stone:#a19a8a')
      k.rod(o.x - 0.62, o.sill + 0.95, 0.05, o.x - 0.62, o.sill + 0.66, 0.52, 0.02, white, 6)
      k.rod(o.x - 0.62, o.sill + 0.66, 0.52, o.x - 0.62, o.sill - 0.24, 0.52, 0.02, white, 6)
    })
    k.at(0, 0, -5.2, -Math.PI / 2, () => {
      stairWindow(k, 0, g + 4.35, 0.98, 2.5)
      stairWindow(k, 0, g + 7.55, 0.9, 1.9)
      // Iron ties.
      for (const [u, v] of [[-1.9, 4.3], [2.1, 4.35], [1.9, 9.1]]) for (const s of both) k.box(u, g + v, 0.03, 0.05, 0.42, 0.04, dark, 0, 0, s * 0.6) // prettier-ignore
    })
    k.box(-0.02, g + 4.75, -2.1, 0.05, 0.26, 1.5, '#e6e4dc')
    k.at(-0.05, g + 4.75, -2.1, -Math.PI / 2, () => k.sign(0, 0, 0.004, 1.42, 0.2, 'BRUNSWICK TERRACE', '#e6e4dc', '#24262a'))
    // Verge boards.
    const v0 = h.section
    for (let i = 1; i < v0.length; i++) {
      const [[d, y], [f, u]] = [v0[i - 1], v0[i]] as [Section[0], Section[0]]
      k.rod(-0.05, g + y - 0.06, -d, -0.05, g + u - 0.06, -f, 0.05, dark, 5)
    }
    const y = (u: number, z: number) => grade(u, z)
    const a = y(17, -14)
    outshot(k, [14.35, 16.4], [-10.6, -13.1], base, [a + 2.6, a + 2.3], brown)
    outshot(k, [15.25, 19.4], [-7.7, -13.2], base, [a + 7, a + 5.1], sooty, [opening(2, 1, a + 3.6, a + 4.9, 0.1), opening(1.2, 0.95, a + 0.1, a + 2.3, 0.1), opening(3, 1, a + 0.9, a + 2.3, 0.1)]) // prettier-ignore
    outshot(k, [19.4, 21.05], [-7.7, -8.9], base, [a + 2.7, a + 2.4], sooty)
    outshot(k, [21.05, 25.05], [-7.7, -13.7], base, [a + 7, a + 5], warm, [opening(2, 1, a + 3.3, a + 4.6, 0.1), opening(1.1, 0.95, a + 0.1, a + 2.3, 0.1), opening(3, 1, a + 0.9, a + 2.3, 0.1)]) // prettier-ignore
    const c = y(35.3, -13)
    outshot(k, [33.95, 36.65], [-7.7, -12.4], base, [c + 6.6, c + 4.7], mellow, [opening(1.4, 1, c + 3.2, c + 4.4, 0.1), opening(1.4, 1.1, c + 0.9, c + 2.3, 0.1)]) // prettier-ignore
  })
  return true
}
