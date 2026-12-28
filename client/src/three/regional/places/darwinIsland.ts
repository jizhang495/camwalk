import { rigid } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'

// Julian Paren, 10 May 2019, https://www.geograph.org.uk/photo/6151534
// Looking SSE towards the hives on Darwin College's Second Island.
// Estimate the uneven leafy margins beside the first bend. The current
// trail finish and location of the old sign are uncertain.
const growth: [x: number, z: number, width: number, height: number][] = [
  // The east side is broad enough for tall scrub near the bend.
  [-224.9, 405.6, 1.6, 1.1],
  [-225.2, 407.5, 1.2, 0.7],
  [-224, 408.4, 2.2, 1.6],
  [-223, 410.3, 2.4, 2.6],
  [-223.7, 411.5, 1, 0.6],
  [-222.4, 412.3, 1.8, 0.9],
  [-222.6, 414.3, 1.8, 1.5],
  [-220.3, 414.3, 3.4, 3.6],
  [-221.7, 415.8, 1.1, 0.6],
  [-219.4, 417.5, 3.6, 2.8],
  [-219.8, 418.9, 2.1, 1.7],
  [-218.5, 420.7, 3.6, 3.2],
  [-216.8, 423.3, 3.1, 1.8],
  // Start lower and farther along the narrow western strip.
  [-227.1, 411.4, 0.9, 0.4],
  [-226.8, 412.8, 1.2, 0.9],
  [-226.1, 414.8, 1.9, 1.8],
  [-225.3, 415.8, 1.1, 0.7],
  [-225.5, 417.6, 2.9, 2.5],
  [-224.4, 418.3, 1.3, 0.6],
  [-224.8, 419.5, 3.3, 3.6],
  [-224.2, 421.4, 3.7, 2.8],
  [-222.5, 423.1, 1.6, 0.8],
  [-223.6, 424.6, 3.2, 2],
  [-222.1, 427.6, 2.7, 1.9],
]
const greens = ['#719a4e', '#52753d', '#7f9c45', '#4e7544', '#78924c']

export default {
  *paint(k) {
    for (const [i, [x, z, width, height]] of growth.entries()) {
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.04, z], width, height, foliage(greens[i % greens.length]), {
          seed: x + z,
          size: 0.22 + 0.2 * height,
          cards: Math.round(18 + 14 * width),
        })
      )
      if (i % 6 === 5) yield
    }
    // Trailing brambles lean over the path edges between the two bends
    // of w740998416. Keep the middle clear and avoid a clipped hedge.
    for (const side of [-1, 1]) {
      for (let i = 0; i < 35; i++) {
        const z = 410.55 + i * 0.42 + 0.15 * side
        const spread = Math.sin(1.2 * i + side)
        const x = -226.9 + ((z - 408) * 7.4) / 17.1 + side * (1.11 + 0.12 * spread)
        const leaves = foliage(greens[i % greens.length])
        rigid(k, k.ground(x, z), () => {
          for (let j = 0; j < 10; j++) {
            const a = i + j * 2.4
            const c = Math.cos(a)
            const s = Math.sin(a)
            leafCard(
              k,
              (u, v) => [
                x + 0.44 * c * v - 0.16 * s * u,
                -0.03 + (0.37 + 0.13 * spread + 0.18 * c) * v,
                z + 0.44 * s * v + 0.16 * c * u,
              ],
              leaves.tints[j % leaves.tints.length],
              [0.52, 1.1]
            )
          }
        })
      }
      yield
    }
  },
} satisfies Place
