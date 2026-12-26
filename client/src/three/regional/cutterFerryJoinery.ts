import type { Kit } from '../kit'

// Joinery of the river elevations only, in wall coordinates. The street
// study draws the openings in the clubhouse above each set of boat doors.
export const chalk = '#f0ede3'
export const pane = 'glass:#3b4955'

export function boatDoors(k: Kit, x: number, w: number, h: number, paint: string, lights = false) {
  // A pair of leaves, three framing stiles to each. Dark reveals sit
  // just proud of the brickwork and the narrower rails catch the sun.
  k.box(x, h / 2, 0.027, w + 0.16, h + 0.09, 0.075, '#453c35')
  const leaf = w / 2 - 0.023
  for (const hand of [-1, 1]) {
    const c = x + (hand * w) / 4
    k.box(c, h / 2, 0.077, leaf, h, 0.053, paint)
    if (lights) k.box(c, h * 0.68, 0.12, leaf - 0.14, h * 0.42, 0.046, pane)
    for (const at of [-1, 0, 1]) k.box(c + (at * (leaf - 0.091)) / 2, h / 2, 0.154, 0.082, h, 0.082, paint)
    for (const at of lights ? [0.04, 0.46, 0.9] : [0.05, 0.5, 0.95])
      k.box(c, h * at, 0.146, leaf - 0.019, 0.115, 0.08, paint)
    k.box(x + hand * 0.135, 1.04, 0.189, 0.038, 0.22, 0.056, 'enamel:#302f2b')
  }
}

// A timber deck, with continuous top and toe rails. Repeated cross braces
// on the older buildings, or metal pipe handrails on the later one.
export function riverDeck(
  k: Kit,
  left: number,
  right: number,
  y: number,
  out: number,
  bays: number,
  paint: string,
  metal = false
) {
  const mid = (left + right) / 2,
    span = right - left
  k.box(mid, y - 0.115, out / 2, span, 0.21, out + 0.06, paint)
  for (const h of metal ? [0.09, 0.51, 0.99] : [0.1, 0.98]) {
    k.box(mid, y + h, out, span + 0.08, 0.075, 0.085, paint)
    for (const end of [left, right]) k.box(end, y + h, out / 2, 0.07, 0.075, out, paint)
  }
  for (let i = 0; i <= bays; i++) {
    const x = left + (span * i) / bays
    k.box(x, y + 0.5, out, 0.087, 1.13, 0.087, paint)
    if (!metal && i < bays) {
      const next = left + (span * (i + 1)) / bays
      const angle = Math.atan2(0.86, next - x)
      for (const sign of [-1, 1])
        k.box(
          (x + next) / 2,
          y + 0.54,
          out + sign * 0.021,
          Math.hypot(next - x, 0.86),
          0.058,
          0.043,
          paint,
          0,
          0,
          sign * angle
        )
    }
  }
}
