import type { Kit } from '../kit'
import { sheet } from './botolphMasonry'

const dark = '#2f302f'

// On both sides of Bene’t Street the party walls converge behind the windows.
// The front and back widths are measured from the left edge of each facade.
export function taperedRoom(
  k: Kit,
  front: [number, number, number],
  rear: [number, number, number],
  y: number,
  h: number,
  wall: string,
  floor: string
) {
  const [a, b, z] = front,
    [l, r, d] = rear
  sheet(k, [a, y, z], [b, y, z], [r, y, d], [l, y, d], floor)
  sheet(k, [a, h, z], [l, h, d], [r, h, d], [b, h, z], wall)
  sheet(k, [a, y, z], [l, y, d], [l, h, d], [a, h, z], wall)
  sheet(k, [r, y, d], [b, y, z], [b, h, z], [r, h, d], wall)
  sheet(k, [l, y, d], [r, y, d], [r, h, d], [l, h, d], wall)
  for (const v of [0.29, 0.72]) {
    const x = l + (r - l) * v
    k.box(x, h - 0.027, (d + z) / 2, 0.113, 0.054, (z - d) * 0.771, dark)
    k.box(x, h - 0.061, (d + z) / 2, 0.095, 0.017, (z - d) * 0.757, '!#ffedc0')
  }
}
