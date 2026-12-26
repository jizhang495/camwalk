import type { Feature, Vec2 } from '../../geo'
import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { back } from './dollsVillas'
import { dark, lead, sash, slate, eavesLine } from './dollsCloseParts'
import { chimney, ridgeTiles, roof, type Section } from './earlStreetParts'
import { buff, casedDoor, flatDormer, outshot, red, stone, stoop, wedge, white } from './maidsRowParts'
import { bays, fronts, stoops } from './maidsRowPlan'
import { brick, downpipe, gable, onFront } from './parkerParts'
import { slope } from './wesleyCourt'

// 24, 26, 28 and 30 Maids' Causeway, before 1830, buildings of local interest. The council's
// appraisal of the Kite describes them (draft of 2013, appendix 2):
// https://democracy.cambridge.gov.uk/documents/s22224/Kite%20Appendix%202_CAA.pdf
// Nos 24 to 28 were one symmetrical terrace of two storeys over a half basement with attics:
// six steps to each door, flat arches, and one stone sill course across all three. No 24 has
// a door with a three-paned light, and a mansard at its right-hand corner with a dormer. No 26
// has a slate mansard with two dormers and a white door. No 28 has a stone bay of three
// storeys on its left side, with carved borders, and six panels in its door. No 30 has three
// storeys over a basement, a single bay on the ground floor and a doorcase of carved pilasters.
// Heights, the bay and the wing along Fair Street follow the 2022 height survey. No photograph
// of the fronts was found, so the places of the windows and doors, and their colours, are
// estimates. No 24 mirrors No 28 as in a symmetrical terrace.
const gault = 'stock:#d5d7c7',
  sooty = 'stock:#c0c2b3',
  rubbed = '#e9e6dc',
  ashlar = 'portland:#e4dac4',
  carved = 'portland:#d5cab1'
const both = [-1, 1]
const upper = { low: 4.55, head: 6.35 },
  lower = { low: 1.55, head: 3.5 }
const twelve = (x: number, at: { low: number; head: number }, g: number, w = 1.06): Opening => opening(x, w, g + at.low, g + at.head, 0.13)

/** Stone bay with three sides, one sash in each, and a panel below every window. */
function stoneBay(k: Kit, { x, half, front, out }: { x: number; half: number; front: number; out: number }, base: number, tiers: Vec2[], top: number) {
  const corners: Vec2[] = [
    [x - half, 0],
    [x - front, out],
    [x + front, out],
    [x + half, 0],
  ]
  for (let i = 1; i < 4; i++) {
    const [a, b] = [corners[i - 1], corners[i]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      wide = i === 2 ? w - 0.42 : w - 0.4
    brick(
      k,
      a,
      b,
      base,
      top,
      ashlar,
      tiers.map(([low, head]) => opening(w / 2, wide, low, head, 0.1)),
      (o) => {
        sash(k, o, i, i === 2 ? 2 : 1, 1)
        // A carved border runs round each window.
        for (const s of both) k.box(o.x + s * (o.w / 2 + 0.06), (o.sill + o.head) / 2, 0.012, 0.09, o.head - o.sill + 0.2, 0.04, carved)
        k.box(o.x, o.head + 0.1, 0.02, o.w + 0.22, 0.14, 0.06, carved)
        k.box(o.x, o.sill - 0.14, 0.02, o.w + 0.2, 0.12, 0.07, carved)
      },
      white
    )
    // Courses over each tier and the cornice.
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      for (const [, head] of tiers) k.box(0, head + 0.36, 0.035, w + 0.05, 0.13, 0.12, carved)
      k.box(0, top - 0.05, 0.08, w + 0.1, 0.16, 0.22, ashlar)
    })
  }
  const peak: Point = [x, top + 0.42, 0],
    ring: Point[] = corners.map(([u, v]) => [x + (u - x) * 1.06, top + 0.03, v ? v + 0.1 : 0])
  for (let i = 1; i < 4; i++) slope(k, lead, ring[i - 1], ring[i], peak)
}
const doors = (k: Kit, tint: string, light = 0.36) => (o: Opening) => {
  casedDoor(k, o, tint, { light })
  for (const s of both) k.box(o.x + s * 0.16, o.head - light / 2, 0.045 - o.depth, 0.022, light, 0.014, white)
}

/** Nos 24 to 28: a front between two party walls with the sill course, blind parapet and slates. */
function front(k: Kit, [l, r]: Vec2, base: number, g: number, tone: string, tops: number[], grounds: number[], door: { x: number; tint: string }, high: number, cellars: number[]) {
  const top = g + 8.05
  const holes: (Opening & { door?: boolean })[] = [
    ...tops.map((x) => twelve(x - l, upper, g)),
    ...grounds.map((x) => twelve(x - l, lower, g)),
    ...cellars.map((x) => opening(x - l, 1, g + 0.1, g + 0.72, 0.12)),
    { ...opening(door.x - l, 1, g + high, g + high + 2.48, 0.18), door: true },
  ]
  brick(k, [l, 0], [r, 0], base, top, tone, holes, (o) => {
    if ((o as { door?: boolean }).door) return doors(k, door.tint)(o)
    if (o.head < g + 1) {
      sash(k, o, 1, 3, 1)
      return wedge(k, o, 0.16, 0.1, rubbed)
    }
    sash(k, o, Math.round(o.x * 3))
    wedge(k, o, 0.27, 0.13, rubbed)
  })
  k.box((l + r) / 2, g + upper.low - 0.11, 0.03, r - l, 0.15, 0.1, stone)
  eavesLine(k, l, r, top)
}

/** Nos 26 and 28, seen from the left: No 28 with its bay, then No 26. */
export function twentyEight(k: Kit, site: Feature) {
  onFront(k, site, fronts.n26.edge, (w, base, grade) => {
    const mid = 5.95,
      deep = 9.2,
      g = grade(4, 0.4),
      top = g + 8.05
    front(k, [0, mid], base, g, gault, [4.45], [], { x: stoops.no28.x, tint: '#28342f' }, stoops.no28.high, [])
    front(k, [mid, w], base, g, 'stock:#dadccd', [7.25, 9.95], [9.95], { x: stoops.no26.x, tint: '#e9e7df' }, stoops.no26.high, [9.95])
    // The small light beside the steps of No 26 is blind.
    k.box(8.35, g + 0.45, -0.04, 0.6, 0.5, 0.1, 'stock:#b9bfb0')
    wedge(k, opening(8.35, 0.6, g + 0.2, g + 0.72, 0.1), 0.15, 0.08, rubbed)
    for (const s of [stoops.no28, stoops.no26]) stoop(k, s, s.x, g, { rails: false })
    for (const s of [stoops.no28, stoops.no26]) plainRails(k, s.x, g)
    // A carved name stone, left blank here.
    k.box(4.45, g + 4.12, 0.02, 0.9, 0.24, 0.05, carved)
    const bay = bays.no28,
      foot = Math.min(base, grade(bay.x, bay.out) - 0.2)
    stoneBay(k, bay, foot, [
      [g + 0.35, g + 1.05],
      [g + 1.72, g + 3.42],
      [g + 4.62, g + 6.3],
    ], g + 7.3)
    const high: Section = [
        [0, g + 8.05],
        [1.4, g + 10.25],
        [4.4, g + 11.25],
        [deep, g + 9.2],
      ],
      flat: Section = [
        [0, g + 8.05],
        [0.95, g + 9.45],
        [1.4, g + 9.65, 'matte:#6a6d70'],
        [deep - 0.6, g + 9.55],
        [deep, g + 8.4],
      ]
    roof(k, { l: 0, r: mid, L: 0, R: mid, dl: deep, dr: deep }, high, gault, { ends: [base, top - 0.5] })
    roof(k, { l: mid, r: w, L: mid, R: w, dl: deep, dr: deep }, flat, gault, { ends: [top - 0.5, top - 0.5] })
    ridgeTiles(k, 0, mid, 4.4, g + 11.25)
    flatDormer(k, 4.3, -0.62, g + 8.55, { w: 1.02, h: 1.25, deep: 1.4, cheek: lead })
    for (const x of [7.35, 9.95]) flatDormer(k, x, -0.32, g + 8.3, { w: 1.02, h: 1.2, deep: 1.3, cheek: lead })
    chimney(k, mid, 4.3, [0.72, 1.7], g + 8.5, g + 12.55, [red, buff, red, buff], gault)
    chimney(k, w - 0.36, 4.4, [0.66, 1.6], g + 8.5, g + 11.85, [buff, red, red, buff], gault)
    chimney(k, 0.36, 4.4, [0.66, 1.6], g + 9.5, g + 12.7, [red, red, red], gault)
    downpipe(k, mid, 0, grade(mid, 0.2), top - 0.1, dark)
    back(k, [0, mid], -deep, base, g + 9.2, gault, rears(g, mid))
    back(k, [mid, w], -deep, base, g + 8.4, gault, rears(g, w - mid))
    const low = grade(w / 2, -11.6)
    outshot(k, [0.02, w - 0.15], [-deep, -11.01], base, [low + 3.2, low + 2.6], gault, [
      opening(2, 1.1, low + 1, low + 2.1, 0.1),
      opening(4.4, 0.9, low + 0.1, low + 2.15, 0.1),
      opening(8.4, 1.1, low + 1, low + 2.1, 0.1),
    ])
  })
  return true
}
const rears = (g: number, w: number) => [0.28, 0.74].map((f) => opening(f * w, 1, g + 4.8, g + 6.5, 0.1))

/** Plain wrought rails on both sides of a flight. */
function plainRails(k: Kit, x: number, g: number, high = 1.12) {
  for (const s of both) {
    const u = x + s * 0.6,
      end = 0.92 + 5 * 0.27 - 0.1
    k.rod(u, g + high + 0.88, 0.03, u, g + high + 0.88, 0.9, 0.018, dark, 5)
    k.rod(u, g + high + 0.88, 0.9, u, g + 1.08, end, 0.018, dark, 5)
    for (let i = 0; i <= 14; i++) {
      const z = 0.08 + (i / 14) * (end - 0.08),
        foot = z < 0.9 ? high : high - ((z - 0.9) / (end - 0.9)) * (high - 0.2)
      k.box(u, g + foot + 0.44, z, 0.016, 0.88, 0.016, dark)
    }
  }
}

/** No 24 on the corner, with a mansard that turns down to Fair Street and a long wing behind it. */
export function twentyFour(k: Kit, site: Feature) {
  onFront(k, site, fronts.n24.edge, (w, base, grade) => {
    const g = grade(w / 2, 0.4),
      deep = 9.1,
      top = g + 8.05,
      s = stoops.no24
    front(k, [0, w], base, g, gault, [1.35, 5.05, 8.5], [5.05, 8.5], { x: s.x, tint: '#25333f' }, s.high, [5.05, 8.5])
    stoop(k, s, s.x, g, { rails: false })
    plainRails(k, s.x, g)
    // Wing along Fair Street: its corners in the frame of the front.
    const wing: [Vec2, Vec2, Vec2, Vec2] = [
      [2.12, -9.1],
      [7.2, -9.1],
      [6.77, -17.83],
      [1.84, -17.52],
    ]
    const turn = g + 10.35,
      flat = g + 10.75,
      a = 1.35
    // Slates: front, west end, back, then the low top.
    const P = (x: number, y: number, d: number): Point => [x, y, -d]
    const o = 0.16
    slope(k, slate, P(0, top - 0.25, -o), P(w + o, top - 0.25, -o), P(w - a, turn, a), P(0, turn, a))
    slope(k, slate, P(w + o, top - 0.25, -o), P(w + o, top - 0.25, deep + o), P(w - a, turn, deep - a), P(w - a, turn, a))
    slope(k, slate, P(w + o, top - 0.25, deep + o), P(0, top - 0.25, deep + o), P(0, turn, deep - a), P(w - a, turn, deep - a))
    const top1 = P(0, flat, deep / 2),
      top2 = P(w - 4.2, flat, deep / 2)
    slope(k, slate, P(0, turn, a), P(w - a, turn, a), top2, top1)
    slope(k, slate, P(w - a, turn, a), P(w - a, turn, deep - a), top2)
    slope(k, slate, P(w - a, turn, deep - a), P(0, turn, deep - a), top1, top2)
    gable(k, [0, -deep], [0, 0], base, [
      [0, top],
      [a, turn - 0.04],
      [deep / 2, flat - 0.04],
      [deep - a, turn - 0.04],
      [deep, top],
    ], gault)
    // West side, to Fair Street: blank but for two sashes and a door to the yard.
    const west = [
      twelve(2.3, upper, g),
      twelve(6.9, upper, g),
      twelve(2.3, lower, g),
      opening(6.6, 1, grade(w + 0.3, -2.5) + 0.12, grade(w + 0.3, -2.5) + 2.35, 0.14),
    ]
    const paint = (q: Opening) => {
      if (q.sill < g + 1) return doors(k, '#3b4a42', 0.3)(q)
      sash(k, q, 2)
      wedge(k, q, 0.27, 0.13, rubbed)
    }
    brick(k, [w, 0], [w, -deep], base, top, gault, west.map((q) => ({ ...q, x: deep - q.x })), paint)
    k.box(w + 0.1, top - 0.03, -deep / 2, 0.12, 0.1, deep, dark)
    back(k, [0, w], -deep, base, top, gault, [opening(1.2, 1, g + 4.7, g + 6.4, 0.1), opening(1.2, 0.9, grade(8.8, -9.8) + 0.1, grade(8.8, -9.8) + 2.2, 0.1)])
    const [, q, r, t] = wing,
      eaves = g + 8.25,
      ridge = g + 10.5,
      mid = (p: Vec2, v: Vec2): Vec2 => [(p[0] + v[0]) / 2, (p[1] + v[1]) / 2],
      m = mid(wing[0], q),
      n = mid(r, t),
      flank = Math.hypot(r[0] - q[0], r[1] - q[1])
    const row = [1.6, 4.3, 7].flatMap((x) => [
      opening(x, 1, g + 4.7, g + 6.4, 0.12),
      ...(x === 4.3 ? [] : [opening(x, 1, g + 1.5, g + 3.3, 0.12)]),
    ])
    brick(k, q, r, base, eaves, sooty, [...row, opening(4.3, 0.96, grade(7.4, -13.4) + 0.1, grade(7.4, -13.4) + 2.35, 0.14)], paint)
    brick(k, t, wing[0], base, eaves, sooty, row.filter((x) => x.sill > g + 4), paint)
    brick(k, r, t, base, eaves, sooty)
    gable(k, r, t, eaves, [[0, eaves], [Math.hypot(r[0] - t[0], r[1] - t[1]) / 2, ridge - 0.04], [Math.hypot(r[0] - t[0], r[1] - t[1]), eaves]], sooty)
    const e = 0.14,
      drop = (e * (ridge - eaves)) / 2.5
    slope(k, slate, [r[0] + e, eaves - drop, r[1] - e], [q[0] + e, eaves - drop, q[1] + 0.2], [m[0], ridge, m[1] + 3.4], [n[0], ridge, n[1] - e])
    slope(k, slate, [wing[0][0] - e, eaves - drop, wing[0][1] + 0.2], [t[0] - e, eaves - drop, t[1] - e], [n[0], ridge, n[1] - e], [m[0], ridge, m[1] + 3.4])
    k.box((m[0] + n[0]) / 2, ridge + 0.02, (m[1] + n[1]) / 2 + 1, 0.19, 0.09, flank + 2, 'slate:#77767a')
    chimney(k, n[0], -n[1] - 0.45, [1.5, 0.66], g + 8.6, g + 11.9, [red, buff, red], sooty)
    chimney(k, w - 2.2, 4.6, [1.5, 0.7], g + 9.6, g + 12.3, [buff, red, buff, red], gault)
    flatDormer(k, w - 2.6, -0.5, g + 8.5, { w: 1.05, h: 1.25, deep: 1.4, cheek: lead })
    // The yard east of the wing, one low room.
    const low = grade(8.8, -10.4)
    outshot(k, [7.25, 9.75], [-deep, -11.04], base, [low + 2.7, low + 2.2], sooty, [opening(1.2, 0.9, low + 0.1, low + 2.05, 0.1)])
    outshot(k, [0, 2.1], [-deep, -11.04], base, [low + 2.7, low + 2.2], sooty, [])
    downpipe(k, w - 0.15, 0, grade(w - 0.1, 0.2), top - 0.1, dark)
  })
  return true
}

/** No 30, the end of the terrace, set back from No 28. */
export function thirty(k: Kit, site: Feature) {
  onFront(k, site, fronts.n30.edge, (w, base, grade) => {
    const g = grade(w / 2, 0.4),
      top = g + 10.7,
      deep = 9,
      s = stoops.no30,
      bay = bays.no30
    const lights = [1.85, 4.95].flatMap((x) => [
      opening(x, 1.04, g + 4.8, g + 6.65, 0.13),
      opening(x, 1, g + 7.75, g + 9.3, 0.13),
    ])
    brick(k, [0, 0], [w, 0], base, top, sooty, [...lights, opening(s.x, 1.02, g + s.high, g + s.high + 2.6, 0.2)], (o) => {
      if (o.sill < g + 2) return casedDoor(k, o, '#262d3a', { light: 0.3, reeds: 3, blocks: true })
      sash(k, o, Math.round(o.x))
      wedge(k, o, 0.27, 0.13, rubbed)
    })
    stoop(k, s, s.x, g, { rails: false })
    stoneBay(k, bay, Math.min(base, grade(bay.x, bay.out) - 0.2), [[g + 1.35, g + 3.35]], g + 4.2)
    const section: Section = [
      [0, top],
      [4.1, g + 12.15],
      [deep, g + 9.95],
    ]
    roof(k, { l: 0, r: w, L: 0, R: w, dl: deep, dr: deep }, section, sooty, { ends: [g + 7.6, g + 7.4] })
    ridgeTiles(k, 0, w, 4.1, g + 12.15)
    eavesLine(k, 0, w, top)
    chimney(k, w - 0.36, 4.2, [0.7, 1.6], g + 10.5, g + 13.6, [red, buff, red, red], sooty)
    downpipe(k, w - 0.2, 0, grade(w - 0.2, 0.2), top - 0.1, dark)
    back(k, [0, w], -deep, base, g + 9.95, sooty, [1.7, 4.9].flatMap((x) => [opening(x, 1, g + 4.9, g + 6.5, 0.1), opening(x, 1, g + 7.6, g + 9, 0.1)]))
    const low = grade(w / 2, -12.8)
    outshot(k, [0.1, w - 0.05], [-deep, -12.05], base, [low + 4.6, low + 2.7], sooty, [
      opening(2, 1.2, low + 0.95, low + 2.15, 0.1),
      opening(4.8, 0.92, low + 0.1, low + 2.15, 0.1),
    ])
  })
  return true
}
