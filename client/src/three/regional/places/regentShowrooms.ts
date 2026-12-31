import { panel } from '../../blocks/botolphMasonry'
import { dresser, lampChest } from '../../blocks/dalesAntiques'
import { lining, shelves } from '../../blocks/displayJoinery'
import type { Kit } from '../../kit'

const walnut = '#5b3725'
const brass = 'metal:#bf995c'

// Nos 78–80. The sale plan has an open front room about 6.7 m deep.
// Furniture positions are inferred from the former antiques trade.
export function antiques(k: Kit) {
  lining(k, 8.32, 3.07, 6.41, '#d7c4a1', '#81513e')
  k.at(-2.35, 0, -0.72, 0.08, () => lampChest(k))
  k.at(-2.34, 0, -5.96, 0, () => dresser(k, 2.1, walnut))
  k.at(2.17, 0, -5.96, 0, () => shelves(k, 2.1, walnut, [], 3))

  // Longcase clock, turned slightly towards the right bow.
  k.at(3.21, 0, -1.53, -0.52, () => {
    k.box(0, 1.13, 0, 0.474, 2.26, 0.32, walnut)
    for (const y of [0.19, 1.97]) k.box(0, y, 0, 0.623, y > 1 ? 0.62 : 0.38, 0.433, walnut)
    k.box(0, 1.01, 0.17, 0.323, 1.134, 0.026, '#372822')
    k.box(0, 1.225, 0.195, 0.018, 0.703, 0.019, brass)
    k.cyl(0, 0.815, 0.192, 0.116, 0.116, 0.04, brass, 12, Math.PI / 2)
    k.cyl(0, 1.97, 0.227, 0.258, 0.258, 0.04, brass, 16, Math.PI / 2)
    k.cyl(0, 1.97, 0.253, 0.219, 0.219, 0.014, '#f2e5cc', 16, Math.PI / 2)
    for (const s of [-1, 1]) k.rod(0, 1.97, 0.27, 0.127 * s, 2.045, 0.27, 0.013, walnut, 5)
    k.box(0, 2.314, 0, 0.74, 0.071, 0.507, walnut)
  })

  for (const [x, z] of [
    [1.87, -0.94],
    [-1.46, -3.6],
  ]) {
    k.cyl(x, 0.043, z, 0.25, 0.382, 0.086, walnut, 10)
    k.cyl(x, 0.401, z, 0.065, 0.106, 0.63, walnut, 8)
    k.cyl(x, 0.742, z, 0.61, 0.586, 0.054, walnut, 16)
    k.cyl(x, 0.83, z, 0.221, 0.078, 0.12, '#74857c', 12)
    k.cyl(x, 0.884, z, 0.227, 0.22, 0.018, brass, 12)
  }
}

// Griphon House. The 2026 letting photographs show colour samples on the
// left, shelving on the right and a teal consultation table between them.
export function colourShowroom(k: Kit) {
  const chalk = '#e7e3d9'
  const teal = '#375d5d'
  const cards = [
    '#edd3af',
    '#c89878',
    '#a97259',
    '#996459',
    '#944e38',
    '#714043',
    '#b9c4b4',
    '#879b86',
    '#577878',
    '#466271',
    '#404a53',
    '#362e3b',
  ]
  lining(k, 4.54, 3.1, 12.08, '#eee8db', '#ae8e69')
  for (let i = 0; i < 3; i++) {
    const z = -2.08 - i * 3.16
    k.at(-2.162, 0, z, Math.PI / 2, () => {
      k.box(0, 1.211, 0, 2.866, 1.93, 0.106, chalk)
      for (let row = 0; row < 5; row++)
        for (let j = 0; j < 8; j++) {
          const card = cards[(row + Math.floor(j / 4) * 6 + i) % cards.length]
          panel(k, (j - 3.5) * 0.342, 0.561 + 0.329 * row, 0.059, 0.303, 0.284, card)
        }
    })
    k.at(1.994, 0, z, -Math.PI / 2, () => shelves(k, 2.676, chalk, [], 4))
    for (const s of [-1, 1]) {
      k.cyl(1.42 * s, 2.989, z, 0.066, 0.092, 0.217, '#493e36', 8)
      k.cyl(1.42 * s, 2.879, z, 0.082, 0.082, 0.013, 'light:#ffefce', 8)
    }
  }
  for (const x of [-0.17, 0.75]) for (const z of [-3.43, -5.36]) k.box(x, 0.4, z, 0.085, 0.8, 0.085, teal)
  k.box(0.29, 0.829, -4.395, 1.11, 0.089, 2.18, teal)
  for (let i = 0; i < 5; i++)
    k.box(0.26, 0.884 + i * 0.021, -3.758, 0.385, 0.021, 0.325, cards[2 * i], 0, i * 0.089)
  k.box(1.41, 1.034, -11.98, 1.024, 2.068, 0.066, '#a39e8f')
}
