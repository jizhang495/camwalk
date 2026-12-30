import { panel } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'

export const kiteGlass = 'plateGlass:#a5bfc4'

// Closed timber doors on the side streets of the Kite. Build the leaf around
// the panes so that the view through it continues into the display window.
export function glazedLeaf(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  paint: string,
  paneWidth: number,
  sill: number,
  height: number,
  paired = false
) {
  const head = sill + height
  const side = (w - paneWidth) / 2
  k.box(x, y + sill / 2, z, w, sill, 0.06, paint)
  k.box(x, y + (head + h) / 2, z, w, h - head, 0.06, paint)
  for (const s of [-1, 1]) {
    k.box(x + (s * (w - side)) / 2, y + sill + height / 2, z, side, height, 0.06, paint)
    k.box(x + s * w * 0.23, y + sill * 0.47, z + 0.031, w * 0.34, sill * 0.68, 0.012, '#141719')
    k.box(x + s * w * 0.23, y + sill * 0.47, z + 0.04, w * 0.34 - 0.05, sill * 0.68 - 0.05, 0.016, paint)
  }
  panel(k, x, y + sill + height / 2, z, paneWidth, height, kiteGlass)
  if (paired) k.box(x, y + sill + height / 2, z + 0.008, 0.065, height, 0.05, paint)
  k.box(x, y + sill - 0.067, z + 0.045, 0.24, 0.06, 0.03, 'metal:#bf9959')
  k.ball(x - w * 0.42, y + 0.96, z + 0.069, 0.034, 0.034, 0.034, 'metal:#bf9959')
}
