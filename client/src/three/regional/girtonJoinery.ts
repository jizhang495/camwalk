import { collegeGlazing } from '../blocks/collegeGlazing'
import type { Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { sheet, type P3 } from './placeParts'
import { hole, pierced, quad, type Hole } from './wychfieldParts'

// Waterhouse's red brick, dark patterned panels and moulded terracotta.
// The joints are particularly visible against the upper stages of the tower.
export const russet = 'brick:#c78b70:#775a49:0.8',
  diaper = 'brick:#988373:#514e49:0.91',
  terra = 'stone:#d58c6b',
  oxblood = 'brick:#95503d',
  tiles = 'plainClay:#884734',
  paint = '#eee9df'

// A pointed head over a rectangular reveal. The masonry spandrels mask
// the corners of the glass, with a raised moulding following the intrados.
export function pointed(
  k: Kit,
  x: number,
  spring: number,
  w: number,
  rise: number,
  finish = terra,
  line = 0.09,
  z = 0.055,
  spandrel: string | false = finish
) {
  // Below the large gateways the moulding is a continuous chamfer.
  // Its outside edge beds into the spandrel. Only the larger arches
  // stand clear enough to see the full depth of each voussoir.
  const large = w > 3 || (!spandrel && w > 0.35)
  const n = large ? (w > 1.6 ? 5 : 3) : w > 1.6 ? 3 : 2
  for (const s of [-1, 1]) {
    const edge = (t: number, d: number): P3 => [
      x + s * (w / 2 + d) * (1 - t * t),
      spring + (rise + d) * t * (1.23 - 0.23 * t),
      z - d + 0.007,
    ]
    let u = x + (s * w) / 2,
      y = spring
    for (let j = 1; j <= n; j++) {
      const t = j / n,
        v = x + ((s * w) / 2) * (1 - t * t),
        Y = spring + rise * t * (1.23 - 0.23 * t)
      if (large) {
        k.box(
          (u + v) / 2,
          (Y + y) / 2,
          z,
          Math.hypot(v - u, Y - y) + line * 0.32,
          line,
          line * 1.47,
          finish,
          0,
          0,
          Math.atan2(Y - y, v - u)
        )
      } else {
        const [a, b] = s < 0 ? [(j - 1) / n, t] : [t, (j - 1) / n]
        const h = line / 2
        sheet(k, [edge(a, -h), edge(b, -h), edge(b, h), edge(a, h)], finish)
      }
      if (spandrel) {
        const [l, r, low, high] = s > 0 ? [v, u, Y, y] : [u, v, y, Y]
        sheet(
          k,
          [
            [l, low, 0.009],
            [r, high, 0.009],
            [r, spring + rise, 0.009],
            [l, spring + rise, 0.009],
          ],
          spandrel
        )
      }
      u = v
      y = Y
    }
  }
}

// Each sash or pair of sashes is set behind a continuous terracotta surround.
// Supply the opening to pierced() along with the rest of the same wall.
export function sash(k: Kit, g: Hole, n: number, seed: number, rise = 0.31) {
  const { l, r, y, Y } = g,
    z = -(g.deep ?? 0.18),
    h = Y - y,
    w = (r - l) / n
  for (let i = 0; i < n; i++) {
    const x = l + w * (i + 0.5)
    collegeGlazing(k, x, (y + Y) / 2, z, w, h, { style: 'sash', seed: seed + i, rail: 0.55 })
    for (const u of [x - w / 2 + 0.04, x + w / 2 - 0.04]) quad(k, u - 0.029, u + 0.029, y, Y, z + 0.028, paint)
    for (const v of [y + 0.036, y + h * 0.55])
      quad(k, x - w / 2, x + w / 2, v - 0.032, v + 0.032, z + 0.035, paint)
    if (rise) pointed(k, x, Y - rise, w - 0.12, rise, terra, 0.075, 0.036)
    else quad(k, x - w / 2, x + w / 2, Y - 0.062, Y, z + 0.032, paint)
  }
  for (let i = 0; i <= n; i++) k.box(l + i * w, (y + Y) / 2, -0.025, 0.11, h + 0.08, 0.255, terra)
  for (const v of [y - 0.052, Y + 0.052]) k.box((l + r) / 2, v, 0.015, r - l + 0.24, 0.105, 0.29, terra)
}

// White timber gables rise through the steep principal slopes. The rear
// ends of each small roof run into the pitch.
export function dormer(k: Kit, x: number, eaves: number, w: number, cover = tiles) {
  k.at(x, eaves, -0.29, 0, () => {
    const h = w * 0.5,
      y = 1.85,
      peak = y + w * 0.67,
      broad = w > 1.9
    const g = hole(0, w - 0.35, 0.16, 1.54, 0.1)
    pierced(k, [-h, h], [0, y], [g], paint)
    collegeGlazing(k, 0, 0.93, -0.1, w - 0.35, 1.54, { style: 'sash', seed: Math.round(x * 11) })
    for (const b of broad ? [0.57, 0.94, 1.34] : [1.06, 1.4])
      quad(k, g.l, g.r, b - 0.022, b + 0.022, -0.058, paint)
    if (broad) {
      for (const s of [-1, 1]) k.box(s * ((w - 0.35) / 6), 0.93, -0.026, 0.092, 1.54, 0.134, paint)
    } else {
      if (w > 1.59) k.box(0, 0.93, -0.026, 0.096, 1.54, 0.134, paint)
      for (const s of [-1, 1]) k.box((s * (w - 0.35)) / 4, 1.38, -0.05, 0.041, 0.62, 0.054, paint)
    }
    sheet(
      k,
      [
        [-h, y, 0],
        [h, y, 0],
        [0, peak, 0],
      ],
      russet
    )
    for (const s of [-1, 1]) {
      const edge = s * (h + 0.09)
      k.box(s * (h - 0.04), y / 2, -1, 0.08, y, 2, '#d1cbc0')
      const slope = Math.atan2(peak - y + 0.12, Math.abs(edge))
      k.box(
        edge / 2,
        (y + peak - 0.12) / 2,
        -1.22,
        Math.hypot(edge, peak - y + 0.12),
        0.13,
        2.76,
        cover,
        0,
        0,
        -s * slope
      )
      k.box(
        edge / 2,
        (y + peak - 0.25) / 2,
        0.17,
        Math.hypot(edge, peak - y + 0.12),
        0.145,
        0.075,
        broad ? oxblood : paint,
        0,
        0,
        -s * slope
      )
    }
    k.box(0, 0.07, 0.04, w + 0.12, 0.13, 0.24, paint)
  })
}

export function rooms(k: Kit, width: number, base: number, eaves: number, count: number, attic = true) {
  const step = width / count,
    openings: Hole[] = []
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5 - count / 2) * step,
      paired = step > 2.69 && (i % 3 !== 0 || (!attic && count === 2 && width > 7))
    for (let row = 0; row < 2; row++) {
      const g = hole(x, paired ? 1.73 : 0.91, 0.71 + (row * eaves) / 2, eaves / 2 - 1.19, 0.165)
      openings.push(g)
      sash(k, g, paired ? 2 : 1, Math.round(width * 10) + i * 3 + row, row ? 0.29 : 0.18)
    }
    if (attic) dormer(k, x, eaves, Math.min(step * 0.61, paired ? 1.835 : 1.335))
  }
  pierced(k, [-width / 2, width / 2], [base, eaves], openings, russet)
  for (const h of [0.42, eaves / 2, eaves - 0.18])
    k.box(0, h, 0.028, width, 0.13, 0.15, h === eaves / 2 ? oxblood : terra)
  for (let i = 1; i < count; i += 3) {
    const x = (i - count / 2) * step
    k.cyl(x, (base + eaves) / 2, 0.117, 0.058, 0.058, eaves - base, 'metal:#70645a', 6)
  }
}

// A continuous stone arch surrounds several narrower pointed lights.
// Project the mullions to the arch, leaving the fan above each light dark.
export function tracery(k: Kit, g: Hole, count: number, rise: number, seed: number, wall = russet) {
  const { l, r, y, Y } = g,
    z = -(g.deep ?? 0.21),
    w = r - l,
    step = w / count
  quad(k, l, r, y, Y, z, 'glass:#353842')
  for (let i = 0; i < count; i++) {
    const x = l + step * (i + 0.5),
      axis = Math.abs((2 * (i + 0.5)) / count - 1)
    const top = Y - rise * (0.36 + axis * axis * 0.78),
      h = top - y
    if (h < 2.5) {
      // Each low light in the long cloister reflects one room through
      // its six panes. The chapel lights above retain individual tints.
      const a = step / 2 - 0.042
      windowGlass(k, x, (y + top) / 2, z + 0.023, 2 * a, h, seed + i, true)
      quad(k, x - 0.008, x + 0.008, y, top, z + 0.031, '#817e77')
      for (const v of [y + h / 3, y + (2 * h) / 3])
        quad(k, x - a, x + a, v - 0.008, v + 0.008, z + 0.035, '#928d83')
    } else {
      collegeGlazing(k, x, (y + top) / 2, z + 0.023, step - 0.083, h, {
        style: 'leaded',
        seed: seed + i,
        cols: 2,
        rows: Math.max(3, Math.round(h / 0.82)),
        skyRows: 0,
      })
    }
    k.at(0, 0, z + 0.074, 0, () => pointed(k, x, top - step * 0.43, step - 0.107, step * 0.43, terra, 0.072))
    if (h > 2.5) k.box(x, y + h * 0.53, z + 0.077, step, 0.087, 0.12, terra)
  }
  for (let i = 0; i <= count; i++) {
    const top = Y - rise * (1 - Math.sqrt(1 - Math.abs((2 * i) / count - 1)))
    const x = l + step * i
    // The rear is buried in glass, the ends in the head and sill.
    quad(k, x - 0.059, x + 0.059, y, top, 0.0665, terra)
    for (const s of [-1, 1]) {
      const back = (i === 0 && s === -1) || (i === count && s === 1) ? 0 : z
      k.at(x + s * 0.059, 0, 0, (s * Math.PI) / 2, () =>
        quad(k, s < 0 ? back : -0.0665, s < 0 ? 0.0665 : -back, y, top, 0, terra)
      )
    }
  }
  pointed(k, (l + r) / 2, Y - rise, w, rise, terra, Math.min(0.165, w / 22), 0.055, wall)
  k.box((l + r) / 2, y - 0.08, -0.017, w + 0.32, 0.156, 0.39, terra)
}
