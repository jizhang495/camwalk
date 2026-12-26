import type { Kit } from '../kit'
import { aged, arch, ashlar, panes, sides } from './oldPress'

// Both early twentieth-century printing ranges have groups of metal
// casements set in stone. The openings at the Pitt end are taller.
export function worksWindow(k: Kit, x: number, sill: number, w: number, h: number, red: string, glass: string) {
  const y = sill + h / 2
  const head = sill + h
  const frame = '#c9c4b7'
  arch(k, x, head + 0.043, 0.034, w + 0.408, 0.409, red)
  arch(k, x, head + 0.041, 0.065, w + 0.231, 0.27, ashlar)
  k.box(x, sill - 0.072, 0.043, w + 0.279, 0.151, 0.23, aged)
  k.box(x, head, 0.039, w + 0.233, 0.133, 0.127, ashlar)
  panes(k, x, y, w, h, 6, h > 2.25 ? 6 : 5, frame, glass)
  for (const s of sides) {
    k.box(x + (s * w) / 6, y, 0.071, 0.135, h + 0.05, 0.176, aged)
    k.box(x + s * (w / 2 + 0.058), y, 0.044, 0.106, h + 0.041, 0.114, ashlar)
  }
  const tr = y + h * (h > 2.25 ? 1 / 6 : 0.1)
  k.box(x, tr, 0.079, w, 0.063, 0.073, '#857f70')
}
