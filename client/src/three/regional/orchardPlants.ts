import { rigid, type Kit } from '../kit'
import { leafyShrub } from '../plants'

/** Leafy shrub on the ground, with flower heads on its upper half if it is in bloom. */
export function bush(
  k: Kit,
  x: number,
  z: number,
  height: number,
  width: number,
  tints: string[],
  dense = 1,
  bloom?: string
) {
  const seed = Math.abs(x * 7 + z * 3) % 6,
    size = 0.2 + 0.1 * height
  rigid(k, k.ground(x, z), () => {
    leafyShrub(
      k,
      [x, -0.02, z],
      width,
      height,
      { core: 'foliage:#' + ['4c6634', '556f3b', '46602f'][Math.floor(seed) % 3], tints },
      { seed, size, cards: Math.round((dense * 6 * width * height) / size ** 2) }
    )
    if (!bloom) return
    for (let i = 0; i < 9; i++) {
      const a = seed + i * 2.4,
        r = width * (0.16 + 0.05 * (i % 4))
      k.ball(
        x + r * Math.cos(a),
        height * (0.78 + 0.08 * (i % 3)),
        z + r * Math.sin(a),
        0.026,
        0.05,
        0.026,
        bloom
      )
    }
  })
}
