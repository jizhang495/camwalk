import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import { railings } from '../causewayParts'
import type { Place } from '../placePainters'
import { hedge } from '../placeParts'
import { bed, door, east, west, wing } from './plans/grangeRailings'

// John Sutton, 31 May 2020, Geograph 6493065. Three squared standards
// just behind the rail, above a lower dark hedge in front of the sashes.
function standard(k: Kit, s: number, length: number, depth: number, top: number, tint: string) {
  const at = (u: number) => wing(s + u, depth * 0.5 + 0.053)
  const [x, z] = at(0)
  rigid(k, k.ground(x, z), () => k.cyl(x, 0.69, z, 0.037, 0.055, 1.46, '#544637', 7))
  hedge(k, [at(-length / 2), at(length / 2)], top, depth, tint, {
    repeat: 1.32,
    variation: 0.32,
    profile: [
      [-0.35, 0.49, 0.57],
      [-0.5, 0.53, 0.72],
      [-0.5, 0.96, 0.95],
      [-0.38, 1, 1],
      [0.38, 1, 1],
      [0.5, 0.96, 1],
      [0.5, 0.53, 0.8],
      [0.35, 0.49, 0.58],
    ],
    tips(a, b) {
      const [x, y, z] = a[5],
        [u, v, w] = b[5]
      for (let i = 0; i < 7; i++) {
        const t = (i + 0.5) / 7
        leafCard(
          k,
          (r, h) => [
            x + (u - x) * t - 0.071 * r,
            y + (v - y) * t - 0.102 + 0.14 * h,
            z + (w - z) * t + 0.049 * r - 0.016 * h,
          ],
          tint,
          [0.85, 1.12]
        )
      }
    },
  })
}

export default {
  paint(k) {
    terrain(k, () => {
      for (const line of [bed, east, west])
        railings(k, line, { curb: 'stone:#b2aba0', paint: 'enamel:#30312f', high: 1.16, step: 0.145 })
    })
    hedge(k, [wing(-2.18, 0.176), wing(1.46, 0.238), wing(5.97, 0.34)], 1.08, 0.273, '#36472c')
    standard(k, -1.16, 1.55, 0.354, 2.23, '#425733')
    standard(k, 1.76, 1.69, 0.453, 2.27, '#394d32')
    standard(k, 4.76, 1.58, 0.54, 2.32, '#405639')
    // The old arch of ivy had been cut back by 2020. Keep the narrow
    // uprights and a small scatter of low leaves below the tall sashes.
    for (const sign of [-1, 1]) {
      const [x, z] = door(sign * 1.649, 0.49)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0, z], 0.58, sign < 0 ? 2.32 : 2.55, foliage('#394c2d'), {
          seed: sign + 3,
          size: 0.22,
          cards: 94,
        })
      )
      const [u, v] = door(sign * 2.061, 0.706)
      rigid(k, k.ground(u, v), () =>
        leafyShrub(k, [u, 0, v], 0.41, 0.489, foliage('#6b7948'), { seed: sign + 2, size: 0.147, cards: 19 })
      )
    }
  },
} satisfies Place
