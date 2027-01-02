import type { Kit } from '../kit'
import { sashWindow, type SashLights } from './sashWindow'

// The projecting stone sill sits one brick course below the bottom rail.
export function sash(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  frame = '#ebe6d8',
  lights: SashLights = 3
) {
  sashWindow(k, x, y + h / 2, 0.012, w, h, lights, frame)
  k.box(x, y - 0.041, 0.037, w + 0.128, 0.082, 0.156, 'stone:#d2c6ac')
}
