import type { Kit } from '../kit'

// Street-visible top flight only. The half landing and the return of the
// party wall close the sightline. On Market Street the wall runs obliquely
// to the shopfront, so both rails and the treads follow it down to the right.
export function cellarStair(k: Kit, w: number, h: number, drift: number, wall: string, rail: string) {
  const timber = 'weatheredOak:#674432'
  const depth = 2.46
  const shift = drift * depth
  const pitch = Math.atan(drift)
  const length = Math.hypot(depth, shift)
  const top = 0.092
  k.box(shift / 2, h + 0.038, -depth / 2, w + Math.abs(shift), 0.076, depth, '#302421')
  k.box(shift, h / 2 - 0.664, -depth, w + 0.074, h + 1.328, 0.088, wall)
  k.box(shift, -1.182, -depth + 0.321, w, 0.125, 0.642, timber)
  for (let i = 0; i < 7; i++) {
    const d = 0.268 * i
    const y = top - 0.174 * i
    k.box((d + 0.134) * drift, y - 0.087, -d - 0.134, w, 0.174, 0.268, timber)
    k.box(d * drift, y - 0.012, -d, w, 0.024, 0.055, rail)
  }
  for (const s of [-1, 1]) {
    const edge = s * (w / 2 + 0.01)
    k.box(edge + shift / 2, h / 2 - 0.664, -depth / 2, 0.084, h + 1.328, length, wall, 0, -pitch)
    const x = edge - s * 0.103
    k.rod(x, 1.084, 0, x + drift * 1.876, -0.134, -1.876, 0.031, rail, 8)
    for (const d of [0.08, 1.22]) {
      const u = x + d * drift
      const y = 1.084 - 0.649 * d
      k.rod(u, y, -d, u + s * 0.087, y, -d, 0.019, rail, 6)
    }
  }
  for (const d of [0.412, 1.829]) {
    k.cyl(d * drift, h - 0.037, -d, 0.124, 0.102, 0.074, rail, 10)
    k.cyl(d * drift, h - 0.079, -d, 0.086, 0.086, 0.011, 'light:#ffd797', 10)
  }
}
