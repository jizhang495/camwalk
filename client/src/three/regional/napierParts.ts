import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, wall, type Coat, type Light, type Look } from './defrevilleParts'
import { yaw, type Site } from './napierPlan'

// Brick, joinery and glass shared by Cobble Yard, Midsummer Mews, the offices on
// Wellington Street and Wellington Court. All are of the 1980s.
export const mottled = coat('gault:#a58a6c'),
  red = coat('brick:#9c5a42'),
  warm = coat('brick:#8f5341'),
  rust = coat('brick:#875140'),
  slates = coat('slate:#5f6266'),
  tiles = coat('pantile:#665044')
export const glassShade = 'glass:#46525c'
export const maroon = '#632c25',
  blue = 'enamel:#3c54a6',
  bluePanel = 'enamel:#4760ae'
export const yardLook: Look = { brick: mottled, red: warm, stone: warm.tint, frame: maroon },
  courtLook: Look = { brick: red, red: warm, stone: warm.tint, frame: '#3c54a6' }

/** Draw on the plan of a site: X along its front, -Z into the plot. */
export const sited = (k: Kit, site: Site, paint: () => void) =>
  k.at(site.left[0], 0, site.left[1], yaw(site), paint)

export type Grid = Pick<Light, 'x' | 'w' | 'low' | 'top'> & {
  cols: number
  rows: number
  /** Blinds behind the glass, as in the photograph of Wellington Court. */
  blinds?: boolean
}
/** Bars and glass in an opening, z from the wall face. */
export function grid(
  k: Kit,
  { x, w, low, top, cols, rows, blinds }: Grid,
  z: number,
  frame: string,
  bar = 0.05
) {
  panel(k, x - w / 2, x + w / 2, low, top, z, { tint: 'glass:#46525c', gain: 1, scale: 1 })
  const h = top - low
  if (blinds)
    for (let i = 0; i < cols; i++) {
      const n = Math.abs(i * 7 + Math.round(x * 13 + low * 5)) % 6
      if (n < 2) continue
      const drop = h * [0.35, 0.55, 0.92, 0.96][n - 2]
      k.box(x + ((i + 0.5) / cols - 0.5) * w, top - drop / 2, z + 0.006, w / cols - 0.05, drop, 0.006, n % 2 ? '#c9c5b6' : '#b9b5a8') // prettier-ignore
    }
  for (let i = 0; i <= cols; i++)
    k.box(x + (i / cols - 0.5) * (w - bar), low + h / 2, z + 0.03, bar, h, 0.06, frame)
  for (let j = 0; j <= rows; j++)
    k.box(x, low + bar / 2 + (j / rows) * (h - bar), z + 0.028, w - 0.01, bar, 0.052, frame)
}
/** Wall whose windows are grids of painted bars. */
export function gridWall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  tops: number | Vec2[],
  look: Look,
  grids: Grid[],
  more?: (w: number) => void,
  base = -0.2
) {
  wall(k, a, b, tops, look, {
    base,
    lights: grids.map(
      ({ x, w, low, top }): Light => ({ x, w, low, top, panes: 'open', head: 'none', deep: 0.1 })
    ),
    more: (w) => {
      for (const g of grids) {
        grid(k, g, -0.1, look.frame!)
        // A course of bricks on end over each window.
        k.box(g.x, g.top + 0.11, 0.004, g.w + 0.2, 0.22, 0.03, look.red.tint)
      }
      more?.(w)
    },
  })
}
/**
 * Tall painted bay on a wall: glass above and below a panelled band, a door in the lower half,
 * and a boarded gable over it. `half` is half its width.
 */
export function tallBay(
  k: Kit,
  x: number,
  half: number,
  sill: number,
  floor: number,
  head: number,
  peak: number
) {
  const out = 0.2,
    w = 2 * half
  k.box(x, (head + 0.1) / 2, out / 2 - 0.02, w, head - 0.1, out, bluePanel)
  k.box(x, 0.08, out / 2, w + 0.1, 0.3, out + 0.06, warm.tint)
  const z = out - 0.01
  const cols = Math.round(w / 0.62)
  grid(k, { x, w: w - 0.1, low: floor + 0.35, top: head - 0.15, cols, rows: 3, blinds: true }, z, blue, 0.07)
  const side = half - 0.6
  for (const s of [-1, 1])
    grid(
      k,
      {
        x: x + s * (0.55 + side / 2),
        w: side,
        low: sill,
        top: floor - 0.55,
        cols: Math.max(1, Math.round(side / 0.6)),
        rows: 4,
        blinds: true,
      },
      z,
      blue,
      0.07
    )
  k.box(x, sill + 1.03, z + 0.02, 1, 2.06, 0.06, blue)
  k.box(x, sill + 1.03, z + 0.055, 0.84, 1.9, 0.02, bluePanel)
  k.box(x, sill + 1.05, z + 0.072, 0.3, 0.05, 0.02, '#e6e3d8')
  k.box(x + 0.34, sill + 1.1, z + 0.08, 0.05, 0.14, 0.05, 'metal:#b9b4a6')
  for (let i = 1; i < cols; i++)
    k.box(x + (i / cols - 0.5) * w, floor - 0.1, z + 0.012, 0.025, 0.78, 0.02, blue)
  // Boards in the gable, under two bargeboards.
  k.tri([x - half, head - 0.1, z], [x + half, head - 0.1, z], [x, peak, z], bluePanel)
  const run = Math.hypot(half + 0.3, peak - head),
    turn = Math.atan2(peak - head, half + 0.3)
  for (const s of [-1, 1])
    k.box(
      x + (s * (half + 0.3)) / 2,
      (peak + head) / 2 + 0.06,
      z + 0.09,
      run + 0.1,
      0.24,
      0.2,
      blue,
      0,
      0,
      -s * turn
    )
}

/** Two small slopes from a gable on the eaves back to the main roof. */
export function backSlopes(
  k: Kit,
  x: number,
  half: number,
  eaves: number,
  peak: number,
  out: number,
  deep: number,
  cover: Coat
) {
  const run = Math.hypot(half, peak - eaves),
    uv: [number, number][] = [[0, 0], [0, run], [deep, run]] // prettier-ignore
  for (const s of [-1, 1]) {
    const p: [number, number, number] = [x + s * half, eaves, out],
      q: [number, number, number] = [x, peak, out],
      r: [number, number, number] = [x, peak, -deep]
    if (s > 0) k.tri(p, r, q, cover.tint, [uv[0], uv[2], uv[1]])
    else k.tri(p, q, r, cover.tint, uv)
  }
}
/** Glazed gable with a painted frame that stands up from the eaves, and its own little roof. */
export function glassGable(
  k: Kit,
  x: number,
  half: number,
  eaves: number,
  peak: number,
  deep: number,
  cover: Coat,
  frame = maroon
) {
  k.tri([x - half, eaves, 0.05], [x + half, eaves, 0.05], [x, peak, 0.05], 'glass:#4a5660')
  const run = Math.hypot(half, peak - eaves),
    turn = Math.atan2(peak - eaves, half)
  k.box(x, eaves + 0.04, 0.09, 2 * half + 0.16, 0.12, 0.12, frame)
  for (const s of [-1, 1]) {
    k.box(x + (s * half) / 2, (eaves + peak) / 2, 0.09, run + 0.12, 0.12, 0.14, frame, 0, 0, -s * turn)
    k.box(x + s * half * 0.34, eaves + (peak - eaves) * 0.33, 0.07, 0.07, (peak - eaves) * 0.66, 0.07, frame)
  }
  backSlopes(k, x, half + 0.06, eaves, peak + 0.06, 0.14, deep, cover)
}

const black = '#262321',
  ochre = '#b98a3c'
/** Glazed timber shopfront of Cobble Yard: folding leaves of small panes under a plain fascia. */
export function shop(k: Kit, x: number, w: number, leaves = Math.max(2, Math.round(w / 0.7)), fascia = true) {
  k.box(x, 1.22, 0.01, w, 2.42, 0.06, black)
  grid(k, { x, w: w - 0.1, low: 0.12, top: 2.36, cols: leaves, rows: 5 }, 0.045, black, 0.045)
  k.box(x, 0.3, 0.07, w - 0.12, 0.36, 0.05, black)
  if (fascia) k.box(x, 2.58, 0.05, w + 0.1, 0.28, 0.1, ochre)
}
