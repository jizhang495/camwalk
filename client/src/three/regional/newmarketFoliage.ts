import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'

// Bands of ivy and lighter trailing tips in the two planted screens.
// The support tray is against the wall at z=0. Leave holes for windows.
export function plantedWall(k: Kit, x: number, y: number, w: number, h: number, seed: number) {
  const look = ['#425937', '#6c803b', '#58743b', '#37613f', '#6b533e'].map(foliage)
  const rand = rng(seed)
  k.box(x + w / 2, y + h / 2, 0.082, w, h, 0.172, look[0].core)
  const cols = Math.ceil(w / 0.151),
    rows = Math.ceil(h / 0.16)
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const a = x + ((i + rand()) * w) / cols,
        b = y + ((j + rand()) * h) / rows
      const n = Math.floor(2.35 + 1.47 * Math.sin(3 * a + 1.73 * b) + rand(1.08))
      const { tints, light = 1 } = look[n]
      const slant = rand(0.268) - 0.134,
        drop = 0.19 + rand(0.176)
      const d = 0.241 + rand(0.094)
      leafCard(
        k,
        (p, t) => [a - p * 0.143 + t * slant, b + drop * (0.443 - t), d + 0.05 * t + 0.033 * p],
        tints[(i + j) % 4],
        [0.74 * light, 1.21 * light]
      )
    }
}
