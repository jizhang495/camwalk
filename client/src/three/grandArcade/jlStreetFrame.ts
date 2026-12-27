import type { Kit } from '../kit'
import type { JlStreetEntrance } from './jlStreetPlan'

// Both street fronts have a powered central pair, flanked by narrower
// manual leaves. Only the central pair opens automatically.
// https://www.geograph.org.uk/photo/4935572
// https://commons.wikimedia.org/wiki/File:25_St_Andrew%27s_Street,_Cambridge.jpg
const steel = 'metal:#b2aea0'
const dark = 'metal:#32343a'

export function jlStreetFrame(k: Kit, { half, head, doorZ: z, width }: JlStreetEntrance) {
  const side = width / 2 - half
  k.box(0, head + 0.068, z, width, 0.136, 0.196, steel)
  k.box(0, head + 0.148, z, width, 0.024, 0.128, dark)
  for (const sign of [-1, 1]) {
    const x = sign * (half + side / 2)
    k.box(x, head / 2, z, side, head, 0.012, 'plateGlass:#c5dbe1')
    k.box(x, 0.068, z, side, 0.136, 0.101, steel)
    for (const u of [half + 0.034, half + 0.944, width / 2 - 0.034])
      k.box(sign * u, head / 2, z, 0.068, head, 0.113, steel)
    const handle = sign * (half + 0.234)
    k.rod(handle, 0.768, z + 0.119, handle, 1.556, z + 0.119, 0.021, steel)
    for (const y of [0.82, 1.504]) k.rod(handle, y, z, handle, y, z + 0.119, 0.018, steel)
    k.box(sign * (half - 0.094), head + 0.061, z + 0.113, 0.116, 0.082, 0.065, '#23252b')

    // Continue the two rows of safety dots across the fixed panes.
    for (const y of [1.07, 1.49]) {
      const a = y - 0.01725,
        b = y + 0.01725,
        d = z + 0.008
      for (let u = half + 0.13; u < width / 2 - 0.07; u += 0.148) {
        const l = sign * u - 0.01725,
          r = sign * u + 0.01725
        k.tri([l, a, d], [r, a, d], [r, b, d], '#fffbee')
        k.tri([l, a, d], [r, b, d], [l, b, d], '#fffbee')
      }
    }
  }
}
