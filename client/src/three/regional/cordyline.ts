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

// Established garden cordylines retain a skirt of older, drooping blades
// below the upright new leaves. Vary length through the spiral so the tips
// break up the silhouette, even when seen against a pale sky.
export function matureCrown(k: Kit, y: number, scale: number) {
  const green = ['#6d802d', '#75883e', '#4e631e', '#8c9343']
  for (let i = 0; i < 156; i++) {
    const angle = i * 2.4
    const age = i / 155
    const pitch = 1.38 - age * 2.24
    const length = scale * (0.54 + ((i * 13) % 17) * 0.014)
    const x = Math.cos(angle),
      z = Math.sin(angle)
    const half = scale * (0.018 + 0.018 * age)
    const radius = Math.cos(pitch) * length
    const rise = Math.sin(pitch) * length
    const start: Point = [0, y + (0.5 - age) * 0.24 * scale, 0]
    const mx = x * radius * 0.64,
      mz = z * radius * 0.64
    const my = start[1] + rise * 0.42 + scale * age * 0.19
    const left: Point = [mx - z * half, my, mz + x * half]
    const right: Point = [mx + z * half, my, mz - x * half]
    const tip: Point = [x * radius, start[1] + rise - age * length * 0.24, z * radius]
    const tint = 'matte:' + (i > 136 && i % 3 === 0 ? '#82652b' : green[i % 4])
    k.tri(start, left, right, tint)
    k.tri(right, left, tip, tint)
  }
}
