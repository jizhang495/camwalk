import type { Kit } from '../kit'
import { shelves } from './displayJoinery'

const ivory = '#e7e1d3'
const metal = 'metal:#959c9c'
const dark = '#323636'
const stock = ['#ce713f', '#347573', '#d7b056', '#ae3737', '#789349', '#425c89', '#eadbb8']

// Shelf-end crates with produce arranged above the lip, close enough
// to see individual apples through the window on Brookfields.
export function crates(k: Kit, width: number, base: number) {
  k.box(0, base / 2, 0, width, base, 0.66, '#775133')
  for (const [i, colour] of ['#aa3931', '#82a046', '#e2983b'].entries()) {
    const w = width / 3 - 0.026
    const u = ((i - 1) * width) / 3
    k.box(u, base + 0.064, 0, w, 0.128, 0.635, '#4e603e')
    for (let j = 0; j < 8; j++) {
      const x = u + ((j % 4) - 1.5) * w * 0.238
      k.ball(x, base + 0.149 + (j % 3) * 0.013, j < 4 ? -0.117 : 0.11, 0.071, 0.077, 0.08, colour)
    }
    k.box(u, base + 0.076, 0.324, 0.165, 0.08, 0.015, '#f5d77a')
  }
}

// End-on view of grocery cartons, with a coloured aisle header.
export function grocery(k: Kit, width: number, colour: string) {
  shelves(k, width, ivory, stock, 5)
  k.box(0, 2.16, 0.025, width, 0.151, 0.312, colour)
  k.box(0, 2.09, 0.181, width - 0.1, 0.017, 0.017, 'light:#fff2db')
}

// A double chiller with a lit head, pulls and capped bottles.
export function chiller(k: Kit, colour: string) {
  k.box(0, 1.06, -0.16, 1.51, 2.12, 0.18, dark)
  k.box(0, 0.106, 0.11, 1.51, 0.212, 0.371, metal)
  k.box(0, 2.02, 0.115, 1.51, 0.204, 0.372, colour)
  k.box(0, 1.91, 0.23, 1.43, 0.026, 0.077, 'light:#e5f2f5')
  for (const x of [-0.74, 0, 0.74]) k.box(x, 1.059, 0.11, 0.034, 1.712, 0.357, metal)
  for (const x of [-0.068, 0.068]) k.box(x, 1.1, 0.328, 0.033, 0.42, 0.062, dark)
  for (let row = 0; row < 4; row++) {
    const y = 0.23 + row * 0.416
    k.box(0, y, 0.104, 1.45, 0.04, 0.331, ivory)
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 0.18
      const tint = stock[(Math.floor(i / 2) + row) % stock.length]
      k.cyl(x, y + 0.151, 0.155, 0.052, 0.076, 0.262, tint, 6)
      k.cyl(x, y + 0.306, 0.155, 0.028, 0.033, 0.048, ivory, 6)
      k.box(x, y + 0.156, 0.219, 0.096, 0.086, 0.013, ivory)
    }
  }
}
