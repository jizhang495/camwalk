import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plate } from './magdaleneRiver'
import { leaf, white } from './quaysideParts'
import { strip } from './wallFrame'

// Black framing on white and cream panels, for the half-timbered corner at
// Quayside. Read from photographs of 27 October 2013 and 18 June 2016.
// https://www.geograph.org.uk/photo/3854464
// https://www.geograph.org.uk/photo/5224718
export const timber = 'matte:#2a2725'
const sides = [-1, 1]

/** A level beam from L to R with its middle at Y. */
export const rail = (k: Kit, l: number, r: number, y: number, h = 0.16, out = 0.03) =>
  k.box((l + r) / 2, y, 0, r - l, h, out * 2, timber)
/** An upright from the foot to the head. */
export const post = (k: Kit, x: number, low: number, high: number, w = 0.15, out = 0.026) =>
  k.box(x, (low + high) / 2, 0, w, high - low, out * 2, timber)

/** Large casements with twelve small panes a leaf, in a white frame. */
export function bigCasement(k: Kit, x: number, sill: number, w: number, h: number, lights: number, cols = 2) {
  const each = w / lights,
    y = sill + h / 2
  for (const s of sides) {
    k.box(x + s * (w / 2 + 0.03), y, 0.02, 0.07, h + 0.12, 0.12, white)
    k.box(x, y + s * (h / 2 + 0.03), 0.02, w, 0.07, 0.12, white)
  }
  k.box(x, sill - 0.07, 0.06, w + 0.2, 0.06, 0.18, white)
  // Fixed lights under a row of small top panes.
  const cut = h * 0.72
  for (let i = 0; i < lights; i++) {
    const c = x + (i - (lights - 1) / 2) * each
    leaf(k, c, sill + cut / 2, 0.02, each - 0.02, cut, cols, 2, white, 0.045)
    leaf(k, c, sill + (cut + h) / 2, 0.02, each - 0.02, h - cut, cols, 1, white, 0.045)
  }
}

/** Four curved braces round a diamond, in one square panel. */
export function quatrefoil(k: Kit, x: number, y: number, size: number) {
  const n = 3
  for (const s of sides)
    for (const t of sides)
      for (let i = 0; i < n; i++) {
        // A quarter circle about each corner of the panel, broken into chords.
        const p = (j: number): Vec2 => {
          const a = (j / n) * (Math.PI / 2)
          return [x + s * size * (0.5 - 0.42 * Math.cos(a)), y + t * size * (0.5 - 0.42 * Math.sin(a))]
        }
        const [a, b] = [p(i), p(i + 1)]
        strip(k, [a[0], a[1], 0.014], [b[0], b[1], 0.014], 0.11, 0.05, timber)
      }
  for (const s of sides)
    for (const t of sides)
      strip(k, [x + s * 0.17 * size, y, 0.012], [x, y + t * 0.17 * size, 0.012], 0.09, 0.05, timber)
}

/** Vertical studs in a gable, with the bargeboards over them. */
export function framedGable(
  k: Kit,
  l: number,
  r: number,
  foot: number,
  apex: number,
  step: number,
  panel: string,
  { over = 0.35, board = timber, skip = 0 } = {}
) {
  const mid = (l + r) / 2,
    half = (r - l) / 2,
    rise = (apex - foot) / half
  plate(
    k,
    [
      [l, foot],
      [r, foot],
      [mid, apex],
    ],
    [],
    panel
  )
  for (let x = l + step; x < r - step * 0.4; x += step) {
    const top = apex - Math.abs(x - mid) * rise - 0.1
    if (top - foot < 0.3 || Math.abs(x - mid) < skip) continue
    post(k, x, foot, top, 0.12)
  }
  for (const s of sides) {
    strip(k, [mid + s * half, foot, 0.05], [mid, apex, 0.05], 0.17, 0.08, timber)
    strip(
      k,
      [mid + s * (half + over * 0.55), foot - over * 0.55 * rise + 0.1, 0.32],
      [mid, apex + 0.1, 0.32],
      0.24,
      0.06,
      board
    )
  }
}
