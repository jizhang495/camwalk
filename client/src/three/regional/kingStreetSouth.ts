import type { Feature, Vec2 } from '../../geo'
import { elevation, mix, type Point } from '../blocks/botolphMasonry'
import { plainSash } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { plate } from './magdaleneRiver'
import { leaf, outline, pierced, type Hole } from './quaysideParts'
import { cover } from './wallFrame'

// The old houses on the south side of King Street, Nos 50 to 68. Every front
// is painted from its middle, X running west as seen from the street, Y above
// the foundation and +Z facing out. Depths run from the front to the back.
export const white = 'paintedStock:#f0efea',
  cream = 'paintedStock:#efe3bd',
  gault = 'stock:#ccd2d4',
  joinery = '#f2efe7',
  black = '#22211f',
  iron = 'metal:#242424',
  lead = 'metal:#7d858b',
  oldTile = 'plain:#5e5241',
  room = 'shopWindow:#7a7468'
const sides = [-1, 1]

/** Front left, front right, back right and back left corner, as seen from the street. */
export type Quad = [Vec2, Vec2, Vec2, Vec2]
/** Depth behind the front and height, from the front eaves to the back ones. */
export type Section = Vec2[]
export type Face = { w: number; base: number; grade: (x: number) => number }
type House = {
  quad: Quad
  section: Section
  /** One finish for each slope. */
  roof: string[]
  wall: string
  /** A wall that hides a flat roof, up to this height. */
  parapet?: number
  front?: (face: Face) => void
  /** True draws a plain end wall. A painter gets its outline. */
  left?: boolean | ((face: Face, ring: Vec2[]) => void)
  right?: boolean | ((face: Face, ring: Vec2[]) => void)
  back?: boolean | ((face: Face) => void)
  over?: number
}

/** The part of a plan between two fractions of its depth. */
export const slice = ([a, b, c, d]: Quad, from: number, to: number): Quad => [
  mix(a, d, from),
  mix(b, c, from),
  mix(b, c, to),
  mix(a, d, to),
]

/** The walls and the closed roof of one house. */
export function house(k: Kit, site: Feature, h: House) {
  const { quad, section, roof, wall, parapet, over = parapet ? 0 : 0.2 } = h,
    [a, b, c, d] = quad,
    deep = section[section.length - 1][0],
    spot = ([run, y]: Vec2, p: Vec2, q: Vec2): Point => {
      const [x, z] = mix(p, q, run / deep)
      return [x, y, z]
    }
  const eaves = section.map((p) => [...p] as Vec2)
  if (over) {
    // The tiles flatten out over the gutter in a bell cast.
    const reach = (i: number) => (eaves[i] = [section[i][0] + (i ? over : -over), section[i][1] - 0.05])
    reach(0)
    reach(section.length - 1)
  }
  for (let i = 1; i < eaves.length; i++) {
    const [low, high] = [eaves[i - 1], eaves[i]],
      paint = coat(roof[Math.min(i, roof.length) - 1])
    const lower = [spot(low, a, d), spot(low, b, c)],
      upper = [spot(high, b, c), spot(high, a, d)]
    // Courses climb from the lower edge.
    if (low[1] <= high[1]) cover(k, [...lower, ...upper], paint)
    else cover(k, [...upper, ...lower], paint)
  }
  const wallTop = (y: number) => parapet ?? y
  elevation(k, site, a, b, (w, base, grade) => {
    if (h.front) h.front({ w, base, grade })
    else plate(k, box(w, base, wallTop(section[0][1])), [], wall)
    if (parapet)
      k.box(0, (parapet + section[0][1]) / 2 - 0.1, -0.17, w, parapet - section[0][1] + 0.2, 0.3, wall)
  })
  for (const [end, p, q, right] of [
    [h.right, b, c, true],
    [h.left, d, a, false],
  ] as const) {
    if (!end) continue
    elevation(k, site, p, q, (w, base, grade) => {
      const tops = parapet
        ? ([
            [0, parapet],
            [deep, parapet],
          ] as Vec2[])
        : section
      const line = tops.map(([run, y]): Vec2 => [((right ? 1 : -1) * w * (2 * run - deep)) / 2 / deep, y])
      if (right) line.reverse()
      const ring: Vec2[] = [[-w / 2, base], [w / 2, base], ...line]
      if (end === true) plate(k, ring, [], wall)
      else end({ w, base, grade }, ring)
      if (parapet)
        k.box(0, (parapet + section[0][1]) / 2 - 0.1, -0.17, w, parapet - section[0][1] + 0.2, 0.3, wall)
    })
  }
  if (h.back !== false)
    elevation(k, site, c, d, (w, base, grade) => {
      const top = wallTop(section[section.length - 1][1])
      plate(k, box(w, base, top), [], wall)
      if (typeof h.back === 'function') h.back({ w, base, grade })
      if (parapet)
        k.box(0, (parapet + section[0][1]) / 2 - 0.1, -0.17, w, parapet - section[0][1] + 0.2, 0.3, wall)
    })
}

export const box = (w: number, low: number, high: number): Vec2[] => [
  [-w / 2, low],
  [w / 2, low],
  [w / 2, high],
  [-w / 2, high],
]

/** Plain windows on a back that no photograph shows. */
export function backWindows(k: Kit, w: number, levels: number[], bays: number) {
  for (const y of levels)
    for (let i = 0; i < bays; i++) plainSash(k, w * ((i + 0.5) / bays - 0.5), y, 0, 0.9, 1.3)
}

/** Hung sashes in an opening, the outer one above. Counts are panes across and up each sash. */
export function hung(
  k: Kit,
  o: Hole,
  cols: number,
  rows: number,
  { paint = joinery, sill = paint as string | false, architrave = 0 } = {}
) {
  const { x, w, h, arch = 0 } = o,
    head = o.sill + h - arch,
    half = (head - o.sill) / 2
  leaf(k, x, head - half / 2, -0.055, w, half, cols, rows, paint, 0.048)
  leaf(k, x, o.sill + half / 2, -0.09, w, half, cols, rows, paint, 0.048)
  k.box(x, o.sill + half, -0.06, w, 0.05, 0.07, paint)
  if (arch) plate(k, outline({ x, sill: head - 0.01, w, h: arch + 0.01, arch }), [], paint, -0.05)
  if (sill) k.box(x, o.sill - 0.045, 0.02, w + 0.2, 0.08, 0.16, sill)
  if (!architrave) return
  for (const s of sides)
    k.box(x + s * (w / 2 + architrave / 2), o.sill + h / 2, 0.012, architrave, h, 0.05, paint)
  k.box(x, o.sill + h + architrave / 2, 0.016, w + 2 * architrave, architrave, 0.06, paint)
}

/** Net curtains behind both sashes of a window, as wide as the panes. */
export function curtains(k: Kit, { x, sill, w, h, arch = 0 }: Hole, tint = 'glass:#c6c8bf') {
  const half = (h - arch) / 2
  k.box(x, sill + 1.5 * half, -0.055, w - 0.02, half - 0.02, 0.028, tint)
  k.box(x, sill + 0.5 * half, -0.09, w - 0.02, half - 0.02, 0.028, tint)
}

/** A front door in an opening, on a stone step at the height of the pavement. */
export function door(
  k: Kit,
  x: number,
  foot: number,
  w: number,
  head: number,
  paint: string,
  { panels = 3, glazed = false, z = -0.1, flap = true, frame = paint } = {}
) {
  const h = head - foot - 0.06,
    y = foot + 0.06 + h / 2
  k.box(x, foot, z + 0.08, w, 0.12, 0.3, 'stone:#a8a092')
  k.box(x, y, z - 0.02, w, h, 0.05, paint)
  for (const s of sides) k.box(x + s * (w / 2 - 0.03), y, z + 0.02, 0.06, h, 0.09, frame)
  k.box(x, head - 0.03, z + 0.02, w, 0.06, 0.09, frame)
  const inner = w - 0.24
  if (glazed) {
    k.box(x, foot + h * 0.68, z + 0.012, inner, h * 0.5, 0.02, 'glass:#46525e')
    k.box(x, foot + h * 0.22, z + 0.012, inner, h * 0.24, 0.02, paint)
    k.box(x, foot + h * 0.4, z + 0.02, w - 0.12, 0.05, 0.02, paint)
  } else
    for (let i = 0; i < panels; i++) {
      const each = (h - 0.2) / panels,
        c = foot + 0.16 + each * (i + 0.5)
      for (const s of sides) {
        // A thin raised rim round each sunk panel.
        k.box(x + (s * inner) / 4, c, z + 0.014, inner / 2 - 0.07, each - 0.12, 0.022, paint)
        k.box(x + (s * inner) / 4, c, z + 0.022, inner / 2 - 0.15, each - 0.2, 0.024, paint)
      }
    }
  if (flap) k.box(x, foot + 0.96, z + 0.036, 0.27, 0.06, 0.02, 'metal:#b9b6ac')
  k.ball(x + w / 2 - 0.13, foot + 1.02, z + 0.05, 0.032, 0.032, 0.032, 'metal:#b79f62')
}

/** The painted plinth, broken at the doors. */
export function plinth(k: Kit, { w, base }: Face, gaps: Vec2[], top = 0.33, paint = black) {
  let from = -w / 2
  for (const [l, r] of [...gaps, [w / 2, w / 2] as Vec2]) {
    if (l - from > 0.05) k.box((from + l) / 2, (base + top) / 2, 0.012, l - from, top - base, 0.03, paint)
    from = r
  }
}

/** Gutter along the eaves on its board. */
export function gutter(k: Kit, w: number, y: number, paint = black) {
  k.box(0, y - 0.12, 0.05, w, 0.2, 0.1, paint)
  k.box(0, y - 0.07, 0.17, w + 0.06, 0.11, 0.13, iron)
}

export function pipe(k: Kit, x: number, low: number, high: number, paint: string = iron) {
  k.cyl(x, (low + high) / 2, 0.1, 0.045, 0.045, high - low, paint, 7)
  for (let y = low + 0.9; y < high; y += 1.7) k.cyl(x, y, 0.1, 0.06, 0.06, 0.06, paint, 7)
}

/** A window standing in a roof. Z is its face behind the wall, Y the foot. */
export function dormer(
  k: Kit,
  [x, y, z]: Point,
  w: number,
  h: number,
  deep: number,
  { lights = 2, hip = 0, cheek = lead, rows = 1, tile = oldTile } = {}
) {
  k.box(x, y + h / 2, z - deep / 2, w, h, deep, cheek)
  const each = (w - 0.1) / lights
  k.box(x, y + h / 2, z + 0.012, w, h, 0.03, joinery)
  for (let i = 0; i < lights; i++)
    leaf(
      k,
      x + (i - (lights - 1) / 2) * each,
      y + h / 2,
      z + 0.03,
      each - 0.02,
      h - 0.1,
      1,
      rows,
      joinery,
      0.05
    )
  k.box(x, y - 0.03, z + 0.07, w + 0.1, 0.06, 0.18, joinery)
  k.box(x, y - 0.1, z + 0.1, w + 0.2, 0.05, 0.26, lead)
  const top = y + h
  if (!hip) {
    k.box(x, top + 0.035, z - deep / 2 + 0.05, w + 0.14, 0.07, deep + 0.24, lead)
    return
  }
  const e = w / 2 + 0.14,
    f = z + 0.16,
    b = z - deep - hip * 1.4,
    c = coat(tile)
  k.box(x, top + 0.01, z - deep / 2 + 0.06, w + 0.2, 0.06, deep + 0.18, joinery)
  const [l, r, bl, br]: Point[] = [
    [x - e, top + 0.04, f],
    [x + e, top + 0.04, f],
    [x - e, top + 0.04, z - deep],
    [x + e, top + 0.04, z - deep],
  ]
  const [apex, end]: Point[] = [
    [x, top + 0.04 + hip, f - e * 0.8],
    [x, top + 0.04 + hip, b],
  ]
  cover(k, [l, r, apex], c)
  cover(k, [r, br, end, apex], c)
  cover(k, [bl, l, apex, end], c)
}

/** A brick stack with corbelled courses and its pots along local X. */
export function stack(
  k: Kit,
  x: number,
  z: number,
  low: number,
  high: number,
  w: number,
  d: number,
  pots: number,
  tint: string
) {
  k.box(x, (low + high) / 2, z, w, high - low, d, tint)
  k.box(x, high - 0.32, z, w + 0.1, 0.09, d + 0.1, tint)
  k.box(x, high - 0.08, z, w + 0.14, 0.16, d + 0.14, tint)
  const along = d > w
  for (let i = 0; i < pots; i++) {
    const t = ((i + 0.5) / pots - 0.5) * (along ? d : w)
    k.cyl(along ? x : x + t, high + 0.24, along ? z + t : z, 0.11, 0.14, 0.48, '#a45c42', 8)
  }
}

export type Part = {
  /** Where the part ends, counted along the wall from the last one. */
  to: number
  kind: 'pier' | 'glass' | 'door' | 'panel'
  lights?: number
  sill?: number
  /** Height of a bar with small lights above it. */
  bar?: number
  paint?: string
  glazed?: boolean
  /** Framed panels below the glass. */
  panelled?: boolean
}
type Front = {
  l: number
  foot: number
  /** Underside of the fascia. */
  head: number
  paint: string
  parts: Part[]
  backdrop?: string
  frame?: string
}
export const frontHole = ({ l, head, parts }: Front, base: number): Hole => {
  const r = parts[parts.length - 1].to
  return { x: (l + r) / 2, w: r - l, sill: base + 0.01, h: head - base - 0.01 }
}
/** Shop joinery filling an opening from the pavement to the fascia. */
export function shopfront(k: Kit, s: Front) {
  const { l, foot, head, paint, parts, backdrop = room, frame = paint } = s,
    r = parts[parts.length - 1].to
  k.box((l + r) / 2, (foot + head) / 2, -0.34, r - l, head - foot, 0.02, backdrop)
  let from = l
  for (const p of parts) {
    const w = p.to - from,
      x = (from + p.to) / 2,
      tint = p.paint ?? paint,
      sill = p.sill ?? 0.6
    from = p.to
    if (p.kind === 'pier') {
      k.box(x, (foot + head) / 2 - 0.05, -0.02, w, head - foot + 0.1, 0.2, tint)
      k.box(x, foot + 0.18, 0.02, w + 0.03, 0.4, 0.2, tint)
      k.box(x, head - 0.1, 0.02, w + 0.03, 0.14, 0.2, tint)
      if (w > 0.2) k.box(x, (foot + head) / 2 + 0.1, 0.088, w - 0.12, head - foot - 0.8, 0.02, tint)
      continue
    }
    if (p.kind === 'panel') {
      k.box(x, (foot + head) / 2 - 0.05, -0.06, w, head - foot + 0.1, 0.12, tint)
      continue
    }
    if (p.kind === 'door') {
      const top = Math.min(head, foot + 2.1)
      door(k, x, foot, w, top, tint, { glazed: p.glazed ?? true, z: -0.14 })
      if (head - top > 0.12) {
        k.box(x, (top + head) / 2, -0.14, w, head - top, 0.03, 'glass:#46525e')
        k.box(x, head - 0.03, -0.12, w, 0.06, 0.08, frame)
      }
      continue
    }
    k.box(x, (foot - 0.1 + sill) / 2, -0.05, w, sill - foot + 0.1, 0.16, tint)
    k.box(x, sill, 0.01, w + 0.02, 0.07, 0.24, frame)
    k.box(x, (sill + head) / 2, -0.09, w, head - sill, 0.012, 'plateGlass:#697c87')
    const n = p.lights ?? 1
    for (let i = 0; i <= n; i++)
      k.box(from - w + 0.03 + ((w - 0.06) * i) / n, (sill + head) / 2, -0.07, 0.06, head - sill, 0.1, frame)
    k.box(x, head - 0.03, -0.07, w, 0.06, 0.1, frame)
    if (p.panelled)
      for (let i = 0; i < n; i++) {
        const c = from - w + (w * (i + 0.5)) / n,
          y = (foot + sill) / 2 + 0.02
        for (const s of sides) {
          k.box(c + s * (w / n / 2 - 0.09), y, 0.045, 0.1, sill - foot - 0.1, 0.03, tint)
          k.box(c, y + s * ((sill - foot) / 2 - 0.1), 0.045, w / n - 0.26, 0.1, 0.03, tint)
        }
      }
    if (p.bar) {
      k.box(x, p.bar, -0.07, w, 0.05, 0.09, frame)
      const small = n * Math.max(2, Math.round(w / n / 0.34))
      for (let i = 1; i < small; i++)
        k.box(from - w + (w * i) / small, (p.bar + head) / 2, -0.075, 0.03, head - p.bar, 0.05, frame)
    }
  }
}

/** Fascia board with a cornice and a lead top. */
export function fascia(k: Kit, l: number, r: number, low: number, high: number, paint: string, out = 0.14) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, (low + high) / 2, out / 2, w, high - low, out, paint)
  k.box(x, high + 0.04, out / 2 + 0.05, w + 0.06, 0.08, out + 0.1, paint)
  k.box(x, high + 0.11, out / 2 + 0.08, w + 0.12, 0.06, out + 0.16, paint)
  k.box(x, high + 0.155, out / 2 + 0.07, w + 0.1, 0.03, out + 0.14, lead)
}
export { pierced }
export type { Hole }
