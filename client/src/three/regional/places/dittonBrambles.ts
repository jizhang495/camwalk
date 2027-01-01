import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { fringe } from '../grantchesterFringe'
import type { Place } from '../placePainters'

// South edge of w148820820, downstream of the grazers by the timber
// footbridge. The dry bank lies to the right along this line.
const bank: Vec2[] = [
  [2814.7, -1807.7],
  [2817.7, -1809.9],
  [2835.2, -1813.1],
  [2843.6, -1813.8],
  [2863, -1819.7],
  [2875.9, -1822.8],
]

// Opposite views by John Sutton. Estimate the spread and uneven skyline
// of the scrub. The earlier EA first returns only show a low patch near
// the middle of the darker, eastern group.
// https://www.geograph.org.uk/photo/8139468 (1 September 2025)
// https://www.geograph.org.uk/photo/8358936 (10 July 2026)
export default {
  *paint(k) {
    yield* fringe(k, bank.slice(0, 3), false)
    yield* fringe(k, bank.slice(2, 5), true)
    yield* fringe(k, bank.slice(4), false)
    const rand = rng(8358936)
    for (const [x, z, width, height] of [
      [2834.8, -1811.7, 2.7, 1.46],
      [2837.1, -1812, 3.1, 1.76],
      [2839.9, -1812.5, 3.8, 2.19],
      [2842.3, -1812.9, 2.85, 2.08],
      [2844.28, -1813.12, 2.71, 1.55],
      [2855.91, -1816.61, 3.15, 1.88],
      [2858.1, -1817.1, 3.36, 2.62],
      [2860.5, -1817.7, 3.31, 2.42],
      [2862.4, -1818.2, 3.65, 2.84],
      [2865.6, -1819.2, 3.4, 1.83],
    ]) {
      absolute(k, () => {
        const leaves = foliage(height > 2.3 ? '#51692f' : height > 1.8 ? '#65743b' : '#727b40')
        leafyShrub(k, [x, k.ground(x, z) - 0.08, z], width, height, leaves, {
          seed: rand(6.28),
          cards: Math.round(20 * width * height),
        })
      })
      yield
    }
  },
} satisfies Place
