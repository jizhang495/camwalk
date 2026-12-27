import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { door, downpipe, pierced, sectional, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { Elevation } from './types'

export const frame = 'metal:#343b42'
export const alloy = 'metal:#adb4b9'
export const skin = 'metal:#c0c3c4'

// Unit 10 has two long, low curved spans with a common valley. The tenant
// boundary cuts across the first span. Keep the bend in each outer flank,
// then flatten the ends of the roof into the straight fascia over the glass.
// Railpen's May 2025 board, second photograph on page 1 and diagram on page 3.
export function unitTenRoof(k: Kit, site: Feature, h: number, north: boolean) {
  const [a, b, c, d, e] = site.points
  const mix = (p: Vec2, q: Vec2, t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  const bend = north ? 0.744 : 0.427
  const at = (s: number, t: number, lift = 0): P3 => {
    const left = north ? (t < bend ? mix(d, c, t / bend) : mix(c, b, (t - bend) / (1 - bend))) : mix(d, c, t)
    const right = north ? mix(e, a, t) : t < bend ? mix(e, a, t / bend) : mix(a, b, (t - bend) / (1 - bend))
    const [x, z] = mix(left, right, s)
    const arch = t === 0 || t === 1 ? 0 : 6.8 * s * (1 - s)
    return [x, h + arch + lift, z]
  }
  const strip = (s: number, start: number, end: number, tint: string, lift = 0) =>
    sheet(k, [at(s, start, lift), at(s + 0.125, start, lift), at(s + 0.125, end, lift), at(s, end, lift)], tint)
  const stations = [0, 0.085, bend, 0.93, 1]
  for (let i = 0; i < 8; i++) {
    const s = i / 8
    for (let j = 1; j < stations.length; j++) strip(s, stations[j - 1], stations[j], skin)
    if (i === 0 || i === 7) continue
    for (let j = 0; j < 13; j++) {
      const t = 0.118 + j * 0.062
      strip(s, t, t + 0.014, 'matte:#c6bf98', 0.035)
    }
  }
  for (const t of [0.19, 0.49, 0.79]) {
    const [x, y, z] = at(0.5, t)
    k.box(x, y + 0.06, z, 1.54, 0.25, 1.14, frame, 0, -0.355)
    k.box(x, y + 0.235, z, 1.7, 0.12, 1.3, 'metal:#e8e7e1', 0, -0.355)
  }
}

// The west elevation has a continuous shadow slot, warm soffit and thin
// silver edge. This strip crosses the roof seam above the former store.
export function visor(k: Kit, w: number, h: number) {
  k.box(0, h - 0.216, 1.01, w + 0.058, 0.268, 2.04, 'matte:#915137')
  k.box(0, h - 0.184, 2.06, w + 0.058, 0.308, 0.16, frame)
  k.box(0, h - 0.082, 2.16, w + 0.058, 0.255, 0.082, alloy)
  k.box(0, h - 0.045, 1.04, w + 0.058, 0.108, 2.09, skin)
  for (let i = -3; i <= 3; i++) k.box(i * 5.1, h - 0.365, 1.4, 0.16, 0.034, 0.16, '#e9dfbd')
}

// Continue the orange-brown panels across the two mapped roof footprints.
// The long horizontal band of glazing is above the removable tenant fascia.
export function vacantFascia(k: Kit, from: number, to: number, head: number, top: number) {
  const x = (from + to) / 2,
    w = to - from
  k.box(x, (head + top) / 2, 0.045, w, top - head, 0.13, 'matte:#ac6241')
  for (let i = 1; i < 3; i++) panel(k, x, head + ((top - head) * i) / 3, 0.127, w, 0.024, '#764832')
  for (let i = 1; i < 5; i++)
    panel(k, from + (i * w) / 5, (head + top) / 2, 0.126, 0.025, top - head, '#86523e')
  k.box(x, head, 0.08, w, 0.115, 0.19, frame)
  k.box(x, top, 0.077, w, 0.086, 0.13, frame)
}

// Fill a recessed automatic entrance. The two leaves are on separate
// runners from the fixed panes. Keep the threshold on the local grade.
export function sliders(k: Kit, w: number, h: number, deep: number) {
  const leaf = w / 4
  panel(k, 0, h / 2, 0, w, h, 'glass:#293b42')
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * leaf,
      z = i === 1 || i === 2 ? 0.128 : 0.04
    panel(k, x, 1.2, z, leaf, 2.4, i === 1 || i === 2 ? 'glass:#42535a' : 'glass:#516464')
    k.box(x, 0.12, z + 0.025, leaf, 0.2, 0.038, frame)
    panel(k, x, 1.07, z + 0.03, leaf, 0.06, '#dfe2da')
    for (const s of [-1, 1]) k.box(x + s * (leaf / 2 - 0.028), 1.22, z + 0.045, 0.055, 2.44, 0.08, frame)
  }
  for (const x of [-w / 2, 0, w / 2]) k.box(x, (h + 2.4) / 2, 0.08, 0.08, h - 2.4, 0.09, frame)
  k.box(0, 2.43, 0.134, w + 0.04, 0.2, 0.18, frame)
  k.box(0, 2.395, 0.242, 0.34, 0.1, 0.07, '#1c2526')
  k.box(0, 0.015, deep / 2, w, 0.055, deep + 0.12, alloy)
}

export function louvre(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.046, w, h, 0.112, frame)
  for (let i = -2; i <= 2; i++)
    k.box(x, y + i * h * 0.177, 0.13, w - 0.1, h * 0.083, 0.08, 'metal:#767e81', 0.25)
}

// The Henley Road servicing side. Allow separate loading and personnel
// door positions, with uninterrupted high-level seams above either.
export function service(k: Kit, site: Feature, face: Elevation, base: number, exit: number, bay?: number) {
  const { w, h } = face
  const holes: Opening[] = []
  for (const x of bay === undefined ? [exit] : [exit, bay]) {
    const loading = x === bay,
      span = loading ? 4.25 : 1.17,
      y = threshold(k, site, face, x) + 0.03
    holes.push({
      x,
      y,
      w: span,
      h: loading ? 4.35 : 2.28,
      plain: true,
      deep: 0.17,
      lining: frame,
      fill: loading ? sectional('metal:#878e92') : door('enamel:#526067', frame),
    })
    if (loading) {
      k.box(x, y + 4.51, 0.128, 4.54, 0.3, 0.34, frame)
      for (const s of [-1, 1]) {
        k.box(x + s * 2.22, y + 2.19, 0.067, 0.16, 4.38, 0.18, frame)
        k.box(x + s * 2.215, y + 0.54, 0.17, 0.19, 1.08, 0.092, '#cb9c39')
      }
    }
    k.box(x, y + (loading ? 5.08 : 2.55), 0.112, 0.49, 0.18, 0.19, frame)
    panel(k, x, y + (loading ? 5.08 : 2.55), 0.222, 0.385, 0.11, '#e6e0c9')
  }
  pierced(k, [-w / 2, w / 2], [base, h], skin, holes)
  const n = Math.round(w / 3.6)
  for (let i = 1; i < n; i++) {
    const x = w * (i / n - 0.5),
      stop = holes.find((o) => Math.abs(x - o.x) < o.w / 2 + 0.22)
    const low = stop ? stop.y + stop.h : base
    panel(k, x, (h + low) / 2, 0.014, 0.034, h - low, 'metal:#899198')
  }
  for (const y of [h - 3.3, h - 1.48]) panel(k, 0, y, 0.018, w, 0.027, 'metal:#92989e')
  for (const s of [-1, 1]) downpipe(k, s * (w / 2 - 0.49), base, h - 0.23)
  k.box(0, h - 0.08, 0.04, w, 0.16, 0.25, frame)
}
