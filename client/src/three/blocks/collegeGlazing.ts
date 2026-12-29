import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'

export type Curtain = 'none' | 'open' | 'parted' | 'drawn'
type Glazing =
  | { style: 'sash'; seed: number; curtain?: Curtain; curtainTint?: string; rail?: number }
  | { style: 'leaded'; seed: number; cols: number; rows: number; skyRows?: number }

const sky = ['glass:#a9bfcf', 'glass:#c1cfd5', 'glass:#acc1cb', 'glass:#97b1c8']
const room = ['glass:#414857', 'glass:#48565d', 'glass:#344251', 'glass:#454d52', 'glass:#374650']
// A different repeat from the lower room tones avoids columns of identical sashes.
const upper = [
  'glass:#5d6e7b',
  'glass:#535f68',
  'glass:#657582',
  'glass:#495861',
  'glass:#586871',
  'glass:#8ba6bd',
  'glass:#748a99',
]

// A clear opening in wall coordinates. The caller supplies the surrounding
// joinery or tracery. Only the leading projects beyond the glass face z.
export function collegeGlazing(k: Kit, x: number, y: number, z: number, w: number, h: number, o: Glazing) {
  const seed = Math.abs(Math.round(o.seed))
  const left = x - w / 2,
    sill = y - h / 2
  // The room treatment replaces windowGlass's occasional roller blind.
  // Use its unblinded gradient and keep the same reflective glass finish.
  if (o.style === 'leaded') {
    const { cols, rows, skyRows = 1 } = o
    const dw = w / cols,
      dh = h / rows
    for (let j = 0; j < rows; j++) {
      const lower = j < rows - skyRows
      const tints = lower ? room : sky
      for (let i = 0; i < cols; i++) {
        const tint = tints[(seed + i * 3 + j * 2 + i * j) % tints.length]
        windowGlass(k, left + (i + 0.5) * dw, sill + (j + 0.5) * dh, z, dw, dh, 0, lower, tint)
      }
    }
    // The narrow lead cames catch light against the dark room, but read
    // as a dark grid against the sky. Separate horizontal and upright faces.
    for (let i = 1; i < cols; i++) panel(k, left + i * dw, y, z + 0.008, 0.014, h, '#817e77')
    for (let j = 1; j < rows; j++) panel(k, x, sill + j * dh, z + 0.012, w, 0.016, '#928d83')
    return
  }

  const curtain = o.curtain ?? (seed % 11 === 0 ? 'drawn' : seed % 4 === 0 ? 'parted' : 'open')
  if (curtain !== 'drawn') {
    const lower = h * (o.rail ?? 0.5)
    const top = upper[seed % upper.length]
    if (lower > 0) windowGlass(k, x, sill + lower / 2, z - 0.012, w, lower, 0, true, room[seed % room.length])
    if (lower < h) windowGlass(k, x, y + lower / 2, z - 0.012, w, h - lower, 0, false, top)
    if (curtain === 'none') return
  }

  // Fold the curtain colour into the glass tint, leaving the probe
  // reflection continuous without another transparent pane or a texture.
  const drawn = curtain === 'drawn'
  const warm = drawn ? 'glass:#e5e1ce' : 'glass:#a99e8e'
  const cool = drawn ? 'glass:#d3e5f6' : 'glass:#98a6ac'
  const tint = o.curtainTint ?? (seed % 2 ? cool : warm)
  const span = w * (drawn ? 0.5 : curtain === 'parted' ? 0.22 : 0.075)
  for (const edge of [left, left + w - span]) foldedPane(k, edge, y, z, span, h, tint)
}

/** One curtain in wall metres, from the left edge and vertical centre.
 * The default glass tint includes reflections. Behind an existing plateGlass
 * pane, pass a matte tint for the backing and keep it behind the bars. */
export function foldedPane(
  k: Kit,
  left: number,
  y: number,
  z: number,
  span: number,
  h: number,
  tint = 'glass:#e5e1ce'
) {
  if (span <= 0 || h <= 0) return
  if (k.scope === 'building') return panel(k, left + span / 2, y, z, span, h, tint)

  const sill = y - h / 2
  const count = Math.max(2, Math.round(span / 0.065))
  for (let i = 0; i < count; i++) {
    const a = left + (i * span) / count,
      b = left + ((i + 1) * span) / count
    const l = i % 2 ? 0.64 : 1,
      r = i % 2 ? 1 : 0.64
    k.tri([a, sill, z], [b, sill, z], [b, sill + h, z], tint, undefined, [l * 0.82, r * 0.82, r])
    k.tri([a, sill, z], [b, sill + h, z], [a, sill + h, z], tint, undefined, [l * 0.82, r, l])
  }
}
