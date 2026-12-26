import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'

const ivory = '#eeeade'
const zinc = 'metal:#bfc1ba'

// Both shutters are closed. The radial seams converge, but the two sides of
// the shutter stay parallel as they pass over the crown. Y = 0 at the track.
export function telescopeRoof(k: Kit, radius: number, rise: number, bearing: number) {
  k.at(0, 0, 0, bearing, () => {
    const panel = Math.PI / 12
    const point = (a: number, i: number, lift = 0): P3 => {
      const slope = (i * Math.PI) / 16
      const r = (radius + lift) * Math.cos(slope)
      return [r * Math.sin(a), (rise + lift) * Math.sin(slope), r * Math.cos(a)]
    }
    for (let j = 0; j < 24; j++) {
      const a = j * panel,
        b = a + panel
      const tint = ['metal:#eeeee7', 'metal:#e9eae5', 'metal:#f0eee9'][j % 3]
      for (let i = 0; i < 8; i++) {
        sheet(k, [point(a, i), point(b, i), point(b, i + 1), point(a, i + 1)], tint)
        // A narrow folded joint on each gore.
        sheet(
          k,
          [point(a, i), point(a + 0.009, i, 0.025), point(a + 0.009, i + 1, 0.025), point(a, i + 1)],
          zinc
        )
      }
    }
    k.cyl(0, -0.17, 0, radius + 0.02, radius + 0.02, 0.35, 'metal:#dddcd4', 32)
    k.cyl(0, -0.37, 0, radius + 0.06, radius + 0.06, 0.055, zinc, 32)
    k.cyl(0, -0.45, 0, radius - 0.035, radius - 0.035, 0.11, 'metal:#464542', 32)
    const half = radius * 0.255
    for (let j = 0; j < 16; j++) {
      const t = (Math.PI * (j + 0.5)) / 16
      const y = (rise + 0.036) * Math.sin(t),
        z = (radius + 0.036) * Math.cos(t)
      const tilt = Math.atan2(rise * Math.cos(t), radius * Math.sin(t))
      const run = 2 * Math.sin(Math.PI / 32) * Math.hypot(rise * Math.cos(t), radius * Math.sin(t))
      k.box(0, y, z, half * 2, 0.16, run + 0.03, 'metal:#e6e6df', tilt)
      for (const side of [-1, 1])
        k.box(side * half, y - 0.05 * Math.sin(t), z - 0.05 * Math.cos(t), 0.072, 0.325, run + 0.04, zinc, tilt)
    }
    for (const side of [-1, 1]) {
      k.box(0, -0.13, side * (radius + 0.125), half * 4.3, 0.074, 0.092, ivory)
      for (const f of [-1.9, -1.4, 1.4, 1.9]) {
        const back = Math.sqrt(radius ** 2 - (half * f) ** 2)
        k.rod(half * f, -0.09, side * (back - 0.04), half * f, -0.14, side * (radius + 0.14), 0.035, zinc, 6)
      }
    }
  })
}

// Divided lights shared by the instrument rooms and timber field huts.
// Keep the panes behind the stiles and the sill proud of the lower rail.
export function instrumentWindow(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  paint = ivory
) {
  const mid = sill + h / 2
  k.box(x, mid, 0.014, w, h, 0.04, '#423c32')
  k.box(x, mid, 0.036, w - 0.084, h - 0.08, 0.024, 'glass:#354350')
  for (let i = 0; i <= cols; i++) {
    const frame = i === 0 || i === cols
    k.box(x + (i / cols - 0.5) * (w - 0.055), mid, 0.067, frame ? 0.06 : 0.028, h, frame ? 0.115 : 0.05, paint)
  }
  for (let i = 0; i <= rows; i++) {
    const frame = i === 0 || i === rows
    const rail = rows >= 4 && i === rows / 2
    k.box(
      x,
      sill + 0.03 + ((h - 0.06) * i) / rows,
      0.075,
      w - 0.116,
      frame || rail ? 0.06 : 0.029,
      frame ? 0.107 : 0.052,
      paint
    )
  }
  k.box(x, sill - 0.044, 0.075, w + 0.13, 0.088, 0.205, paint)
}

export function fieldDoor(k: Kit, x: number, y: number, paint: string, cols: number, rows: number) {
  k.at(x, y, 0, 0, () => {
    k.box(0, 1.07, 0.016, 1.05, 2.14, 0.055, '#342e2a')
    k.box(0, 1.07, 0.052, 0.96, 2.1, 0.035, paint)
    for (const side of [-1, 1]) k.box(side * 0.526, 1.065, 0.069, 0.062, 2.13, 0.148, paint)
    k.box(0, 2.16, 0.075, 1.13, 0.078, 0.17, paint)
    k.box(0, -0.058, 0.081, 1.18, 0.148, 0.275, 'stone:#958f80')
    const sill = rows === 3 ? 1.0 : 1.19
    k.at(0, 0, 0.065, 0, () => instrumentWindow(k, 0, sill, 0.8, 1.98 - sill, cols, rows, paint))
    for (const y of [0.12, 0.48, 0.82]) k.box(0, y, 0.084, 0.8, 0.057, 0.04, paint)
    k.box(0.375, 0.922, 0.109, 0.063, 0.17, 0.079, 'metal:#383733')
    k.box(0.34, 0.961, 0.161, 0.14, 0.033, 0.041, 'metal:#b2ad99')
  })
}

export function rainpipe(k: Kit, x: number, bottom: number, top: number) {
  k.cyl(x, (bottom + top) / 2, 0.093, 0.047, 0.047, top - bottom, 'metal:#d4d2c5', 8)
  for (const y of [bottom + 0.24, top - 0.36]) k.box(x, y, 0.066, 0.109, 0.06, 0.166, zinc)
  k.rod(x, top - 0.04, 0.093, x, top + 0.12, 0.22, 0.052, zinc, 8)
}

// Overlapping feather-edge cladding above a darker ground skirt.
export function hutBoards(k: Kit, w: number, base: number, h: number, skirt: number) {
  k.box(0, (h + base) / 2, -0.095, w + 0.014, h - base, 0.19, '#40362f')
  k.box(0, (skirt + base) / 2, 0.009, w + 0.019, skirt - base, 0.035, '#615447')
  const count = Math.round((h - skirt) / 0.154)
  const step = (h - skirt) / count
  for (let i = 0; i < count; i++) {
    k.box(
      0,
      skirt + (i + 0.5) * step,
      0.004,
      w,
      step - 0.003,
      0.036,
      ['#503e35', '#534139', '#4b3c37'][i % 3],
      -0.091
    )
  }
}
