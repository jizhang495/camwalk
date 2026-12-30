import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'

// 28–30 Burleigh Street. The white surround and recessed doors are
// from the street views. Stock follows the shop's listed departments.
// https://forbiddenplanet.com/stores/cambridge-store/
const black = '#262529'
const white = '#ede9da'
const colours = ['#bc2b26', '#1f6686', '#d7a140', '#725375', '#508678', '#c56432', '#383949']

// A staircase of face-out graphic novels. Abstract cover motifs are
// original, with a strip across each spine and a contrasting title.
function editions(k: Kit) {
  for (let row = 0; row < 3; row++) {
    const z = -0.338 - 0.192 * row
    const top = 0.733 + 0.337 * row
    k.box(0, top / 2, z, 3.858, top, 0.19, black)
    k.box(0, top, z + 0.073, 3.862, 0.04, 0.054, white)
    for (let i = 0; i < 10; i++) {
      const x = (i - 4.5) * 0.374
      const index = i + 2 * row
      const h = 0.358 + 0.024 * (index % 4)
      k.box(x, top + h / 2, z, 0.315, h, 0.089, colours[index % 7])
      k.box(x - 0.136, top + h / 2, z + 0.046, 0.022, h, 0.008, white)
      k.box(x + 0.012, top + h - 0.059, z + 0.048, 0.231, 0.056, 0.008, index % 2 ? black : white)
      const art = colours[(index + 3) % 7]
      k.tri(
        [x - 0.121, top + 0.014, z + 0.054],
        [x + 0.151, top + 0.014, z + 0.054],
        [x + (index % 2 ? 0.127 : -0.095), top + 0.275, z + 0.054],
        art
      )
      k.box(x, top + 0.145, z + 0.062, 0.106, 0.11, 0.014, index % 3 ? white : '#dc9b31', 0, 0, 0.624)
    }
  }
}

// Boxed collectables in the other window. Use short open cartons so the
// display silhouettes are still visible on the walk down Burleigh Street.
function figures(k: Kit) {
  k.box(0, 0.377, -0.552, 3.941, 0.754, 0.626, black)
  for (const s of [-1, 1]) k.box(s * 1.956, 1.032, -0.687, 0.041, 0.556, 0.293, black)
  for (let row = 0; row < 2; row++) {
    const base = 0.754 + row * 0.588
    const z = -0.508 - row * 0.148
    if (row) k.box(0, base - 0.019, z, 3.971, 0.038, 0.389, black)
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 0.488
      const tint = colours[(i * 2 + row) % 7]
      const cap = colours[(i + 4 * row + 1) % 7]
      k.box(x, base + 0.275, z - 0.163, 0.411, 0.55, 0.036, tint)
      k.box(x, base + 0.492, z, 0.411, 0.116, 0.325, white)
      k.box(x, base + 0.493, z + 0.169, 0.31, 0.063, 0.014, tint)
      k.box(x, base + 0.032, z, 0.411, 0.064, 0.325, white)
      k.box(x, base + 0.139, z, 0.158, 0.15, 0.133, cap)
      k.box(x, base + 0.311, z, 0.265, 0.202, 0.214, i % 3 ? '#edd0aa' : '#7bada2')
      k.box(x, base + 0.396, z, 0.275, 0.063, 0.226, black)
      for (const s of [-1, 1]) k.box(x + s * 0.065, base + 0.287, z + 0.109, 0.04, 0.051, 0.014, black)
    }
  }
}

export function comicStore(k: Kit) {
  k.at(6.02, 0, -0.071, 0, () => lining(k, 11.02, 2.937, 6.92, '#d7d2c9', '#9c9388'))
  k.at(2.784, 0, 0, 0, () => editions(k))
  k.at(9.232, 0, 0, 0, () => figures(k))
  k.at(3.142, 0, -2.256, Math.PI, () => counter(k, 3.111, black, '#b28a59'))
  k.at(9.119, 0, -3.387, 0, () => shelves(k, 3.039, black, colours))
  for (const [x, title] of [
    [2.504, 'MANGA'],
    [6.037, 'COMICS'],
    [9.561, 'GAMES'],
  ] as const) {
    k.at(x, 0, -6.736, 0, () => shelves(k, 3.366, white, colours, 5))
    k.box(x, 2.306, -6.775, 3.366, 0.412, 0.14, black)
    k.box(x, 2.126, -6.698, 3.366, 0.051, 0.014, '#be2832')
    k.sign(x, 2.322, -6.694, 1.718, 0.271, title, 'transparent', white, 0, { border: false, weight: 800 })
  }
}
