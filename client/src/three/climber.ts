import type { Kit } from './kit'
import { foliage, leafCard } from './plants'

// Climbers trained along painted walls or masonry. A few leaf cards
// follow each length of stem instead of obscuring the windows with a hedge.
export function climber(k: Kit, path: [number, number][], bloom = false) {
  const leaf = foliage('#71903c'),
    flower = foliage('#c7acdf')
  let state = 735 + Math.round(Math.abs(path[0][0]) * 1000)
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i - 1],
      [a, b] = path[i]
    const d = y > 2 ? 0.334 : 0.156,
      e = b > 2 ? 0.334 : 0.156
    k.rod(x, y, d, a, b, e, i === 1 ? 0.047 : 0.034, '#68503c', 5)
    const count = Math.ceil(Math.hypot(a - x, b - y) * 17)
    for (let j = 0; j < count; j++) {
      const t = random(),
        u = x + (a - x) * t,
        v = y + (b - y) * t
      const z = v < 1.95 ? 0.236 + random() * 0.004 : 0.369 + random() * 0.135
      const hanging = bloom && v > 1.47 && j % 4 === 0
      const { tints, light = 1 } = hanging ? flower : leaf
      const angle = hanging ? -Math.PI / 2 + (random() - 0.5) * 0.32 : random() * Math.PI * 2
      const c = Math.cos(angle),
        s = Math.sin(angle),
        r = bloom ? 0.493 + random() * 0.536 : 0.427 + random() * 0.483
      leafCard(
        k,
        (across, up) => [
          u + r * (c * up - s * across * 0.233),
          v + r * (s * up + c * across * 0.233),
          z + up * 0.006,
        ],
        tints[j % 4],
        [0.73 * light, light]
      )
    }
  }
}
