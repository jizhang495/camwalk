import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { black, lining, sides, type Light } from './bridgeLaneParts'
import { sashWindow } from '../blocks/sashWindow'
import { plate } from './magdaleneRiver'
import { outline } from './quaysideParts'

// Houses 1 to 4 Portugal Place: dark gault brick with white lintels and painted
// reveals, tall round-headed doorways and curved iron guards over the cellar
// lights. Painters work in the frame of a wall: X from its left end as seen from
// outside, Y above the foundation and +Z facing outdoors.
// https://www.geograph.org.uk/photo/7373039 (28 December 2022)
export const brick = 'stock:#c5bca9',
  paint = 'paintedStock:#f0eee8',
  ink = 'enamel:#1d2022'

/** Dark sash in an opening with a white lintel and white painted reveals. */
export function paintedSash(k: Kit, o: Light, frame = ink) {
  const { x, sill, w, h } = o,
    y = sill + h / 2
  lining(k, outline({ x, sill, w, h }), 0, -0.13, paint)
  // The paint turns the corner on to the face of the wall by half a brick.
  for (const s of sides) k.box(x + s * (w / 2 + 0.045), y, 0.002, 0.09, h, 0.012, paint)
  plate(
    k,
    [
      [x - w / 2 - 0.09, sill + h],
      [x + w / 2 + 0.09, sill + h],
      [x + w / 2 + 0.17, sill + h + 0.27],
      [x - w / 2 - 0.17, sill + h + 0.27],
    ],
    [],
    paint,
    0.009
  )
  sashWindow(k, x, y, -0.13, w, h, 2, frame)
  k.box(x, sill - 0.045, 0.03, w + 0.14, 0.09, 0.2, frame === ink ? '#26292b' : '#e4e1d8')
}

/** Curved bars over a cellar light, from the wall down to the edge of the paving. */
export function cellarGuard(k: Kit, x: number, foot: number, w: number, high = 0.95, out = 0.42) {
  const n = Math.round(w / 0.1),
    curve: Vec2[] = [
      [0.02, high],
      [0.13, high + 0.02],
      [0.21, high - 0.1],
      [0.24, high * 0.62],
      [0.3, high * 0.34],
      [out, 0.05],
    ]
  for (let i = 0; i <= n; i++) {
    const u = x + (i / n - 0.5) * w
    for (let j = 1; j < curve.length; j++)
      k.rod(u, foot + curve[j - 1][1], curve[j - 1][0], u, foot + curve[j][1], curve[j][0], 0.011, black, 4)
  }
  k.box(x, foot + 0.05, out, w + 0.06, 0.035, 0.035, black)
  for (const s of sides) k.box(x + (s * w) / 2, foot + 0.05, out / 2, 0.035, 0.035, out, black)
  // Dark light behind it.
  k.box(x, foot + 0.4, 0.015, w - 0.1, 0.72, 0.03, '#efede6')
  k.box(x, foot + 0.4, 0.034, w - 0.24, 0.58, 0.02, 'glass:#2e3643')
  k.box(x, foot + 0.4, 0.048, 0.04, 0.58, 0.02, '#efede6')
}

/** Two or three stone steps in front of a raised door. */
export function steps(k: Kit, x: number, foot: number, sill: number, w: number, out = 0.3) {
  const n = Math.max(1, Math.round((sill - foot) / 0.19)),
    rise = (sill - foot) / n
  for (let i = 0; i < n; i++) {
    const deep = out * (n - i)
    k.box(x, foot + rise * (i + 0.5) - 0.02, deep / 2 - 0.02, w, rise + 0.04, deep, 'stone:#b3aa98')
  }
  return n * out
}
