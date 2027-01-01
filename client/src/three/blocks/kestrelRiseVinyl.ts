import type { Kit } from '../kit'
import { panel, type Point } from './botolphMasonry'

// Printed bakery and fruit panels, set just behind the clear panes.
// Use a handful of overlapping colour fields instead of copied artwork.
function oval(k: Kit, x: number, y: number, z: number, rx: number, ry: number, angle: number, col: string) {
  const c = Math.cos(angle),
    s = Math.sin(angle)
  const ring = (i: number): Point => {
    const u = rx * Math.cos((Math.PI * i) / 6),
      v = ry * Math.sin((Math.PI * i) / 6)
    return [x + u * c - v * s, y + u * s + v * c, z]
  }
  const centre: Point = [x - rx * 0.11, y + ry * 0.27, z]
  for (let i = 0; i < 12; i++) {
    const a = ring(i),
      b = ring(i + 1)
    const shade = (p: Point) => 0.63 + (0.224 * (p[1] - y)) / Math.max(rx, ry)
    k.tri(centre, a, b, col, undefined, [1.33, shade(a), shade(b)])
  }
}

export function bakery(k: Kit) {
  panel(k, 3.614, 1.274, -0.165, 6.47, 2.551, '#9a5736')
  for (const [row, y] of [1.707, 0.776].entries()) {
    for (let i = 0; i < 3; i++) {
      const x = 1.494 + i * 1.961 + row * 0.155
      for (let j = -3; j <= 3; j++) {
        const t = j / 3,
          z = -0.109 + row * 0.047 - Math.abs(j) * 0.012
        const u = x + t * 0.923,
          v = y + 0.133 - t * t * 0.376 + t * (row === 0 ? 0.268 : -0.232)
        const r = 0.663 - t * t * 0.375
        oval(k, u, v, z, r * 0.776, r, 0.541 - t * 0.722, '#d48638')
        oval(
          k,
          u - 0.017,
          v + 0.046,
          z + 0.004,
          r * 0.65,
          r * 0.912,
          0.57 - t * 0.722,
          j % 2 ? '#ed9a44' : '#efb365'
        )
        oval(k, u - 0.093, v + r * 0.45, z + 0.008, r * 0.286, r * 0.091, 0.334 - t * 0.471, '#ffdfaa')
      }
    }
  }
}

export function berries(k: Kit) {
  panel(k, 1.92, 1.219, -0.108, 2.828, 1.936, '#351815')
  for (const [row, y] of [0.718, 1.639].entries()) {
    for (let i = 0; i < 3; i++) {
      const x = 0.995 + 0.914 * i
      const tilt = (i === 1 ? 0.63 : -0.377) * (row ? 1 : -1)
      const z = -0.093 + row * 0.033
      oval(k, x, y, z, 0.414, 0.432, tilt, i === row ? '#ed5636' : '#cf321f')
      for (const s of [-1, 0, 1])
        oval(
          k,
          x + s * 0.128 - tilt * 0.192,
          y + 0.29,
          z + 0.006 + s * 0.003,
          0.083,
          0.193,
          tilt - s * 1.08,
          '#7e9b44'
        )
      for (const [u, v] of [
        [-0.211, -0.104],
        [0.014, -0.153],
        [0.233, -0.078],
        [-0.109, 0.101],
        [0.109, 0.157],
      ])
        k.tri(
          [x + u - 0.014, y + v, z + 0.013],
          [x + u, y + v - 0.045, z + 0.013],
          [x + u + 0.015, y + v, z + 0.013],
          '#ebae66'
        )
    }
  }
}
