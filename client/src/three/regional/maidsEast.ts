import type { Feature, Vec2 } from '../../geo'
import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { back } from './dollsVillas'
import { dark, eavesLine, sash, slate } from './dollsCloseParts'
import { chimney, ridgeTiles, roof, type Section } from './earlStreetParts'
import { arch, buff, casedDoor, house, outshot, red, stoop, wedge, white, type Floor, type Home } from './maidsRowParts'
import { fronts, stoops } from './maidsRowPlan'
import { brick, downpipe, gable, onFront } from './parkerParts'
import { slope } from './wesleyCourt'

// 52 to 62 Maids' Causeway, east of the footpath to Salmon Lane. The council's appraisal of
// the Kite (draft of 2013) calls No 52 a rendered building, praises the iron railings before
// Nos 58, 60 and 62, and dates the terrace with its neighbours to the early 19th century:
// https://democracy.cambridge.gov.uk/documents/s22224/Kite%20Appendix%202_CAA.pdf
// Heights, roofs, stacks and wings follow the 2022 height survey. No photograph of these fronts
// was found. Their windows, doors and colours follow the houses of 32 to 50 next door and
// are estimates.
const gault = 'stock:#bcb9ac',
  sooty = 'stock:#a9a79d',
  cream = 'plaster:#e9e0c6'
const light = (x: number, low: number, head: number, w = 1) => opening(x, w, low, head, 0.13)

/** No 52, rendered, with a long wing at the back on its west side. */
export function fiftyTwo(k: Kit, site: Feature) {
  onFront(k, site, fronts.n52.edge, (w, base, grade) => {
    const s = stoops.no52,
      g = grade(s.x, 0.4),
      top = g + 6.1,
      ridge = g + 7.25,
      deep = 4.25,
      far = -12.72,
      l = 2.88
    brick(k, [0, 0], [w, 0], base, top, cream, [
      ...[1.75, 5.3].map((x) => light(x, g + 3.75, g + 5.25)),
      light(1.75, g + 1, g + 2.65, 1.1),
      opening(s.x, 1, g + s.high, g + s.high + 2.4, 0.16),
    ], (o) => {
      if (o.sill < g + 0.9) return casedDoor(k, o, '#39525c', { light: 0.3 })
      sash(k, o, 1)
    }, white)
    stoop(k, s, s.x, g, { rails: false })
    // The front range has a ridge along the street with hips, and the wing runs back from it.
    const o = 0.2,
      c = deep / 2,
      e = top - (o * (ridge - top)) / c,
      p = 0.2
    const A: Point = [-p, e, o],
      B: Point = [w + p, e, o],
      C: Point = [w + p, e, -deep],
      D: Point = [-p, e, -deep - o],
      R1: Point = [c, ridge, -c],
      R2: Point = [w - c, ridge, -c]
    slope(k, slate, A, B, R2, R1)
    slope(k, slate, B, C, R2)
    slope(k, slate, D, A, R1)
    const mid = (l + w) / 2,
      end: Point = [mid, ridge - 0.05, far - o],
      join: Point = [mid, ridge - 0.05, -c]
    slope(k, slate, C, [w + p, e, far - o], end, join)
    slope(k, slate, C, join, R2)
    slope(k, slate, [l - 0.12, e, far - o], [l - 0.12, e, -deep - o], join, end)
    slope(k, slate, [l - 0.12, e, -deep - o], D, R1, join)
    ridgeTiles(k, c, w - c, c, ridge)
    k.box(mid, ridge - 0.03, (far - c) / 2, 0.19, 0.09, -far - c, 'slate:#77767a')
    brick(k, [w, 0], [w, far], base, top, cream, [light(6.5, g + 3.8, g + 5.1, 0.9), light(9.8, g + 3.8, g + 5.1, 0.9), light(9.8, g + 1, g + 2.4)], (q) => sash(k, q, 2), white)
    brick(k, [0, -deep], [0, 0], base, top, cream)
    brick(k, [l, -deep], [0, -deep], base, top, cream, [light(1.4, g + 1.1, g + 2.5, 0.95)], (q) => sash(k, q, 3), white)
    const y = grade(1.4, -8)
    brick(k, [l, far], [l, -deep], base, top, cream, [light(2.4, g + 3.7, g + 5.1), light(5.8, g + 3.7, g + 5.1), opening(4.1, 1.8, y + 0.1, y + 2.25, 0.12)], (q) => {
      if (q.sill > g + 2) return sash(k, q, 4)
      casedDoor(k, q, '#dfe0da', { light: 0.05 })
    }, white)
    const wide = w - l
    brick(k, [w, far], [l, far], base, top, cream, [light(wide / 2, g + 3.7, g + 5.1, 1.1), light(wide / 2, g + 1, g + 2.6, 1.4)], (q) => sash(k, q, 5), white)
    gable(k, [w, far], [l, far], top, [[0, top], [wide / 2, ridge - 0.09], [wide, top]], cream)
    eavesLine(k, -0.12, w + 0.12, top)
    k.box(w + 0.17, top - 0.05, far / 2, 0.11, 0.1, -far, dark)
    chimney(k, mid - 0.3, 6.6, [0.66, 1.2], g + 6.2, g + 8.3, [buff, buff], cream, 0.5)
    downpipe(k, 0.15, 0, grade(0.2, 0.2), top - 0.1, dark)
  })
  return true
}

/** Two storeys, a door and a sash under two more, with the roof along the street. */
type Small = { edge: number; w: number; tone: string; eaves: number; ridge: number; deep: number; window: number; stoop: (typeof stoops)[keyof typeof stoops]; tint: string }
function cottage(k: Kit, site: Feature, s: Small, rest: (g: number, base: number, grade: (x: number, z: number) => number) => void) {
  onFront(k, site, s.edge, (_, base, grade) => {
    const g = grade(s.stoop.x, 0.4),
      top = g + s.eaves,
      { w, tone, deep } = s
    brick(k, [0, 0], [w, 0], base, top, tone, [
      ...[s.window, s.stoop.x].map((x) => light(x, g + 3.85, g + 5.5)),
      light(s.window, g + 1.02, g + 2.82, 1.06),
      opening(s.stoop.x, 2 * arch.half, g + s.stoop.high, g + s.stoop.high + 2.55, 0.18),
    ], (o) => {
      if (o.sill < g + 0.9) {
        casedDoor(k, o, s.tint, { light: 0.32 })
        return
      }
      sash(k, o, Math.round(o.x))
      wedge(k, o)
    }, white)
    stoop(k, s.stoop, s.stoop.x, g, { rails: false })
    const section: Section = [
      [0, top],
      [deep / 2, g + s.ridge],
      [deep, top - 0.15],
    ]
    roof(k, { l: 0, r: w, L: 0, R: w, dl: deep, dr: deep }, section, tone, { ends: [base, base] })
    ridgeTiles(k, 0, w, deep / 2, g + s.ridge)
    eavesLine(k, 0, w, top)
    back(k, [0, w], -deep, base, top - 0.15, tone, [light(w - s.window, g + 3.8, g + 5.3)])
    rest(g, base, grade)
  })
  return true
}
/** Half of the long wing which Nos 54 and 56 share. Its slates rise to the wall between them. */
function half(k: Kit, [l, r]: Vec2, [near, far]: Vec2, base: number, g: number, rise: 1 | -1, tone: string, grade: (x: number, z: number) => number) {
  const [low, high] = [g + 5.35, g + 7.05],
    yl = rise > 0 ? low : high,
    yr = rise > 0 ? high : low,
    o = 0.14,
    y = grade(rise > 0 ? l - 0.5 : r + 0.5, (near + far) / 2)
  slope(
    k,
    slate,
    [l - (rise > 0 ? o : 0), yl - (rise > 0 ? 0.06 : 0), near + 0.4],
    [l - (rise > 0 ? o : 0), yl - (rise > 0 ? 0.06 : 0), far - o],
    [r + (rise > 0 ? 0 : o), yr - (rise > 0 ? 0 : 0.06), far - o],
    [r + (rise > 0 ? 0 : o), yr - (rise > 0 ? 0 : 0.06), near + 0.4]
  )
  const long = near - far,
    holes = [1.8, 5.2].flatMap((x) => [light(x, g + 3.4, g + 4.7, 0.95), light(x, y + 1, y + 2.4)])
  const draw = (o: Opening) => {
    if (o.sill < y + 0.5) return casedDoor(k, o, '#4c564e', { light: 0.3 })
    sash(k, o, Math.round(o.x))
  }
  const side = [...holes, ...(long > 8 ? [opening(long - 1.1, 0.95, y + 0.1, y + 2.35, 0.12)] : [])]
  if (rise > 0) {
    brick(k, [l, far], [l, near], base, low, tone, side, draw)
    brick(k, [r, near], [r, far], base, high - 0.03, tone)
  } else {
    brick(k, [r, near], [r, far], base, low, tone, side, draw)
    brick(k, [l, far], [l, near], base, high - 0.03, tone)
  }
  brick(k, [r, far], [l, far], base, low - 0.03, tone, [light((r - l) / 2, y + 1, y + 2.5, 1.2), light((r - l) / 2, g + 3.4, g + 4.7)], draw)
  gable(k, [r, far], [l, far], low - 0.03, [[0, yr - 0.04], [r - l, yl - 0.04]], tone)
  k.box(rise > 0 ? l - 0.18 : r + 0.18, low - 0.12, (near + far) / 2, 0.1, 0.1, long, dark)
}
export const fiftyFour = (k: Kit, site: Feature) =>
  cottage(k, site, { edge: fronts.n54.edge, w: 7.14, tone: gault, eaves: 6.45, ridge: 8.65, deep: 7.8, window: 2.1, stoop: stoops.no54, tint: '#2b3b34' }, (g, base, grade) => {
    half(k, [0, 3.93], [-7.8, -18.96], base, g, -1, 'stock:#c3beae', grade)
    const y = grade(5.5, -10.8)
    outshot(k, [3.95, 7.1], [-7.8, -10.28], base, [y + 2.9, y + 2.3], gault, [opening(1.6, 1.2, y + 0.95, y + 1.95, 0.1)])
    chimney(k, 6.75, 3.9, [0.68, 1.3], g + 6.5, g + 9.75, [red, buff, red], gault)
    downpipe(k, 6.95, 0, grade(6.9, 0.2), g + 6.35, dark)
  })
export const fiftySix = (k: Kit, site: Feature) =>
  cottage(k, site, { edge: fronts.n56.edge, w: 5.82, tone: 'stock:#b5b2a5', eaves: 6.6, ridge: 9.3, deep: 8.3, window: 4.05, stoop: stoops.no56, tint: '#5a2c2b' }, (g, base, grade) => {
    half(k, [2.08, 5.84], [-8.3, -18.98], base, g, 1, 'stock:#bdb8a8', grade)
    const y = grade(1, -10.4)
    outshot(k, [0.05, 2.05], [-8.3, -9.94], base, [y + 2.8, y + 2.3], gault, [opening(1, 0.9, y + 0.1, y + 2.15, 0.1)])
    chimney(k, 5.6, 4.1, [0.7, 1.4], g + 6.8, g + 10.6, [red, red, buff, red], 'stock:#b5b2a5')
    downpipe(k, 0.12, 0, grade(0.2, 0.2), g + 6.5, dark)
  })

/** Nos 62, 60 and 58, from the left: one terrace of three storeys. */
export function sixty(k: Kit, site: Feature) {
  const G: Omit<Floor, 'xs'> = { sill: 1.35, head: 3.2, w: 1.04 },
    F: Omit<Floor, 'xs'> = { sill: 4.35, head: 6.2, w: 1.02 },
    S: Omit<Floor, 'xs'> = { sill: 7.3, head: 8.8, w: 0.98 }
  const plan: [l: number, w: number, ridge: number, tint: string, s: (typeof stoops)[keyof typeof stoops], top: number, pots: string[]][] = [
    [0, 6.9, 11.6, '#23353f', stoops.no62, 12.9, [red, buff, red, buff, red]],
    [6.9, 6.6, 11.9, '#6b2b2a', stoops.no60, 13.1, [buff, red, red, buff]],
    [13.5, 7.27, 11.5, '#2f4338', stoops.no58, 12.8, [red, red, buff]],
  ]
  onFront(k, site, fronts.n58.edge, (w, base, grade) => {
    for (const [i, [l, wide, ridge, tint, s, top, pots]] of plan.entries()) {
      const h: Home = {
        l,
        w: wide,
        tone: i === 1 ? gault : sooty,
        floors: [
          { ...G, xs: [2] },
          { ...F, xs: [2, s.x - l - 0.25], guard: 'slim' },
          { ...S, xs: [2, s.x - l - 0.25] },
        ],
        cellar: { xs: [2], w: 1, high: 0.5 },
        top: 10.05,
        section: [
          [0, 10.05],
          [4.1, ridge],
          [8.6, 9.6],
        ],
        deep: 8.6,
        ends: [i ? 8.8 : base, i === 2 ? base : 8.8],
        stoop: s,
        entry: { tint, ribs: 5 },
        stack: { x: i === 2 ? l + wide - 0.36 : l + wide, back: 4.1, plan: [0.72, 1.7], top, pots },
        pipes: [l + wide - (i === 2 ? 0.15 : 0.02)],
        rear: { floors: [[7.1, 8.5], [4.3, 5.9], [1.3, 3]] },
      }
      house(k, h, base, grade)
    }
    chimney(k, 0.36, 4.2, [0.7, 1.6], grade(1, 0.4) + 9.7, grade(1, 0.4) + 12.7, [buff, red, buff], sooty)
    const a = grade(5, -11),
      b = grade(16, -13)
    outshot(k, [0.05, 5.4], [-8.6, -10.24], base, [a + 3.4, a + 2.7], sooty, [opening(1.6, 1, a + 0.95, a + 2.1, 0.1), opening(3.9, 0.9, a + 0.1, a + 2.15, 0.1)])
    outshot(k, [5.5, 10.8], [-8.6, -10.24], base, [a + 3.3, a + 2.7], gault, [opening(1.6, 1, a + 0.95, a + 2.1, 0.1), opening(3.9, 0.9, a + 0.1, a + 2.15, 0.1)])
    outshot(k, [10.85, 13.5], [-8.6, -12.46], base, [b + 7.4, b + 5.7], gault, [opening(1.3, 1, b + 3.7, b + 5.1, 0.1), opening(1.3, 1, b + 0.9, b + 2.4, 0.1)])
    outshot(k, [13.55, w - 3], [-8.6, -12.48], base, [b + 3.2, b + 2.4], sooty, [opening(2, 1.6, b + 0.9, b + 2.05, 0.1)])
    outshot(k, [w - 3, w - 0.05], [-8.6, -12.5], base, [b + 7.2, b + 5.6], sooty, [opening(1.4, 1, b + 3.7, b + 5, 0.1), opening(1.4, 0.92, b + 0.1, b + 2.2, 0.1)])
  })
  return true
}
