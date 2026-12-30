import type { Kit } from '../kit'
import { ellipse, panel, quad, strip } from './millPanels'

// No. 98–100. Striped tent cloth, a cushioned divan, metal lanterns and
// low wooden tables. The arrangement behind the carved bays is estimated.
// https://www.urbanary.co.uk/venues/cambridge/bedouin-mill-road
// https://www.geograph.org.uk/photo/7169373
const brass = 'metal:#b68243',
  walnut = '#835139',
  clay = '#b04f2f',
  cream = '#f3dbb1',
  wine = '#782c30',
  charcoal = '#342729'

// Red lettering on an ochre carved board with four small projecting
// lamps. The script and carving are simplified from the 2021 photograph.
export function bedouinSign(k: Kit, w: number, y: number) {
  const gold = '#c2a166'
  for (let i = 0; i < 9; i++) {
    const x = w / 2 + (i - 4) * 0.54
    ellipse(k, x, y + 0.28, 0.137, 0.216, 0.19, '#9d7948', 8)
    ellipse(k, x, y + 0.28, 0.142, 0.177, 0.153, gold, 8)
    ellipse(k, x, y + 0.28, 0.147, 0.122, 0.14, '#aa844e', 4)
  }
  k.sign(w * 0.5, y + 0.28, 0.158, 2.67, 0.435, 'Bedouin', 'transparent', '#a91e29', 0, {
    font: '"Brush Script MT", "URW Chancery L", cursive',
    weight: 700,
    height: 0.9,
    border: false,
    pixelsPerMetre: 300,
  })
  for (const u of [-1.5, -0.5, 0.5, 1.5]) {
    const x = w / 2 + u * 1.04
    k.rod(x, y + 0.53, 0.1, x, y + 0.42, 0.46, 0.015, charcoal, 6)
    k.cyl(x, y + 0.352, 0.46, 0.04, 0.088, 0.118, '#645852', 8)
    k.cyl(x, y + 0.289, 0.46, 0.07, 0.064, 0.012, '#ebd49d', 8)
  }
}

// Six pierced lights over two framed menus. Keep the centre of each
// pane clear. The lower inlay follows the double row of pale tile motifs.
export function bedouinWindow(k: Kit, w: number, hand: number, top: number) {
  const pitch = w / 3
  panel(k, 0, 0.254, 0.015, w, 0.476, '#396253')
  panel(k, 0, 0.253, 0.022, w - 0.28, 0.266, charcoal)
  for (let i = 0; i < 12; i++) {
    const x = ((i - 5.5) * (w - 0.34)) / 12
    for (const y of [0.195, 0.313]) {
      panel(k, x, y, 0.029, 0.091, 0.04, cream)
      panel(k, x, y, 0.03, 0.04, 0.091, cream)
    }
  }
  const spring = (u: number) => 2.08 - 0.11 * u * u
  k.box(0, top - 0.056, 0.003, w, 0.112, 0.065, walnut)
  for (let i = 0; i <= 3; i++) {
    const x = (i - 1.5) * pitch
    k.box(x, (top + 1.96) / 2, 0.009, 0.076, top - 1.96, 0.055, walnut)
    k.box(x, 1.958, 0.024, 0.101, 0.067, 0.059, walnut)
  }
  for (let i = -1; i <= 1; i++) {
    const x = i * pitch
    for (let j = -3; j < 3; j++) {
      const a = x + (j * pitch) / 6,
        b = a + pitch / 6
      strip(k, a, spring(j / 3), b, spring((j + 1) / 3), 0.012, 0.047, walnut)
    }
    // Two rows of short lozenges tucked into each timber arch.
    for (const u of [-1, 1])
      for (let j = -1; j <= 1; j++) {
        const a = x + (j * pitch) / 3,
          b = a + (u * pitch) / 6
        const half = (top - 0.11 - 2.12) / 4
        for (const row of [0, 1]) {
          const y = 2.12 + half * row * 2
          strip(k, a, y, b, y + half, 0.014, 0.042, walnut)
          strip(k, b, y + half, a, y + half * 2, 0.014, 0.042, walnut)
        }
      }
  }
  const x = -hand * pitch
  k.box(x, 1.96, -0.062, 0.012, 0.289, 0.012, brass, 0.31)
  for (const s of [-1, 1]) strip(k, x + s * 0.181, 1.535, x, 1.82, -0.105, 0.012, brass)
  k.box(x, 1.283, -0.106, 0.403, 0.525, 0.029, charcoal)
  panel(k, x, 1.283, -0.087, 0.248, 0.388, '#faf2dd')
  panel(k, x + 0.076, 1.211, -0.083, 0.05, 0.195, wine)
  for (let i = 0; i < 6; i++)
    panel(k, x - 0.023, 1.425 - i * 0.055, -0.082, i % 2 ? 0.123 : 0.101, i ? 0.007 : 0.014, i ? walnut : wine)
  // Notices and a small potted plant in the far right light.
  panel(k, 0, 1.456, -0.078, 0.154, 0.211, '#f3ecda')
  if (hand > 0) {
    k.cyl(pitch, 0.59, -0.23, 0.117, 0.08, 0.17, '#b17843', 8)
    for (const s of [-1, 0, 1])
      k.box(
        pitch + s * 0.052,
        0.749,
        -0.23,
        0.07,
        s ? 0.224 : 0.268,
        0.051,
        s ? '#63894a' : '#85a559',
        0,
        0,
        -s * 0.57
      )
  }
}

function tapestry(k: Kit, w: number) {
  panel(k, 0, 1.26, 0, w, 2.42, wine)
  for (const y of [0.39, 1.09, 1.93, 2.32]) {
    panel(k, 0, y, 0.009, w, 0.164, charcoal)
    panel(k, 0, y, 0.016, w, 0.035, '#d3964a')
  }
  const n = Math.round(w / 0.43)
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    ellipse(k, x, 1.51, 0.02, 0.185, 0.282, i % 2 ? cream : '#d58a51', 4)
    ellipse(k, x, 1.51, 0.025, 0.119, 0.17, charcoal, 4)
    ellipse(k, x, 1.51, 0.03, 0.055, 0.082, '#be644a', 4)
  }
}

function lantern(k: Kit, x: number, z: number, ceiling: number, drop: number) {
  const top = ceiling - drop
  k.cyl(x, top - 0.147 + drop / 2, z, 0.009, 0.009, 0.294 + drop, brass, 6)
  k.cyl(x, top - 0.343, z, 0.032, 0.131, 0.115, brass, 6)
  k.cyl(x, top - 0.498, z, 0.117, 0.117, 0.202, 'light:#ffbf65', 6)
  for (const s of [-1, 1])
    for (const t of [-1, 1]) k.box(x + s * 0.09, top - 0.5, z + t * 0.061, 0.015, 0.2, 0.017, walnut)
  k.cyl(x, top - 0.657, z, 0.131, 0.022, 0.123, brass, 6)
}

function dinner(k: Kit, x: number, z: number) {
  const centre = x < 0 ? -0.12 : 0
  k.box(x + centre, 0.7, z, 0.77 - centre, 0.07, 0.72, '#98613d')
  k.box(x + centre, 0.333, z, 0.144, 0.666, 0.144, walnut)
  k.box(x + centre, 0.032, z, 0.43, 0.064, 0.43, walnut)
  for (const s of [-1, 1]) {
    k.box(x + centre + s * 0.253, 0.742, z, 0.104, 0.014, 0.213, cream)
    if (x < 0 && s < 0) continue // divan along the left wall
    const seat = x + s * 0.617
    k.box(seat, 0.422, z, 0.389, 0.084, 0.411, walnut)
    k.box(seat + s * 0.175, 0.71, z, 0.045, 0.494, 0.405, wine)
    for (const leg of [-1, 1]) k.box(seat + leg * 0.153, 0.19, z, 0.041, 0.38, 0.354, walnut)
  }
  // A flared tagine dish with a conical earthenware lid.
  k.cyl(x + centre, 0.782, z, 0.171, 0.12, 0.094, clay, 10)
  k.cyl(x + centre, 0.833, z, 0.172, 0.172, 0.016, cream, 10)
  k.cyl(x + centre, 0.94, z, 0.044, 0.159, 0.2, clay, 10)
  k.cyl(x + centre, 1.05, z, 0.051, 0.041, 0.034, '#80381f', 8)
}

export function bedouin(k: Kit, w: number, height: number) {
  // The fabric sags from each bearer, masking the ceiling strip.
  const top = height - 0.12
  for (let i = 0; i < 8; i++) {
    const x = w * (i / 8 - 0.5),
      end = x + w / 8,
      y = top - (i % 2 ? 0.17 : 0),
      next = top - (i % 2 ? 0 : 0.17)
    quad(k, [x, y, -4], [end, next, -4], [end, next, -0.08], [x, y, -0.08], i % 2 ? charcoal : '#593331')
  }
  k.at(0, 0, -3.956, 0, () => tapestry(k, w))
  for (const s of [-1, 1]) {
    k.at(s * (w / 2 - 0.012), 0, -2.29, (-s * Math.PI) / 2, () => tapestry(k, 3.28))
    for (const [x, z, drop] of [
      [s * 1.68, -1.22, 0.18],
      [s * 1.47, -2.97, 0],
    ]) {
      dinner(k, x, z)
      lantern(k, x, z, top, drop)
    }
  }
  const left = -w / 2
  k.box(left + 0.316, 0.19, -2.32, 0.562, 0.38, 3.24, walnut)
  k.box(left + 0.316, 0.431, -2.32, 0.602, 0.102, 3.24, wine)
  for (let i = 0; i < 7; i++) {
    const z = -0.936 - i * 0.46
    k.box(left + 0.17, 0.702, z, 0.179, 0.465, 0.428, i % 2 ? '#ca7944' : '#9e3f32', 0, 0, 0.19)
  }
}
