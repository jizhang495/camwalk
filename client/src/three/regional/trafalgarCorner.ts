import type { Kit } from '../kit'
import { coat, type Light, type Look } from './defrevilleParts'
import { flecks, glazing } from './trafalgarParts'

// Finishes of the block at the corner of Chesterton Road and Trafalgar Road,
// shared by its three parts: pale mixed bricks, slate and dark grey frames.
export const mixed: Look = {
  brick: coat('gault:#c6b797'),
  red: coat('gault:#c9b998'),
  stone: '#b9b2a2',
  frame: '#3a3d40',
}
export const newSlate = coat('slate:#6b7076'),
  hung = coat('slate:#5d6166'),
  grey = '#3a3d40',
  coping = '#ada189'

/** Opening for a dark metal window, with a brick sill of the wall's own colour. */
/** Depth of the brick beside a window. */
export const reveal = 0.13
export const opening = (x: number, w: number, low: number, top: number): Light => ({
  x,
  w,
  low,
  top,
  panes: 'open',
  head: 'none',
  deep: reveal,
})
/** Metal window in such an opening, divided into lights side by side. */
export function metalWindow(k: Kit, { x, w, low, top }: Light, lights = 1, rail?: number) {
  const [l, r] = [x - w / 2, x + w / 2]
  glazing(k, l, r, low, top, -0.12, {
    posts: Array.from({ length: lights - 1 }, (_, i) => l + ((i + 1) * w) / lights),
    rails: rail === undefined ? [] : [rail],
    frame: grey,
    bar: 0.055,
  })
}
/** Pale bricks among the others, as in the photograph of 2020. */
export const speckle = (k: Kit, w: number, low: number, high: number, holes: Light[] = []) =>
  flecks(k, w, low, high, Math.round(w * (high - low) * 3.2), '#ddd6c6', holes)
