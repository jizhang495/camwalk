import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from './botolphMasonry'
import { frame, roomWindow } from './orchardHotels'

export const buff = 'stock:#fff6d7:#dcc8a6:0.47'
export const plinth = 'stock:#d7c5b8:#a6988d:0.48'
export const coping = 'metal:#545b61'
export const rails = 'metal:#c3c7c2'

// The surveyed wings turn by slightly different angles. Work along
// the actual edge so the shared party walls and rear footpaths still fit.
export function edge(k: Kit, [x, z]: Vec2, [u, v]: Vec2, paint: (w: number) => void) {
  k.at(x, 0, z, Math.atan2(z - v, u - x), () => paint(Math.hypot(u - x, v - z)))
}

export function parapet(k: Kit, w: number, top: number) {
  k.box(w / 2, top - 0.092, -0.096, w, 0.184, 0.21, buff)
  k.box(w / 2, top + 0.035, -0.106, w + 0.028, 0.07, 0.276, coping)
}

export function flatWindow(k: Kit, x: number, sill: number, w: number, h: number, seed: number) {
  roomWindow(k, x, sill + h / 2, w, h, seed)
  if (w > 1.22) panel(k, x + (seed % 2 ? 1 : -1) * w * 0.128, sill + h / 2, 0.057, 0.057, h - 0.097, frame)
}

// The return to Osprey Drive has taller heads, an opaque lower
// panel in the upper light and a single outlined brick surround.
export function stackedPair(k: Kit, x: number, w: number, seed: number) {
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.458), 6.414, -0.039, 0.073, 5.35, 0.151, buff)
  k.box(x, 9.074, -0.046, w + 0.974, 0.091, 0.154, buff)
  flatWindow(k, x, 4.34, w, 1.54, seed)
  flatWindow(k, x, 6.25, w, 2.106, seed + 3)
  panel(k, x, 6.653, 0.063, w - 0.108, 0.677, 'metal:#727e87')
  panel(k, x, 7.009, 0.068, w - 0.082, 0.047, frame)
}

export function handrail(k: Kit, span: number, y: number) {
  for (const h of [0.068, 1.079]) k.box(0, y + h, 0, span, 0.043, 0.055, rails)
  const n = Math.ceil(span / 0.129)
  for (let i = 0; i <= n; i++)
    k.box(
      (i / n - 0.5) * (span - 0.04),
      y + 0.559,
      0,
      i === 0 || i === n || i === Math.floor(n / 2) ? 0.042 : 0.017,
      1.022,
      0.025,
      rails
    )
}

// A real recess rather than a rail applied over the brick face. The
// balcony door and its side light stay opaque to the private interior.
export function loggia(k: Kit, x: number, w: number) {
  k.at(x, 0, 0, 0, () => {
    panel(k, 0, 6.701, -1.365, w + 0.079, 6.538, 'stock:#c3a07b')
    for (const s of [-1, 1]) k.box(s * (w / 2 + 0.064), 6.722, -0.686, 0.128, 6.611, 1.38, buff)
    k.box(0, 3.639, -0.636, w, 0.324, 1.45, plinth)
    for (const [i, floor] of [3.804, 6.378].entries()) {
      k.box(0, floor - 0.136, -0.618, w + 0.065, 0.272, 1.69, 'castConcrete:#c5c3b9')
      k.box(0, floor - 0.231, 0.16, w + 0.1, 0.493, 0.183, rails)
      k.at(0, floor, 0.201, 0, () => handrail(k, w - 0.03, 0))
      k.at(0, 0, -1.362, 0, () => {
        flatWindow(k, -0.206, floor + 0.053, w - 0.754, 2.136, i + 3)
        k.box(w / 2 - 0.352, floor + 1.91, 0.071, 0.217, 0.16, 0.15, frame)
        panel(k, w / 2 - 0.352, floor + 1.901, 0.151, 0.164, 0.053, 'light:#efe4cf')
      })
    }
    for (const s of [-1, 1]) {
      k.cyl(s * (w / 2 + 0.115), 3.224, 0.119, 0.053, 0.053, 6.619, coping, 8)
      for (const y of [1.695, 3.307, 5.088]) k.cyl(s * (w / 2 + 0.115), y, 0.119, 0.067, 0.067, 0.068, frame, 8)
    }
  })
}
