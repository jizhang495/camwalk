import type { Kit } from '../kit'
import { profile } from './coventGardenJunction'
import { iron, ivory } from './millCoopShops'
import { oval, panel as face, quad } from './millPanels'
import type { Point } from './millParadeRoof'

const blue = '#73e1f7',
  teal = '#007790'

// A two-by-two setting of round letters. The closed letters share a
// cylindrical profile with a dark inset. Keep the open sides on the C.
// The small two-sided blade only needs a flat print.
// https://www.rightmove.co.uk/properties/773401063556017
export function letters(k: Kit, x: number, y: number, z: number, r: number, blade = false) {
  const colour = blade ? ivory : blue
  for (const sx of [-1, 1])
    for (const sy of [-1, 1]) {
      const cx = x + sx * r * 1.024,
        cy = y + sy * r * 1.016
      const gap = sx < 0 && sy > 0 ? 0.627 : 0
      if (!blade && !gap) {
        k.cyl(cx, cy, (z + 0.159) / 2, r, r, z - 0.159, colour, 16, Math.PI / 2)
        k.cyl(cx, cy, z, r * 0.5, r * 0.5, 0.01, '#253443', 16, Math.PI / 2)
      } else {
        const segments = blade ? 10 : 12
        // Share the inner and outer vertices between adjoining sectors
        // and the returns. Only the C on the wall needs depth.
        const rim = (i: number): Point[] => {
          const angle = gap + (i * (2 * Math.PI - 2 * gap)) / segments,
            u = Math.cos(angle) * r,
            v = Math.sin(angle) * r
          const ring: Point[] = [
            [cx + u / 2, cy + v / 2, z],
            [cx + u, cy + v, z],
          ]
          if (!blade) ring.push([cx + u / 2, cy + v / 2, 0.159], [cx + u, cy + v, 0.159])
          return ring
        }
        const first = rim(0)
        let prev = first
        for (let i = 1; i <= segments; i++) {
          const next = rim(i)
          quad(k, prev[0], prev[1], next[1], next[0], colour)
          if (!blade) for (const j of [0, 1]) quad(k, prev[j], next[j], next[j + 2], prev[j + 2], teal)
          prev = next
        }
        if (!blade) for (const end of [first, prev]) quad(k, end[1], end[0], end[2], end[3], teal)
      }
      if (sx > 0 && sy < 0) {
        if (blade) face(k, cx - 0.75 * r, cy - r * 0.935, z + 0.003, r * 0.5, r * 1.87, colour)
        else k.box(cx - 0.75 * r, cy - r * 0.935, (z + 0.165) * 0.5, r * 0.5, r * 1.87, z - 0.155, colour)
      }
    }
}
// Low ends of chillers, folded sandwich cartons and fruit trays. Leave
// the upper lights and the ends of the return clear of shelving.
export function chiller(k: Kit, x: number, w: number) {
  k.box(x, 0.882, 0.087, w - 0.018, 1.074, 0.085, '#444640')
  for (let j = 0; j < 3; j++) {
    const y = 0.595 + j * 0.379,
      n = Math.floor(w / (j ? 0.197 : 0.292))
    if (!j) face(k, x, y + 0.054, 0.146, w - 0.041, 0.135, '#5e5441')
    for (let i = 0; i < n; i++) {
      const u = x + w * ((i + 0.5) / n - 0.5),
        b = (w / n) * 0.856
      const shade = ['#b5633a', '#7c9146', '#a4af91', '#d9ba8d', '#ba9951'][(i + 2 * j + (x < 0 ? 2 : 0)) % 5]
      if (j === 0) {
        for (const s of [-1, 1]) oval(k, u + s * 0.053, y + 0.155, 0.141, 0.117, 0.112, shade, 5)
      } else {
        const high = y + 0.25 + (i % 2) * 0.028
        profile(k, u, y, 0.158, b / 2, high, 0.147, b * 0.358, shade)
        face(k, u, y + 0.16, 0.162, b * 0.757, 0.097, '#e9dbc0')
        if (j === 2)
          k.tri(
            [u - b * 0.29, y + 0.124, 0.169],
            [u + b * 0.26, y + 0.124, 0.169],
            [u + b * 0.26, y + 0.196, 0.169],
            '#705739'
          )
      }
      if (i % 3 === 0) face(k, u, y - 0.022, 0.206, 0.074, 0.037, ivory)
    }
    k.box(x, y - 0.029, 0.141, w, 0.057, 0.114, iron)
    face(k, x, y - 0.054, 0.202, w, 0.014, '#bfa885')
  }
}
