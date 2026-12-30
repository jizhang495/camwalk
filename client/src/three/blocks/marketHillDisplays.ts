import type { Kit } from '../kit'
import { sheet } from './botolphMasonry'

const ink = '#25262a'

// Follow the angled party wall behind the display and leave both jambs clear.
export function taperedRoom(
  k: Kit,
  half: number,
  height: number,
  depth: number,
  inset: number,
  wall: string,
  floor: string
) {
  const a = -half + Math.max(inset, 0)
  const b = half + Math.min(inset, 0)
  const d = -depth
  const h = height
  sheet(k, [-half, 0, 0], [half, 0, 0], [b, 0, d], [a, 0, d], floor)
  sheet(k, [half, h, 0], [-half, h, 0], [a, h, d], [b, h, d], '#f6eddb')
  sheet(k, [-half, 0, 0], [a, 0, d], [a, h, d], [-half, h, 0], wall)
  sheet(k, [b, 0, d], [half, 0, 0], [half, h, 0], [b, h, d], wall)
  sheet(k, [a, 0, d], [b, 0, d], [b, h, d], [a, h, d], wall)
  for (const x of [a + 0.924, b - 0.924]) {
    k.box(x, h - 0.026, d / 2, 0.094, 0.052, depth * 0.776, ink)
    for (let i = 1; i < 5; i++) k.cyl(x, h - 0.095, (i * d) / 5, 0.041, 0.078, 0.086, '!#ffe6ac', 8)
  }
}
