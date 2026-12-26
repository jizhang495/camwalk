import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import {
  archLine,
  both,
  courtLead,
  courtPane,
  courtPipe,
  courtString,
  courtWhite,
  courtWorn,
  haunches,
  headAt,
  level,
  lift,
  moulding,
  roundDoor,
  sheet,
  wall,
  type Arch,
  type Hole,
} from './jesusWork'

// Shared work of the younger courts of Jesus College: the red ranges of
// Waterhouse (1869–70) and of Carpenter and Ingelow (1884–6), and the brown
// ranges of Morley Horder (1922–3 and 1928–30). They follow the old court
// with stone windows, strings and tall parapets, so the windows, pipes and
// quoins come from the helper of the old court.
// Heights are scaled from frontal photographs on the public laser survey.
// https://commons.wikimedia.org/wiki/File:JesusCollegeChapelCourt.jpg (2012, the east range)
// https://www.geograph.org.uk/photo/4261882 (28 August 2009, the south range)
// https://www.geograph.org.uk/photo/5382243 (14 January 2017, both ranges of 1928–30)
export const lateStone = 'portland:#ecdcc2',
  lateSlate = 'slate:#8f979d'

/** Ground level of a range in metres above the sea, from which its photographs are scaled. */
export type Datum = number
export const lower = (site: Feature, datum: Datum) => datum - foundationLevel(site)

/** Paint one side of an outline in metres from its left end, as seen from
 * outdoors. The wall is at z = 0 and the rooms lie behind it. */
export function rangeEdge(
  k: Kit,
  site: Feature,
  datum: Datum,
  a: Vec2,
  b: Vec2,
  paint: (w: number, base: number, step: (x: number) => number) => void
) {
  const shift = lower(site, datum),
    w = length(a, b),
    yaw = yawOf(a, b),
    inside = k.scope === 'building'
  const base = (inside ? -0.12 : wallProfile(a, b, foundationLevel(site), -0.12).base) - shift
  const step = (x: number) => {
    if (inside) return 0.02 - shift
    const u = a[0] + ((b[0] - a[0]) * x) / w + 0.3 * Math.sin(yaw),
      v = a[1] + ((b[1] - a[1]) * x) / w + 0.3 * Math.cos(yaw)
    return walkHeight(u, v) - datum + 0.02
  }
  k.at(a[0], shift, a[1], yaw, () => paint(w, base, step))
}
/** Heights from the datum in map space, for roofs and stacks. */
export const aloft = (k: Kit, site: Feature, datum: Datum, paint: () => void) =>
  k.at(0, lower(site, datum), 0, 0, paint)

export type LateLight = {
  /** Middle of the opening, foot of the glass and height of the lights. */
  x: number
  sill: number
  h: number
  /** Width over all lights and mullions. */
  w: number
  lights: number
  jamb?: number
  /** One arch over all lights with this rise, instead of the square head. */
  rise?: number
  /** Share of a light’s width that its own arched head rises. */
  rib?: number
  hood?: 'label' | 'arch' | 'none'
  /** Panes across and up each light. */
  panes: [number, number]
  /** Dark glass in lead without white sashes. */
  leaded?: boolean
  /** Middles of the transoms above the sill. */
  transoms?: number[]
  /** Flat arch of bricks on end over a square head. */
  relief?: string
}
export const lateHole = (o: LateLight): Hole => {
  const j = o.jamb ?? 0.24
  return { x: o.x, w: o.w + 2 * j, low: o.sill - 0.13, high: o.sill + o.h + j }
}
/** Stone window of the red ranges. It follows the window of the old court with
 * larger lights. The bonding stones lie flat, since these walls hold hundreds. */
export function lateLight(k: Kit, o: LateLight, brick: string, tone = lateStone) {
  const { x, sill, h, w, lights } = o,
    j = o.jamb ?? 0.24,
    rise = o.rise ?? 0,
    [columns, rows] = o.panes,
    back = -0.17,
    front = back + 0.06,
    glass = back - 0.012,
    main: Arch = { half: w / 2, spring: h - rise, rise }
  k.at(x, sill, 0, 0, () => {
    const line = (g: number): Vec2[] =>
      rise
        ? archLine(main, -0.02, g)
        : [
            [-w / 2 - g, -0.02],
            [-w / 2 - g, h + g],
            [w / 2 + g, h + g],
            [w / 2 + g, -0.02],
          ]
    const outer = line(j)
    moulding(k, [outer, line(j * 0.45), line(0)], [0.014, 0.012, front], tone)
    if (rise)
      k.at(-x, -sill, 0, 0, () =>
        haunches(
          k,
          x,
          outer.map(([u, v]) => [u, v + sill]),
          sill + h + j,
          brick
        )
      )
    k.box(0, -0.075, -0.05, w + 2 * j, 0.11, 0.22, tone, 0.16)
    // Long stones bond the frame into the brick.
    const tall = rise ? main.spring + 0.1 : h + j,
      n = Math.max(2, Math.round(tall / 0.62)),
      e = w / 2 + j
    for (let i = 0; i < n; i++) {
      const low = -0.12 + ((tall + 0.12) * (i + 0.05)) / n,
        high = low + ((tall + 0.12) / n) * 0.48
      for (const s of both) {
        const [l, r] = s < 0 ? [-e - 0.12, -e] : [e, e + 0.12]
        sheet(k, [l, low, 0.012], [r, low, 0.012], [r, high, 0.012], [l, high, 0.012], tone)
      }
    }
    sheet(k, [-w / 2, 0, glass], [w / 2, 0, glass], [w / 2, h, glass], [-w / 2, h, glass], courtPane)
    const mullion = 0.12,
      clear = (w - (lights - 1) * mullion) / lights,
      roof = (u: number) => (rise ? main.spring + rise * headAt(u / (w / 2)) : h),
      lead = o.leaded ? '#4d5254' : courtWhite,
      bar = o.leaded ? 0.014 : 0.022,
      rim = o.leaded ? 0.018 : 0.042,
      nose = front + 0.05
    const strip = (l: number, r: number, low: number, high: number) =>
      sheet(k, [l, low, back], [r, low, back], [r, high, back], [l, high, back], lead)
    for (let i = 1; i < lights; i++) {
      // Chamfered mullion: a narrow face between two slopes.
      const u = -w / 2 + i * (clear + mullion) - mullion / 2,
        top = roof(u) - 0.01,
        m = mullion / 2
      sheet(k, [u - 0.03, 0, nose], [u + 0.03, 0, nose], [u + 0.03, top, nose], [u - 0.03, top, nose], tone)
      sheet(k, [u - m, 0, back], [u - 0.03, 0, nose], [u - 0.03, top, nose], [u - m, top, back], tone, [
        [0, 0],
        [0.1, 0],
        [0.1, top],
        [0, top],
      ])
      sheet(k, [u + 0.03, 0, nose], [u + m, 0, back], [u + m, top, back], [u + 0.03, top, nose], tone, [
        [0, 0],
        [0.1, 0],
        [0.1, top],
        [0, top],
      ])
    }
    for (const t of o.transoms ?? []) k.box(0, t, front - 0.02, w, 0.12, 0.13, tone)
    const q = 3
    for (let i = 0; i < lights; i++) {
      const u = -w / 2 + clear / 2 + i * (clear + mullion),
        half = clear / 2,
        rib = clear * (o.rib ?? (rise ? 0.5 : 0.42))
      let foot = Infinity
      for (let t = -q; t <= q; t++) foot = Math.min(foot, roof(u + (t / q) * half) - 0.04 - rib * headAt(t / q))
      const cap = (t: number, by = 0) => foot + (rib - by) * headAt(t)
      for (let t = -q; t < q; t++) {
        const [a, b] = [t / q, (t + 1) / q],
          [p, v] = [u + a * half, u + b * half]
        sheet(
          k,
          [p, cap(a), front],
          [v, cap(b), front],
          [v, roof(v) + 0.01, front],
          [p, roof(p) + 0.01, front],
          tone
        )
        sheet(
          k,
          [p, cap(a, rim) - rim * 0.6, back],
          [v, cap(b, rim) - rim * 0.6, back],
          [v, cap(b), back],
          [p, cap(a), back],
          lead
        )
      }
      for (const s of both) {
        const c = u + s * (half - rim / 2)
        strip(c - rim / 2, c + rim / 2, 0, foot)
      }
      strip(u - half, u + half, 0, rim * 1.4)
      for (let c = 1; c < columns; c++) {
        const t = (2 * c) / columns - 1
        strip(u + t * half - bar / 2, u + t * half + bar / 2, 0, cap(t))
      }
      for (let r = 1; r < rows; r++) {
        const y = ((foot + rib * 0.6) * r) / rows
        strip(u - half, u + half, y - bar / 2, y + bar / 2)
      }
    }
    if (o.relief) {
      const over = (g: number) =>
        archLine({ half: w / 2 + j + 0.05, spring: h + j + 0.12, rise: 0.2 }, h + j + 0.12, g, 3)
      moulding(k, [over(0.23).slice(1, -1), over(0).slice(1, -1)], [0.006, 0.006], o.relief, true)
    }
    const hood = o.hood ?? (rise ? 'arch' : 'label'),
      r = w / 2 + j + 0.05,
      y = h + j + 0.045
    if (hood === 'label') {
      k.box(0, y, 0.035, 2 * r + 0.17, 0.1, 0.15, courtWorn)
      for (const s of both) {
        k.box(s * (r + 0.035), y - 0.2, 0.03, 0.09, 0.32, 0.12, tone)
        k.box(s * (r + 0.09), y - 0.37, 0.03, 0.17, 0.08, 0.13, tone)
      }
    } else if (hood === 'arch') {
      const over = (g: number) => archLine(main, main.spring - 0.05, g)
      moulding(k, [over(j + 0.12), over(j + 0.1), over(j)], [0.01, 0.1, 0.05], tone)
      for (const s of both) k.box(s * (w / 2 + j + 0.12), main.spring - 0.09, 0.04, 0.2, 0.1, 0.13, tone)
    }
  })
}

/** Long and short corner stones, flat on the brick. */
export function lateQuoins(k: Kit, x: number, side: number, low: number, high: number, tone = lateStone) {
  const n = Math.max(2, Math.round((high - low) / 0.31)),
    h = (high - low) / n,
    z = 0.014
  for (let i = 0; i < n; i++) {
    const e = x + side * (i % 2 ? 0.17 : 0.31),
      [l, r] = side > 0 ? [x, e] : [e, x],
      y = low + h * i
    sheet(k, [l, y + 0.006, z], [r, y + 0.006, z], [r, y + h - 0.006, z], [l, y + h - 0.006, z], tone)
  }
}

export type FlatLight = {
  x: number
  sill: number
  h: number
  lights?: number
  /** Clear width of one light. */
  clear?: number
  jamb?: number
  panes?: [number, number]
  tone?: string
  /** Paint of the casements. */
  frame?: string
  /** Stones that bond into the brick beside the jambs. */
  bonded?: boolean
}
const flatWidth = (o: FlatLight) => {
  const n = o.lights ?? 2
  return n * (o.clear ?? 0.52) + (n - 1) * 0.13
}
export const flatHole = (o: FlatLight): Hole => {
  const j = o.jamb ?? 0.2
  return { x: o.x, w: flatWidth(o) + 2 * j, low: o.sill - 0.14, high: o.sill + o.h + j }
}
/** Mullioned window of the 1920s: a flush stone frame without a label and
 * square-headed casements in many small panes. */
export function flatLight(k: Kit, o: FlatLight) {
  const { x, sill, h } = o,
    lights = o.lights ?? 2,
    clear = o.clear ?? 0.52,
    j = o.jamb ?? 0.2,
    w = flatWidth(o),
    tone = o.tone ?? lateStone,
    frame = o.frame ?? courtWhite,
    [columns, rows] = o.panes ?? [3, 5],
    back = -0.14
  k.at(x, sill, 0, 0, () => {
    for (const s of both) k.box(s * (w / 2 + j / 2), h / 2, -0.09, j, h, 0.2, tone)
    k.box(0, h + j / 2, -0.09, w + 2 * j, j, 0.2, tone)
    k.box(0, -0.07, -0.06, w + 2 * j + 0.04, 0.14, 0.26, courtWorn)
    if (o.bonded !== false) {
      const n = Math.max(2, Math.round(h / 0.36))
      for (let i = 0; i < n; i += 2)
        for (const s of both) {
          const e = w / 2 + j,
            [l, r] = s < 0 ? [-e - 0.13, -e] : [e, e + 0.13],
            y = (h * i) / n
          sheet(k, [l, y, 0.008], [r, y, 0.008], [r, y + h / n, 0.008], [l, y + h / n, 0.008], tone)
        }
    }
    sheet(k, [-w / 2, 0, back], [w / 2, 0, back], [w / 2, h, back], [-w / 2, h, back], courtPane)
    const z = back + 0.012
    const strip = (l: number, r: number, low: number, high: number) =>
      sheet(k, [l, low, z], [r, low, z], [r, high, z], [l, high, z], frame)
    for (let i = 0; i < lights; i++) {
      const u = -w / 2 + clear / 2 + i * (clear + 0.13),
        e = clear / 2
      if (i) k.box(u - e - 0.065, h / 2, -0.09, 0.13, h, 0.14, tone)
      for (const s of both) strip(u + s * (e - 0.022) - 0.022, u + s * (e - 0.022) + 0.022, 0, h)
      strip(u - e, u + e, 0, 0.05)
      strip(u - e, u + e, h - 0.045, h)
      for (let c = 1; c < columns; c++) {
        const t = u - e + (clear * c) / columns
        strip(t - 0.01, t + 0.01, 0.05, h - 0.045)
      }
      for (let r = 1; r < rows; r++) {
        const y = (h * r) / rows
        strip(u - e, u + e, y - 0.01, y + 0.01)
      }
    }
  })
}

export type Side = {
  /** Windows in the manner of the old court, with arched lights. */
  lights?: LateLight[]
  /** Flush windows of the 1920s. */
  flats?: FlatLight[]
  /** Middles of the staircase doors. */
  doors?: number[]
  pipes?: number[]
  /** Corner stones at the left and right end. */
  quoins?: [boolean, boolean]
  /** Lowest level that is drawn, where another roof covers the foot. */
  from?: number
  /** Metres that the coping runs on past each end. */
  ends?: [number, number]
  more?: Hole[]
  /** Archway into a passage. No leaf of brick may close it from behind. */
  gateway?: Hole
  /** Stations between which the strings stop, for tall openings. */
  breaks?: Vec2[]
  /** Leave out the brick band and its coping. */
  open?: boolean
}
export type Range = {
  datum: Datum
  brick: string
  /** Brick between the upper string and the coping. */
  parapet: string
  strings: number[]
  top: number
  coping: number
  /** Projecting stone foot: height, reach and tint. */
  plinth: [number, number, string]
  /** Second moulding above the plinth, and the tint of the bricks between them. */
  course?: number
  band?: string
  tone: string
}

/** Strip of a plinth or string between the doorways. */
function runs(w: number, gaps: Vec2[], paint: (x: number, wide: number) => void) {
  let x = 0
  for (const [a, b] of [...[...gaps].sort((p, q) => p[0] - q[0]), [w, w]]) {
    if (a > x + 0.02) paint((x + a) / 2, a - x)
    x = Math.max(x, b)
  }
}

/** Wall with an archway into a passage. It stands in three pieces around the
 * opening, because the plain leaf behind every wall would show in the arch. */
export function openWall(
  k: Kit,
  w: number,
  base: number,
  top: number,
  brick: string,
  holes: Hole[],
  gate: Hole
) {
  const piece = (from: number, to: number, low: number, high: number) =>
    k.at(from, 0, 0, 0, () =>
      wall(
        k,
        to - from,
        low,
        level(to - from, high),
        brick,
        holes
          .filter((h) => h.low >= low - 0.3 && h.low < high && h.x > from && h.x < to)
          .map((h) => ({ ...h, x: h.x - from }))
      )
    )
  piece(0, gate.x - gate.w / 2, base, gate.high)
  piece(gate.x + gate.w / 2, w, base, gate.high)
  piece(0, w, gate.high, top)
}

/** One side of a range from the ground to the coping. */
export function rangeSide(k: Kit, site: Feature, r: Range, a: Vec2, b: Vec2, side: Side = {}) {
  rangeEdge(k, site, r.datum, a, b, (w, ground, step) => {
    const base = side.from ?? ground,
      doors = side.doors ?? [],
      set = side.lights ?? [],
      flats = side.flats ?? [],
      ways = [...(side.more ?? []), ...(side.gateway ? [side.gateway] : [])],
      // The foot of the wall stops at every doorway.
      gaps = [
        ...doors.map((x): Vec2 => [x - 0.86, x + 0.86]),
        ...ways.filter((h) => h.low < 0.3).map((h): Vec2 => [h.x - h.w / 2, h.x + h.w / 2]),
      ]
    const holes = [
      ...set.map(lateHole),
      ...flats.map(flatHole),
      ...doors.map((x) => roundDoor.hole(x, base, step(x))),
      ...(side.more ?? []),
    ]
    if (side.gateway) openWall(k, w, base, r.top, r.brick, holes, side.gateway)
    else wall(k, w, base, level(w, r.top), r.brick, holes)
    for (const o of set) lateLight(k, o, r.brick, r.tone)
    for (const o of flats) flatLight(k, o)
    for (const x of doors) roundDoor(k, x, base, step(x), r.brick)
    if (side.from === undefined) {
      const [high, out, tint] = r.plinth
      runs(w, gaps, (x, wide) => {
        k.box(x, (base + high - 0.07) / 2, out / 2 - 0.06, wide, high - 0.07 - base, out + 0.12, tint)
        // Brick feet have a pale weathering, stone ones a sooty one.
        k.box(
          x,
          high - 0.045,
          out / 2 - 0.07,
          wide,
          0.09,
          out + 0.1,
          tint.startsWith('brick') ? r.tone : courtWorn,
          0.35
        )
      })
      if (r.course && r.band)
        runs(w, gaps, (x, wide) => {
          const [a, b, low, high] = [x - wide / 2, x + wide / 2, r.plinth[0], r.course!]
          sheet(k, [a, low, 0.007], [b, low, 0.007], [b, high, 0.007], [a, high, 0.007], r.band!)
        })
      if (r.course) courtString(k, w, r.course, gaps, { h: 0.16, out: 0.1, tint: r.tone })
    }
    for (const y of r.strings)
      if (y > base) courtString(k, w, y, side.breaks, { h: 0.11, out: 0.07, tint: r.tone })
    if (!side.open) lateParapet(k, w, r, side.ends)
    if (side.quoins?.[0]) lateQuoins(k, 0, 1, Math.max(base, r.plinth[0]), r.coping - 0.12)
    if (side.quoins?.[1]) lateQuoins(k, w, -1, Math.max(base, r.plinth[0]), r.coping - 0.12)
    for (const x of side.pipes ?? []) courtPipe(k, x, base, r.top - 0.16)
  })
}
/** Brick band with a stone coping, and its plain back towards the gutter. */
export function lateParapet(k: Kit, w: number, r: Range, ends: [number, number] = [0, 0], low = r.top) {
  courtString(k, w, r.top, [], { h: 0.14, out: 0.12, tint: r.tone })
  const y = r.coping - 0.13,
    foot = Math.min(low, r.coping - 0.6)
  sheet(k, [0, r.top, 0], [w, r.top, 0], [w, y, 0], [0, y, 0], r.parapet)
  sheet(k, [w, foot, -0.34], [0, foot, -0.34], [0, y, -0.34], [w, y, -0.34], r.parapet)
  const x = (w + ends[1] - ends[0]) / 2,
    wide = w + ends[0] + ends[1]
  k.box(x, y + 0.045, -0.17, wide + 0.02, 0.09, 0.48, courtWorn)
  k.box(x, y + 0.11, -0.17, wide + 0.02, 0.05, 0.36, r.tone)
}

/** Low slate roof behind parapets. The first side runs from a to b and the
 * other back from c to d, left to right as seen from outdoors. Each end has
 * a hip as long as given, or leans against the next roof when it is zero. */
export function parapetRoof(
  k: Kit,
  [a, b, c, d]: [Vec2, Vec2, Vec2, Vec2],
  ridge: number,
  { eave = 10.3, inset = 0.34, gutter = 0.4, hips = [0, 0] as Vec2, tint = lateSlate } = {}
) {
  const go = (p: Vec2, q: Vec2, by: number): Vec2 => {
    const t = by / length(p, q)
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  }
  const mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
    near = mid(a, d),
    far = mid(b, c),
    // A hipped end also has its gutter.
    cut = (i: 0 | 1) => (hips[i] ? inset + gutter : 0),
    n = go(near, far, hips[0] + cut(0)),
    m = go(far, near, hips[1] + cut(1))
  const corner = (p: Vec2, along: Vec2, across: Vec2, end: number, by: number) => {
    const e = go(p, along, end),
      s = go(p, across, by)
    return [e[0] + s[0] - p[0], e[1] + s[1] - p[1]] as Vec2
  }
  const slope = (p: Vec2, q: Vec2, top: Vec2, low: Vec2, over: Vec2, back: Vec2, i: 0 | 1) => {
    // P–Q is the wall. The ridge lies behind it, its end TOP over Q.
    const j = (1 - i) as 0 | 1,
      s = corner(p, q, back, cut(i), inset + gutter),
      t = corner(q, p, over, cut(j), inset + gutter),
      u = corner(p, q, back, 0, inset),
      v = corner(q, p, over, 0, inset)
    sheet(k, lift(u, eave), lift(v, eave), lift(t, eave), lift(s, eave), courtLead)
    // Slates follow the slope from the gutter to the ridge.
    const w = length(s, t),
      shift = (x: Vec2) => ((x[0] - s[0]) * (t[0] - s[0]) + (x[1] - s[1]) * (t[1] - s[1])) / w,
      up = Math.hypot(length(mid(s, t), mid(top, low)), ridge - eave)
    sheet(k, lift(s, eave + 0.02), lift(t, eave + 0.02), lift(top, ridge), lift(low, ridge), tint, [
      [0, 0],
      [w, 0],
      [shift(top), up],
      [shift(low), up],
    ])
  }
  slope(a, b, m, n, c, d, 0)
  slope(c, d, n, m, a, b, 1)
  const end = (p: Vec2, q: Vec2, top: Vec2, pn: Vec2, qn: Vec2, i: 0 | 1) => {
    if (!hips[i]) return
    const s = corner(p, q, pn, inset + gutter, inset + gutter),
      t = corner(q, p, qn, inset + gutter, inset + gutter),
      w = length(s, t)
    sheet(
      k,
      lift(go(p, pn, inset), eave),
      lift(go(q, qn, inset), eave),
      lift(t, eave),
      lift(s, eave),
      courtLead
    )
    k.tri(lift(s, eave + 0.02), lift(t, eave + 0.02), lift(top, ridge), tint, [
      [0, 0],
      [w, 0],
      [w / 2, Math.hypot(hips[i], ridge - eave)],
    ])
    for (const e of [s, t]) k.rod(...lift(e, eave + 0.03), ...lift(top, ridge + 0.02), 0.06, courtLead, 5)
  }
  end(d, a, n, c, b, 0)
  end(b, c, m, a, d, 1)
  k.rod(...lift(n, ridge + 0.02), ...lift(m, ridge + 0.02), 0.08, courtLead, 6)
}

export type ArchDoor = {
  half: number
  /** Height of the springing above the step, then the rise of the head. */
  spring: number
  rise: number
  /** Width of the stone frame. */
  frame: number
  leaf?: string
  hood?: boolean
  /** Square head with the arch cut into the lintel. */
  square?: boolean
}
export const archHole = (x: number, base: number, step: number, d: ArchDoor): Hole => ({
  x,
  w: 2 * (d.half + d.frame),
  low: base,
  high: step + d.spring + d.rise + d.frame,
})
/** Smaller doorway in a moulded stone frame, with a boarded or glazed leaf. */
export function archDoor(k: Kit, x: number, base: number, step: number, d: ArchDoor, brick: string) {
  const arch: Arch = { half: d.half, spring: d.spring + step, rise: d.rise },
    at = (g: number) => archLine(arch, base, g, 4),
    outer = at(d.frame),
    top = arch.spring + arch.rise + d.frame
  haunches(k, x, outer, top, d.square ? lateStone : brick)
  k.at(x, 0, 0, 0, () => {
    moulding(k, [outer, at(d.frame * 0.55), at(0)], [0.02, 0.01, -0.3], lateStone)
    const leaf = d.leaf ?? '#332a24',
      high = d.spring + d.rise + 0.1
    k.box(0, step + high / 2, -0.33, 2 * d.half + 0.1, high, 0.05, leaf)
    for (const s of both)
      for (const [y, h] of [
        [0.58, 0.8],
        [1.55, 0.9],
      ])
        k.box(s * d.half * 0.47, step + y, -0.3, d.half * 0.72, h, 0.015, y > 1 ? 'glass:#343c40' : '#29221d')
    k.box(0, step - 0.06, -0.05, 2 * d.half + 0.3, 0.12, 0.7, 'portland:#b9ad96')
    if (d.hood) {
      const over = (g: number) => archLine(arch, arch.spring - 0.05, g, 4)
      moulding(k, [over(d.frame + 0.13), over(d.frame + 0.1), over(d.frame)], [0, 0.08, 0.05], courtWorn)
      for (const s of both)
        k.box(s * (d.half + d.frame + 0.09), arch.spring - 0.08, 0.04, 0.16, 0.08, 0.12, courtWorn)
    }
  })
}

type Stack = {
  size: number
  deep?: number
  yaw?: number
  tint: string
  dark: string
  /** Upright shafts on each long side. Zero leaves the brick plain. */
  shafts?: number
  /** Pots along the longer side. */
  pots?: number
  pot?: string
  potHigh?: number
  /** Stone band at this level. */
  band?: number
}
/** Chimney stack with shafts side by side, over a splayed foot, and a cap that steps out. */
export function lateStack(k: Kit, x: number, z: number, foot: number, top: number, o: Stack) {
  const { size, tint, dark } = o,
    deep = o.deep ?? size,
    cap = top - 0.62,
    low = foot + 0.75,
    shafts = o.shafts ?? 0
  k.at(x, 0, z, o.yaw ?? 0, () => {
    const g = shafts ? 0.14 : 0
    k.box(0, (foot + cap) / 2, 0, size - g, cap - foot, deep - g, shafts ? dark : tint)
    if (shafts) {
      k.box(0, (foot + low) / 2, 0, size, low - foot, deep, tint)
      for (const [w, d, turn] of [
        [size, deep, 0],
        [deep, size, Math.PI / 2],
      ]) {
        const n = Math.max(2, Math.round((shafts * w) / size)),
          each = w / n
        // The outer shafts must not end in the plane of the core behind them.
        const wide = Math.abs(each * 0.22 - g / 2) < 0.015 ? each - g - 0.03 : each * 0.56
        // Every shaft runs through to the far side, so one box serves both faces.
        for (let i = 0; i < n; i++) {
          const u = -w / 2 + each * (i + 0.5)
          k.at(0, 0, 0, turn, () => k.box(u, (low + cap) / 2, 0, wide, cap - low, d, tint))
        }
      }
    }
    if (o.band) k.box(0, o.band, 0, size + 0.09, 0.14, deep + 0.09, lateStone)
    for (let i = 0; i < 4; i++) {
      const e = [0.07, 0.17, 0.28, 0.34][i]
      k.box(0, cap + 0.06 + i * 0.12, 0, size + e, 0.125, deep + e, i === 2 ? dark : tint)
    }
    k.box(0, cap + 0.54, 0, size + 0.2, 0.12, deep + 0.2, dark)
    k.box(0, cap + 0.61, 0, size - 0.02, 0.05, deep - 0.02, 'plaster:#9b9184')
    const n = o.pots ?? 0,
      wide = size >= deep
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) / n - 0.5) * (wide ? size : deep) * 0.92,
        high = o.potHigh ?? 0.32
      k.cyl(wide ? u : 0, top + high / 2 - 0.02, wide ? 0 : u, 0.1, 0.12, high, o.pot ?? '#c9bda6', 7)
      k.cyl(wide ? u : 0, top + high - 0.016, wide ? 0 : u, 0.07, 0.07, 0.012, '#3a2c27', 7)
    }
  })
}

/** Small carved shield, 6 cm proud of the wall. The charge is drawn in units of half its width. */
export function coat(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  field: string,
  charge: 'crowns' | 'cocks' | 'lion',
  tint: string
) {
  const u = w / 2,
    line: Vec2[] = [
      [-1, 1.1],
      [-1, 0.05],
      [-0.8, -0.6],
      [0, -1.2],
      [0.8, -0.6],
      [1, 0.05],
      [1, 1.1],
    ]
  k.at(x, y, z, 0, () => {
    for (let i = 1; i < line.length - 1; i++)
      for (const [by, out, colour] of [
        [1.1, 0.035, lateStone],
        [1, 0.06, field],
      ] as const) {
        const at = ([p, q]: Vec2) => [p * u * by, q * u * by, out] as [number, number, number]
        k.tri(at(line[0]), at(line[i]), at(line[i + 1]), colour)
      }
    const o = 0.068
    if (charge === 'lion') {
      // A lion on its hind legs, reduced to body, head, tail and paws.
      const bit = (a: number, b: number, w: number, h: number, turn: number) =>
        k.box(a * u, b * u, o, w * u, h * u, 0.012, tint, 0, 0, turn)
      bit(0.02, 0.02, 0.42, 1, -0.28)
      bit(-0.2, 0.66, 0.46, 0.4, 0.2)
      bit(-0.42, 0.22, 0.6, 0.16, 0.5)
      bit(-0.4, -0.12, 0.56, 0.15, 0.2)
      bit(-0.12, -0.62, 0.18, 0.5, -0.3)
      bit(0.3, -0.52, 0.2, 0.54, 0.35)
      bit(0.56, 0.32, 0.14, 0.76, -0.2)
      return
    }
    for (const [a, b] of [
      [-0.46, 0.52],
      [0.46, 0.52],
      [0, -0.36],
    ]) {
      const [p, q] = [a * u, b * u],
        s = u * 0.36
      if (charge === 'crowns') k.box(p, q - s * 0.6, o, 1.7 * s, s * 0.5, 0.012, tint)
      for (const t of charge === 'crowns' ? [-1, 0, 1] : [0])
        k.tri(
          [p + t * s * 0.6 - s * (t || charge === 'crowns' ? 0.34 : 0.8), q - s * 0.6, o + 0.004],
          [p + t * s * 0.6 + s * (t || charge === 'crowns' ? 0.34 : 0.8), q - s * 0.6, o + 0.004],
          [p + t * s * 0.8, q + s * 0.9, o + 0.004],
          tint
        )
    }
  })
}
