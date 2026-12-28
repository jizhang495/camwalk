import type { Kit } from './kit'
import { coat, face, panel, type Point } from './regional/homeFinish'

const ink = '#202b35'
const sides = [-1, 1]
const gault = coat('gault:#ffeac2:#b9ab9b:0.74')
const red = coat('brick:#c76d54:#b57762:0.55')
const wall = 0.183

// A plain, narrow one-over-one sash. The shared finish supplies the two
// lights and rail. Keep the physical rail on that same centreline.
export function passageSash(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  k.box(x, y, z - 0.013, w, h, 0.052, '#2a2623')
  k.box(x, y, z + 0.012, w - 0.092, h - 0.082, 0.026, 'sash:#f7f6f1')
  k.box(x, y, z + 0.032, w - 0.093, 0.042, 0.028, '#f9f6eb')
  for (const side of sides) k.box(x + side * (w / 2 - 0.035), y, z + 0.036, 0.068, h, 0.056, ink)
}

// Paired lights inside a recessed red segmental head. The right-hand
// return continues the same motif around the bend in the passage.
export function passageArch(k: Kit, x: number, sill: number, top: number, w: number) {
  const h = top - sill,
    r = w / 2,
    rise = Math.min(0.96, r * 0.66)
  panel(k, x - r, x + r, sill, top, wall + 0.004, red)
  const centre: Point = [x, top, wall + 0.004]
  for (let i = 0; i < 16; i++) {
    const point = (j: number): Point => [
      x + r * Math.cos((j * Math.PI) / 16),
      top + rise * Math.sin((j * Math.PI) / 16),
      centre[2],
    ]
    const a = point(i),
      b = point(i + 1)
    face(
      k,
      [centre, a, b],
      red,
      [
        [x, top],
        [a[0], a[1]],
        [b[0], b[1]],
      ],
      [1, 0.73, 0.73]
    )
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      0.21,
      Math.hypot(a[0] - b[0], a[1] - b[1]) + 0.009,
      0.06,
      0.091,
      '#895340',
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
  for (const s of sides) {
    const u = x + (s * w) / 4
    passageSash(k, u, sill + h / 2 - 0.038, 0.205, Math.min(0.968, w * 0.36), h - 0.127)
    k.box(x + s * (r - 0.052), sill + h / 2, 0.215, 0.126, h, 0.1, '#a85840')
  }
  k.box(x, sill - 0.044, 0.164, w + 0.149, 0.11, 0.318, '#675043')
}

// The north elevation of w1288730359 faces Town and Gown. In the
// 25 January 2023 view the arches continue around the change of plane.
// https://www.geograph.org.uk/photo/7393572
// Retain the seven-bay rhythm beyond the visible heads. EastFrontages
// supplies the existing entrance, fascia and lettering below this cornice.
export function passageReturn(k: Kit, w: number, h: number) {
  const half = w / 2,
    step = (w - 0.11) / 7
  panel(k, -half, half, 3.465, h, wall, gault)
  k.box(0, h - 0.069, 0.128, w, 0.138, 0.293, '#d4c4af')
  k.box(0, 3.554, 0.144, w, 0.154, 0.302, '#423632')
  k.box(0, 3.67, 0.148, w, 0.081, 0.363, '#c3ab92')
  for (let i = -3; i <= 3; i++) {
    passageArch(k, i * step, 3.837, h - 1.074, step * 0.792)
    if (i === 0) continue
    k.box(i * step, 0.299, 0.147, step - 0.157, 0.437, 0.095, ink)
    k.box(i * step, 0.531, 0.167, step - 0.141, 0.065, 0.134, '#625047')
  }
  for (let i = 1; i < 7; i++) {
    const x = (i - 3.5) * step
    k.box(x, 1.435, 0.144, 0.147, 2.693, 0.148, ink)
    k.box(x, 2.686, 0.188, 0.246, 0.15, 0.165, '#3c3638')
    if (Math.abs(x) > 3.6) {
      k.box(x, 3.106, 0.207, 0.173, 0.739, 0.166, ink)
      k.box(x, 3.409, 0.231, 0.299, 0.12, 0.198, '#3c3638')
    }
    if (i % 2 === 1) {
      k.cyl(x, (h + 3.764) / 2, 0.238, 0.047, 0.047, h - 3.764, ink, 7)
      for (const y of [4.132, h - 0.419]) k.box(x, y, 0.219, 0.159, 0.057, 0.158, '#363136')
    }
  }
}
