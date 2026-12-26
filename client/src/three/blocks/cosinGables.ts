import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { band as moulding, sash as slidingSash } from '../regional/trumpingtonRowParts'
import type { Opening } from './botolphMasonry'

// Embed the back of a projecting band in the wall. The masonry here is
// drawn with two-sided sheets, including horizontal reveals below windows.
export function band(k: Kit, span: Vec2, heights: Vec2, out: number, finish: string, back = 0.03) {
  moulding(k, span, heights, out, finish, back)
}

export function sash(k: Kit, o: Opening, style: NonNullable<Parameters<typeof slidingSash>[2]> = {}) {
  slidingSash(k, o, { ...style, sill: '' })
  const finish = style.sill ?? 'stone:#d9cdb4'
  if (finish) k.box(o.x, o.sill - 0.032, 0.05 - o.depth / 2, o.w + 0.16, 0.09, o.depth + 0.12, finish)
}

// Raking copings of the hostel, dark timber on the old inn. Both sections
// use the line of the actual verge, including on a skewed back wing.
export function gable(k: Kit, w: number, [eaves, peak]: Vec2, finish: string, trim: string, thick = 0.16) {
  const h = peak - eaves
  k.tri([0, eaves, 0], [w, eaves, 0], [w / 2, peak, 0], finish)
  for (const side of [-1, 1]) {
    k.box(
      w / 2 + (side * w) / 4,
      (eaves + peak) / 2,
      0.038,
      Math.hypot(w / 2, h) + thick,
      thick,
      thick * 1.54,
      trim,
      0,
      0,
      -side * Math.atan2(h, w / 2)
    )
  }
}

export const hostelBrick = 'brick:#af8c78',
  hostelStone = 'portland:#ece8db'
