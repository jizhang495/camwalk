import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { door, downpipe, pierced, sectional, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, type P3 } from '../regional/placeParts'
import type { Elevation } from './types'

export const eaves = 7.9
export const steel = 'metal:#88949c',
  trim = 'metal:#394249',
  sheetMetal = 'metal:#b8babc'

// Railpen's second aerial on the May 2025 welcome board shows two low
// ridges along the end store and a shorter single run behind the pharmacy.
export function retailRoof(k: Kit, [a, b, c, d]: Vec2[], spans: number, rise: number) {
  const point = (p: Vec2, q: Vec2, t: number, up = 0): P3 => [
    p[0] + (q[0] - p[0]) * t,
    eaves + up,
    p[1] + (q[1] - p[1]) * t,
  ]
  for (let i = 0; i < spans; i++) {
    const lo = i / spans,
      hi = (i + 1) / spans,
      mid = (hi + lo) / 2
    const l = point(a, d, mid, rise),
      r = point(b, c, mid, rise)
    const fl = point(a, d, lo),
      fr = point(b, c, lo),
      bl = point(a, d, hi),
      br = point(b, c, hi)
    sheet(k, [fl, fr, r, l], sheetMetal)
    sheet(k, [l, r, br, bl], 'metal:#a7abae')
    sheet(k, [bl, fl, l], steel)
    sheet(k, [fr, br, r], steel)
    k.rod(...l, ...r, 0.078, steel, 6)
    if (i) k.rod(...fl, ...fr, 0.1, trim, 6)
  }
}

// Automatic doors within a recessed bay. The central leaves slide past
// fixed sidelights on a second track. Local zero is the sill.
export function sliders(k: Kit, w: number, band: string) {
  const leaf = w / 4
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * leaf,
      moving = i === 1 || i === 2,
      z = moving ? 0.047 : -0.026
    panel(k, x, 1.19, z, leaf, 2.38, moving ? 'glass:#354450' : 'glass:#515d62')
    k.box(x, 0.1, z + 0.031, leaf, 0.18, 0.05, steel)
    k.box(x, 1.14, z + 0.022, leaf - 0.09, 0.073, 0.027, band)
    for (const side of [-1, 1]) k.box(x + side * (leaf / 2 - 0.023), 1.23, z + 0.045, 0.046, 2.46, 0.074, trim)
  }
  k.box(0, 2.42, 0.052, w + 0.04, 0.19, 0.22, trim)
  k.box(0, 2.372, 0.179, 0.32, 0.095, 0.093, '#252629')
  k.box(0, 0.013, 0.033, w + 0.03, 0.04, 0.36, steel)
}

// Keep the joints on the blank walls but stop the plinth and cladding
// short of the recessed loading bays. Positions on the yard are estimated.
export function yard(
  k: Kit,
  site: Feature,
  face: Elevation,
  base: number,
  staff: number[],
  loading: number[],
  from = -face.w / 2,
  to = face.w / 2
) {
  const openings: Opening[] = []
  for (const x of [...staff, ...loading]) {
    const goods = loading.includes(x)
    const y = threshold(k, site, face, x) + 0.035,
      w = goods ? 3.92 : 1.12,
      h = goods ? 4.08 : 2.25
    openings.push({
      x,
      y,
      w,
      h,
      plain: true,
      deep: 0.16,
      lining: trim,
      fill: goods ? sectional(steel) : door('enamel:#505960', trim),
    })
    if (goods) {
      k.box(x, y + h + 0.18, 0.088, w + 0.28, 0.35, 0.38, trim)
      for (const s of [-1, 1]) {
        const jamb = x + s * (w / 2 + 0.087)
        k.box(jamb, y + h / 2, 0.052, 0.17, h, 0.164, steel)
        k.box(jamb, y + 0.39, 0.138, 0.21, 0.78, 0.142, '#35383b')
      }
    } else k.box(x, y + h + 0.28, 0.089, 0.54, 0.126, 0.18, '#e7e6d8')
  }
  pierced(k, [from, to], [base, eaves], sheetMetal, openings)
  let start = from
  const plinth = (end: number) => {
    if (end > start)
      panel(k, (start + end) / 2, (base + 0.76) / 2, 0.019, end - start, 0.76 - base, 'stone:#9c9890')
  }
  for (const o of openings.sort((a, b) => a.x - b.x)) {
    plinth(o.x - o.w / 2)
    start = o.x + o.w / 2
  }
  plinth(to)
  const count = Math.ceil((to - from) / 4.6)
  for (let i = 1; i < count; i++) {
    const x = from + ((to - from) * i) / count
    const hole = openings.find((o) => Math.abs(x - o.x) < o.w / 2 + 0.24)
    const foot = hole ? hole.y + hole.h + 0.42 : 0.76
    k.box(x, (eaves + foot) / 2, 0.023, 0.075, eaves - foot, 0.062, steel)
  }
  k.box((from + to) / 2, eaves - 0.084, 0.041, to - from, 0.18, 0.205, steel)
  for (const x of [from + 0.46, to - 0.46]) downpipe(k, x, base, eaves - 0.32, trim)
}
