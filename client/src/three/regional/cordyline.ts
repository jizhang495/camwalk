import type { Kit } from '../kit'
import type { Point } from './homeFinish'

// Narrow, pointed leaves with a raised fold. Keep the crowns close to
// their pots along the walks behind Milton Road and at Woodlands.
export function fronds(k: Kit, x: number, y: number, z: number, scale: number) {
  for (let i = 0; i < 42; i++) {
    const angle = i * 2.4
    const [c, s] = [Math.cos(angle), Math.sin(angle)]
    const reach = (0.46 + ((i * 13) % 17) * 0.021) * scale
    const rise = (0.668 - (i % 5) * 0.315) * scale
    const half = 0.071 * scale
    const a: Point = [x, y, z]
    const b: Point = [
      x + reach * c * 0.55 - half * s,
      y + rise * 0.49 + 0.175 * scale,
      z + reach * s * 0.55 + half * c,
    ]
    const d: Point = [
      x + reach * c * 0.55 + half * s,
      y + rise * 0.49 + 0.175 * scale,
      z + reach * s * 0.55 - half * c,
    ]
    const tip: Point = [x + reach * c, y + rise, z + reach * s]
    const tint = i % 3 ? 'matte:#556d28' : 'matte:#87944a'
    k.tri(a, b, d, tint)
    k.tri(d, b, tip, tint)
  }
}
