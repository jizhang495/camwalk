import type { Kit } from '../kit'
import { plane, type Item } from './catharineParts'
import { lights, sash, type Opening, type Site } from './gwydirParts'
import { coat, type Coat, type Point } from './homeFinish'

// White walls, dark window casings and hipped roofs of Braeside, Ethelreda and the lodge
// at 1 Chesterton Lane, all in Castle Court of Clare College.
export const white = coat('render:#eceae3'),
  whiteBrick = coat('painted:#ebe9e1'),
  plinthGrey = coat('render:#575756'),
  tar = coat('render:#2d2c2b'),
  sash0 = '#efeee9'

type Cased = {
  /** Panes across, and rows in each sash. */
  panes?: number
  rows?: number
  /** Side-hung lights instead of sashes. */
  casement?: number
  casing?: string
  blind?: number
}
/** White window in a dark flat casing that stands just proud of the wall. */
export const cased = (at: number, w: number, low: number, top: number, look: Cased = {}): Item => {
  const { panes = 3, rows = 2, casement, casing = '#2c3236', blind } = look,
    f = 0.075
  return {
    from: at - w / 2,
    to: at + w / 2,
    low,
    top,
    deep: 0.07,
    paint: (k, o) => {
      const inner: Opening = { ...o, w: o.w - 2 * f, low: o.low + f, top: o.top - f }
      if (casement) lights(k, inner, { frame: sash0, parts: casement, bars: rows })
      else sash(k, inner, { frame: sash0, lights: panes, rows, blind })
      for (const t of [-1, 1]) {
        k.box(o.x + t * (o.w / 2 - f / 2 + 0.01), (o.low + o.top) / 2, -0.012, f + 0.02, o.top - o.low + 0.04, 0.075, casing) // prettier-ignore
        k.box(o.x, (o.low + o.top) / 2 + t * ((o.top - o.low) / 2 - f / 2 + 0.01), -0.01, o.w + 0.03, f + 0.02, 0.078, casing) // prettier-ignore
      }
      k.box(o.x, o.low - 0.02, 0.03, o.w + 0.16, 0.07, 0.14, casing)
    },
  }
}

export type Rect = { l: number; r: number; near: number; far: number }
/** Hipped roof cut off by a flat top. */
export function crowned(
  k: Kit,
  s: Site,
  { base, eaves, crown, top, paint, lead = 'metal:#8d949a', cap = '#6d3f36' }: { base: Rect; eaves: [number, number]; crown: Rect; top: number; paint: Coat; lead?: string; cap?: string } // prettier-ignore
) {
  const [front, back] = eaves
  const a: Point[] = [
      [base.l, front, base.near],
      [base.r, front, base.near],
      [base.r, back, base.far],
      [base.l, back, base.far],
    ],
    b: Point[] = [
      [crown.l, top, crown.near],
      [crown.r, top, crown.near],
      [crown.r, top, crown.far],
      [crown.l, top, crown.far],
    ]
  plane(k, s, paint, front, a[0], a[1], b[1], b[0])
  plane(k, s, paint, back, a[2], a[3], b[3], b[2])
  // The sides twist a little where front and back eaves differ, so each is two triangles.
  for (const [p, q, u, v] of [
    [a[1], a[2], b[2], b[1]],
    [a[3], a[0], b[0], b[3]],
  ]) {
    plane(k, s, paint, Math.min(p[1], q[1]), p, q, u)
    plane(k, s, paint, Math.min(p[1], q[1]), p, u, v)
  }
  k.box((crown.l + crown.r) / 2, top + 0.01, (crown.near + crown.far) / 2, crown.r - crown.l + 0.16, 0.1, crown.near - crown.far + 0.16, lead) // prettier-ignore
  a.forEach((p, i) => k.rod(p[0], p[1] + 0.02, p[2], b[i][0], top, b[i][2], 0.075, cap, 6))
}

/** Rectangular painted stack with a small cornice and red pots. */
export function whiteStack(
  k: Kit,
  x: number,
  z: number,
  low: number,
  top: number,
  { w = 0.9, d = 0.62, pots = 2, tint = '#ebe9e2', cap = '#d9d6cd' } = {}
) {
  // prettier-ignore
  k.box(x, (low + top) / 2, z, w, top - low, d, tint)
  k.box(x, top - 0.12, z, w + 0.1, 0.09, d + 0.1, cap)
  k.box(x, top + 0.03, z, w + 0.06, 0.07, d + 0.06, '#8a8780')
  for (let i = 0; i < pots; i++) {
    const at = x + (i - (pots - 1) / 2) * (w * 0.46)
    k.cyl(at, top + 0.22, z, 0.1, 0.13, 0.32, '#a5553c', 8)
    k.cyl(at, top + 0.39, z, 0.12, 0.12, 0.05, '#a5553c', 8)
  }
}
