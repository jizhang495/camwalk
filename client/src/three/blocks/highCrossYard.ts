import type { Kit } from '../kit'
import { panel } from '../regional/westCambridgeLabs'

// March 2021 BAS Memorial Orchard agreement, cover photograph.
// https://basclub.org/wp-content/uploads/2021/09/MOU_Orchard_BAS_-_BAS_club_March_21-signed.pdf#page=1
export const zinc = 'metal:#bcc5cd'
export const rim = 'metal:#50565a'
export const outer = 'stock:#ddcdb2'

// Pale folded edges sit over a much darker drip. Shorten the returns
// next to the acute point of the yard range.
export function verge(k: Kit, w: number, h: number, depth = 0.14) {
  k.box(0, h - 0.104, 0.034, w + 0.024, 0.125, depth + 0.04, rim)
  k.box(0, h - 0.019, 0.023, w + 0.063, 0.063, depth + 0.106, zinc)
}

export function closedBay(k: Kit, x: number, floor: number, w: number, h: number, paint: string) {
  const height = h - floor - 0.245
  k.at(x, floor, 0, 0, () => {
    k.box(0, height / 2, 0.017, w, height + 0.053, 0.057, '#312b2d')
    for (const s of [-1, 1]) {
      const u = (s * w) / 4
      k.box(u, height / 2, 0.046, w / 2 - 0.066, height - 0.083, 0.054, paint)
      for (let n = 1; n <= 4; n++)
        panel(k, u + w * (n / 10 - 0.25), height / 2, 0.085, 0.016, height - 0.13, '#392e2e')
      k.box(s * (w / 2 - 0.037), height / 2, 0.074, 0.069, height + 0.092, 0.117, 'metal:#979b98')
      for (const v of [0.27, height - 0.23]) panel(k, s * (w / 2 - 0.158), v, 0.108, 0.192, 0.052, rim)
    }
    k.box(0, 0.021, 0.075, w, 0.079, 0.211, 'stone:#969693')
    k.box(0, 1.035, 0.112, 0.205, 0.076, 0.089, 'metal:#b3b3a9')
  })
}
