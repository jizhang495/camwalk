import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { P3 } from './placeParts'
import { frameAt } from './solidSpans'

export const flange = 'metal:#bdc4c7',
  web = 'metal:#7e8488',
  wire = 'metal:#424040'

export type RailMast = { foot: Vec2; yaw: number; height: number }

// Cambridge southern approach, Geograph 7171006 and 6283908. One flanged
// steel mast with a cantilever above the nearest track. The contact wire
// follows the rail at each support. Estimate the side stays and insulators.
export function railOverhead(k: Kit, masts: RailMast[], contact?: P3) {
  let previous: { foot: P3; height: number } | undefined
  for (const {
    foot: [x, z],
    yaw,
    height,
  } of masts) {
    const local = frameAt([x, z], yaw)
    const base = k.ground(x, z)
    const mid = height / 2 - 0.09
    k.at(x, base, z, yaw, () => {
      k.box(0, mid, 0, 0.19, height + 0.06, 0.22, web)
      for (const side of [-1, 1]) k.box(0.1 * side, mid, 0, 0.025, height + 0.06, 0.26, flange)
      k.box(0, height - 0.05, 0, 0.26, 0.09, 0.32, web)
      k.rod(0, 5.5, 0, 0, 5.34, -2.9, 0.035, flange, 5)
      k.rod(0, height - 0.98, 0, 0, 5.34, -2.9, 0.026, flange, 5)
      k.cyl(0, 5.23, -2.9, 0.071, 0.071, 0.22, wire, 6)
    })
    if (previous) {
      const {
        foot: [a, h, b],
        height: top,
      } = previous
      const length = Math.hypot(x - a, z - b)
      k.at(a, h, b, Math.atan2(b - z, x - a), () => {
        k.rod(0, top - 0.48, 0, length, base - h + height - 0.48, 0, 0.013, wire, 4)
        for (const d of [-1, 1]) {
          const u = d === 1 ? 0 : length,
            y = d === 1 ? 0 : base - h
          k.rod(u, y + 6.3, 0, u + 2.1 * d, y + 4.17, 0, 0.018, wire, 4)
          k.rod(u + 0.46 * d, y + 5.83, 0, u + 0.97 * d, y + 5.32, 0, 0.063, wire, 6)
        }
        k.rod(2.1, 4.17, 0, length - 2.1, base - h + 4.17, 0, 0.016, wire, 4)
      })
    }
    previous = { foot: [x, base, z], height }
    const [p, q] = local(0, -2.9)
    const end: P3 = [p, base + 5.12, q]
    if (contact) k.rod(...contact, ...end, 0.015, wire, 4)
    contact = end
  }
}
