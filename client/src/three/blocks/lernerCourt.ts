import type { Kit } from '../kit'
import { sheet } from '../regional/homeFinish'

// Lerner Court, 2009. The two wings share a pale grey brick base, bronze
// window frames and folded metal roof structures set back from the parapet.
// The shaded library approach on 12 January 2014 shows close, grey-buff
// pointing and a mottled face. Keep the firing variation under the cedar.
// https://www.geograph.org.uk/photo/3922423
export const brick = 'stock:#f8fcfd:#988f89:0.86'
export const frame = 'enamel:#3d3530'
export const alloy = 'metal:#947352'
export const seam = 'metal:#71573e'
export const glass = ['glass:#47535a', 'glass:#303d45', 'glass:#576166', 'glass:#3c4d54']

/** A casement in a brick reveal or flush with the timber above. */
export function casement(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  tint: string,
  z = 0.025,
  split = 0.7
) {
  k.box(x, y, z, w, h, 0.055, frame)
  // The flush windows above the cedar drip are clear in the winter view.
  // A single pane continues to the corner without the shared box blinds.
  if (z > 0.1)
    sheet(k, x - w / 2 + 0.06, x + w / 2 - 0.06, y - h / 2 + 0.06, y + h / 2 - 0.06, z + 0.045, tint)
  else k.box(x, y, z + 0.031, w - 0.12, h - 0.12, 0.028, tint)
  if (split) k.box(x + w * (split - 0.5), y, z + 0.054, 0.065, h - 0.09, 0.05, frame)
  k.box(x, y - h / 2, z + 0.047, w + 0.04, 0.045, 0.14, 'metal:#554b40')
}

/** Pair of glazed leaves, a top light and stainless pull handles. */
export function entrance(k: Kit, x: number, sill: number, w: number) {
  k.box(x, sill + 1.33, 0.023, w, 2.66, 0.065, frame)
  k.box(x, sill + 2.37, 0.06, w - 0.16, 0.39, 0.036, glass[1])
  for (const side of [-1, 1]) {
    k.box(x + side * w * 0.25, sill + 1.09, 0.06, w * 0.5 - 0.17, 1.87, 0.034, glass[0])
    const u = x + side * 0.122
    k.box(u, sill + 1.05, 0.152, 0.023, 0.34, 0.024, 'metal:#d7d6ca')
    for (const h of [0.89, 1.21]) k.box(u, sill + h, 0.112, 0.023, 0.022, 0.08, 'metal:#bab7ad')
  }
  k.box(x, sill - 0.08, 0.062, w + 0.06, 0.16, 0.26, 'stone:#beb6a6')
}

/** Raised roof above a flat apron. Local +Z faces the court. */
export function roofBox(k: Kit, w: number, d: number, rise: number, clerestory: boolean) {
  k.box(0, rise / 2 - 0.04, 0, w, rise + 0.08, d, alloy)
  k.box(0, rise + 0.025, 0, w + 0.12, 0.075, d + 0.12, seam)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const [length, depth] = i ? [d, w] : [w, d]
      k.at(
        i ? (side * depth) / 2 : 0,
        0,
        i ? 0 : (side * depth) / 2,
        (side < 0 ? Math.PI : 0) + (i * Math.PI) / 2,
        () => {
          const n = Math.round(length / 0.52)
          for (let j = 0; j < n; j++) {
            const x = length * ((j + 0.5) / n - 0.5)
            // The cap hides the ends. Two folds suffice for each standing seam.
            for (const s of [-1, 1]) {
              const lo = s < 0 ? 0 : rise,
                hi = rise - lo,
                u = x + s * 0.018
              k.tri([u, lo, 0], [x, lo, 0.033], [x, hi, 0.033], seam)
              k.tri([u, lo, 0], [x, hi, 0.033], [u, hi, 0], seam)
            }
          }
          if (!i && side === 1 && clerestory) {
            for (const x of [-2.75, 0, 2.75]) casement(k, x, 0.88, 2.34, 0.64, glass[2], 0.046, 0)
          }
        }
      )
    }
  }
}
