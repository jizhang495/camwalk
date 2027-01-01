import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { aluminium, curtain } from './aruCampus'

const vermilion = 'metal:#8e302b'

// The red screens have visible open edges. Keeping the folded frame
// separate from the thin perforated sheet lets the glazing show through.
// https://commons.wikimedia.org/wiki/File:Lord_Ashcroft_Building_at_ARU_Cambridge.jpg
function fin(k: Kit, x: number, reverse: boolean) {
  const a = 1.117
  k.at(
    reverse ? x - 1.089 * Math.cos(a) : x,
    0,
    reverse ? 0.17 + 1.089 * Math.sin(a) : 0.17,
    reverse ? a : -a,
    () => {
      for (const y of [7.99, 10.81, 11.17, 14.27]) k.box(0.546, y, 0, 1.124, 0.048, 0.048, vermilion)
      for (const x of [0, 1.089]) k.box(x, 11.13, 0, 0.049, 6.33, 0.05, vermilion)
      for (const [lo, hi] of [
        [8, 10.81],
        [11.17, 14.27],
      ]) {
        sheet(k, 0, 1.089, lo, hi, 0, 'plateGlass:#bf422d')
        for (let i = 1; i < 10; i++) sheet(k, i * 0.109 - 0.013, i * 0.109 + 0.013, lo, hi, 0.004, '#aa3b31')
      }
    }
  )
}

export function lectureWing(k: Kit, w: number, bays: number, base = 7.52, reverse = false) {
  curtain(k, w, bays, 8.14, 10.35, base)
  curtain(k, w, bays, 11.29, 13.78, 10.35)
  panel(k, 0, w, 13.78, 15.27, 0, coat('gault:#e1d7bd'))
  k.box(w / 2, 15.285, -0.074, w + 0.03, 0.087, 0.219, aluminium)
  for (let i = 1; i < bays; i++) fin(k, (i * w) / bays, reverse)
}
