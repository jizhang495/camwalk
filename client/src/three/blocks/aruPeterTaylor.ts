import type { Kit } from '../kit'
import { panel } from './aruCourt'

export const buff = 'stock:#e4be80',
  baseBrick = 'brick:#b45e42',
  attic = 'plaster:#c69e67',
  edge = 'metal:#5c5966'
const panes = ['glass:#52616b', 'glass:#485460', 'glass:#626674', 'glass:#454b59', 'glass:#6e6b6b']

// A single bedroom casement. Pairs share a grey infill over the band of
// buff brick or a deeper metal panel between two floors on the court.
export function casement(k: Kit, x: number, sill: number, n: number, w = 1.27) {
  const head = sill + 1.26,
    l = x - w / 2,
    r = x + w / 2
  // The projecting sill closes the bottom. Splay both jambs towards the
  // glass and bring the dark lintel out to the same depth as the jambs.
  for (const s of [-1, 1]) {
    const a = x + (s * w) / 2,
      b = a - s * 0.056,
      y0 = s < 0 ? sill : head,
      y1 = s < 0 ? head : sill
    k.tri([a, y0, 0.11], [b, y0, 0.04], [b, y1, 0.04], edge)
    k.tri([b, y1, 0.04], [a, y1, 0.11], [a, y0, 0.11], edge)
  }
  k.tri([l, head, 0.11], [l + 0.056, head - 0.062, 0.04], [r - 0.056, head - 0.062, 0.04], '#423d43')
  k.tri([l, head, 0.11], [r - 0.056, head - 0.062, 0.04], [r, head, 0.11], '#423d43')
  panel(k, x, sill, 0.04, w - 0.112, 1.198, panes[n % panes.length])
  if (n % 5 === 2 || n % 7 === 0)
    panel(k, x + (n % 2 ? 1 : -1) * (w * 0.405 - 0.056), sill + 0.026, 0.052, w * 0.19, 1.17, '#afa696')
  k.box(x, sill, 0.074, w + 0.038, 0.055, 0.157, 'metal:#797a83')
}

export function pair(k: Kit, x: number, sill: number, n: number, stacked = false) {
  const h = stacked ? 3.94 : 1.3
  panel(k, x, sill, 0.018, 3.07, h, 'metal:#9094a2')
  k.box(x, sill + h / 2, 0.062, 0.076, h, 0.08, edge)
  for (const s of [-1, 1]) {
    casement(k, x + 0.861 * s, sill, n + (s + 1) / 2)
    if (stacked) casement(k, x + 0.861 * s, sill + 2.68, n + 4 + s)
  }
}

// Ground, upper brickwork and the ochre render all turn the same corner.
export function skin(k: Kit, w: number, foot: number, top: number, renderAt: number) {
  const block = (low: number, high: number, material: string) => {
    k.box(w / 2, (high + low) / 2, -0.1, w, high - low, 0.2, material)
  }
  block(foot, 2.88, baseBrick)
  block(2.88, renderAt, buff)
  if (renderAt < top) {
    block(renderAt, top, attic)
    k.box(w / 2, renderAt, 0.032, w + 0.015, 0.079, 0.129, edge)
  }
  k.box(w / 2, top, -0.087, w + 0.026, 0.105, 0.32, edge)
}

export function pipe(k: Kit, x: number, base: number, h: number) {
  k.cyl(x, (base + h) / 2, 0.087, 0.059, 0.059, h - base, edge, 7)
  for (let y = 0.44; y < h; y += 2.68) k.box(x, y, 0.083, 0.143, 0.062, 0.159, edge)
}
