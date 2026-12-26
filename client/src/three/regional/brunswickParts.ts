import type { Feature, Vec2 } from '../../geo'
import { panel, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { coat, overcoat } from './causewayParts'
import { dark, lead, sash } from './dollsCloseParts'
import { white } from './maidsRowParts'
import type { Grade } from './parkerParts'
import { frameAt } from './solidSpans'

// Details shared by 39 to 71 Maids' Causeway and by Brunswick Walk. Shapes follow the
// photographs cited in maidsBrunswick.ts and brunswickWalk.ts. Tints are matched by eye.
export const both = [-1, 1]
export const painted = '#ebe9e1'
const limewash = coat('painted:' + painted)

/** Work from the left end of a front between two points of the map, with x along it and z out from it. */
export function onLine(k: Kit, site: Feature, a: Vec2, b: Vec2, draw: (base: number, grade: Grade) => void) {
  const level = foundationLevel(site),
    street = k.scope === 'district',
    p = site.points,
    at = frameAt(a, yawOf(a, b))
  const base = street
    ? Math.min(...p.map((q, i) => wallFooting(q, p[(i + 1) % p.length], level, -0.16)))
    : -0.02
  const grade: Grade = (x, z) => (street ? walkHeight(...at(x, z)) - level : 0)
  k.at(a[0], 0, a[1], yawOf(a, b), () => draw(base, grade))
}

/** White paint on the half basement of one house, left open at its windows and behind the steps. */
export function basement(
  k: Kit,
  [l, r]: Vec2,
  [low, high]: Vec2,
  windows: { x: number; w: number; low: number; top: number }[],
  tint = painted
) {
  overcoat(k, [l, r], [low, high], windows, tint === painted ? limewash : coat('painted:' + tint), 0.014)
  k.box((l + r) / 2, high + 0.005, 0.012, r - l, 0.05, 0.05, tint)
}

/** French window of two leaves with small panes, reaching nearly to the floor. */
export function french(k: Kit, o: Opening, rows = 4) {
  const { x, w, sill, head, depth } = o,
    y = (sill + head) / 2,
    h = head - sill,
    z = 0.02 - depth
  panel(k, x, y, z, w, h, 'glass:#354153', 0.95, 0.65)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.04), y, z + 0.035, 0.075, h, 0.08, white)
    k.box(x, y + s * (h / 2 - 0.045), z + 0.034, w - 0.02, 0.09, 0.075, white)
    panel(k, x + s * (w / 4 - 0.01), y, z + 0.028, 0.026, h - 0.1, white)
  }
  k.box(x, y, z + 0.034, 0.09, h - 0.04, 0.074, white)
  for (let i = 1; i < rows; i++) panel(k, x, sill + 0.05 + (i / rows) * (h - 0.1), z + 0.027, w - 0.12, 0.026, white)
  k.box(x, sill - 0.04, 0.03 - depth / 2, w + 0.14, 0.09, 0.15 + depth, white)
}

/** Small iron balcony on brackets with a pattern of crossed bars between two rails. */
export function balcony(k: Kit, o: Opening) {
  const w = o.w + 0.42,
    y = o.sill - 0.16,
    out = 0.34,
    h = 0.86
  k.box(o.x, y, out / 2, w, 0.05, out + 0.04, dark)
  for (const s of both) {
    k.rod(o.x + s * (w / 2 - 0.12), y - 0.34, 0.02, o.x + s * (w / 2 - 0.12), y, out - 0.05, 0.016, dark, 5)
    for (const v of [0.08, 0.6, h]) k.box(o.x + s * (w / 2), y + v, out / 2, 0.018, 0.022, out, dark)
    k.box(o.x + s * (w / 2), y + h / 2, out, 0.03, h, 0.03, dark)
    k.box(o.x + (s * w) / 2, y + h / 2, out / 2, 0.014, h, 0.014, dark)
  }
  for (const v of [0.08, 0.6, h]) k.box(o.x, y + v, out, w, 0.024, 0.02, dark)
  const n = Math.round(w / 0.24)
  for (let i = 0; i <= n; i++) k.box(o.x + (i / n - 0.5) * w, y + h / 2, out, 0.013, h, 0.013, dark)
  for (let i = 0; i < n; i++)
    for (const s of both)
      k.box(o.x + ((i + 0.5) / n - 0.5) * w, y + 0.34, out, 0.012, Math.hypot(w / n, 0.5), 0.012, dark, 0, 0, s * Math.atan2(w / n, 0.5)) // prettier-ignore
  for (let i = 0; i < n; i++) k.ball(o.x + ((i + 0.5) / n - 0.5) * w, y + 0.73, out, 0.045, 0.07, 0.008, dark)
}

/** Wide dormer of a row of casements under a flat lead roof. */
export function wideDormer(k: Kit, x: number, z: number, low: number, { w = 2.7, h = 1.3, deep = 2.3 } = {}) {
  const y = low + h / 2
  k.box(x, y - 0.15, z - deep / 2, w, h + 0.3, deep, '#8d9194')
  k.box(x, y, z + 0.02, w, h, 0.07, white)
  for (const s of both)
    for (let i = 0; i < 2; i++) {
      const u = x + s * (0.4 + i * 0.54)
      panel(k, u, y + 0.04, z + 0.058, 0.46, h - 0.38, 'glass:#46525d', 1, 0.75)
      panel(k, u, y + 0.04, z + 0.066, 0.022, h - 0.38, white)
      for (const v of [-0.15, 0.15]) panel(k, u, y + 0.04 + v, z + 0.065, 0.46, 0.022, white)
    }
  k.box(x, low + h + 0.04, z - deep / 2 + 0.08, w + 0.22, 0.1, deep + 0.26, lead)
}

/** Lattice of thin laths between two posts, on a flat frame in the plane of x, or of z when `turn` is set. */
export function trellis(k: Kit, x: number, z: number, w: number, low: number, top: number, tint: string, turn = false) {
  const h = top - low,
    n = Math.max(2, Math.round(h / (w * 1.15))),
    cell = h / n
  k.at(x, low, z, turn ? Math.PI / 2 : 0, () => {
    for (const s of both) k.box(s * (w / 2), h / 2, 0, 0.05, h, 0.05, tint)
    for (let i = 0; i <= n; i++) if (i === 0 || i === n) k.box(0, i * cell, 0, w, 0.05, 0.045, tint)
    for (let i = 0; i < 2 * n; i++)
      for (const s of both)
        k.box(0, (i + 0.5) * (cell / 2), 0, 0.022, Math.hypot(w, cell / 2), 0.014, tint, 0, 0, s * Math.atan2(w, cell / 2)) // prettier-ignore
  })
}

/** Lead roof of a porch, curved like a tent, over a board with small drops. */
export function tent(k: Kit, x: number, half: number, out: number, low: number, tint: string) {
  const rings = [
    [0.16, 0],
    [0.02, 0.11],
    [-0.14, 0.27],
    [-0.36, 0.47],
    [-0.52, 0.55],
  ].map(([o, y]): Point[] => [
    [x - half - o, low + y, 0],
    [x - half - o, low + y, out + o],
    [x + half + o, low + y, out + o],
    [x + half + o, low + y, 0],
  ])
  for (let i = 1; i < rings.length; i++)
    for (let j = 0; j < 3; j++) {
      const [p, q] = [rings[i - 1], rings[i]]
      k.tri(p[j], p[j + 1], q[j + 1], tint)
      k.tri(p[j], q[j + 1], q[j], tint)
    }
  const top = rings[4]
  k.tri(top[0], top[1], top[2], tint)
  k.tri(top[0], top[2], top[3], tint)
  k.box(x, low - 0.03, out + 0.02, 2 * half + 0.2, 0.12, 0.07, tint)
  for (const s of both) k.box(x + s * (half + 0.07), low - 0.03, out / 2, 0.07, 0.12, out, tint)
  // Ribs of the lead over the front.
  for (const s of [-0.66, -0.22, 0.22, 0.66]) {
    const f = (o: number) => x + s * (half + o)
    k.rod(f(0.16), low + 0.01, out + 0.16, f(-0.14), low + 0.28, out - 0.14, 0.016, tint, 5)
    k.rod(f(-0.14), low + 0.28, out - 0.14, f(-0.52), low + 0.56, out - 0.52, 0.016, tint, 5)
  }
}

/** Sash with one bar down the middle of each half, as put into some of these houses later. */
export const plainSash = (k: Kit, o: Opening, seed = 0) => sash(k, o, seed, 2, 1)

/** Course of bricks on end across a front, over an opening or under a gutter. */
export function soldiers(k: Kit, l: number, r: number, y: number, { h = 0.215, step = 0.076, z = 0.002, tints = ['matte:#c98f60', 'matte:#bd8256'], joint = 'matte:#b48a62' } = {}) {
  k.box((l + r) / 2, y + h / 2, z, r - l, h, 0.012, joint)
  const n = Math.max(1, Math.round((r - l) / step))
  for (let i = 0; i < n; i++) k.box(l + ((i + 0.5) * (r - l)) / n, y + h / 2, z + 0.004, (r - l) / n - 0.012, h - 0.012, 0.014, tints[(i * 7) % 3 ? 0 : 1]) // prettier-ignore
}
