import type { Kit } from '../kit'
import { counter, lining } from '../blocks/displayJoinery'
import { panel } from '../wallPanel'
import { menuPanel, planter, stylingChair } from './millTenisonDisplays'
import { letters } from './romseyShopParts'
import { cup } from './shopProps'

const steel = 'metal:#b5b8b5',
  ink = '#25262a',
  cream = '#f3eedb',
  orange = '#dc6b24',
  oak = '#b78956'

// 117 Mill Road. Keep the demo phones behind the grille with a clear
// sightline through the recessed door to the orange repair desk.
export function phoneHub(k: Kit, h: number) {
  k.at(2.072, 0, 0, 0, () => lining(k, 3.78, h, 5.42, '#e1dcd1', '#88837e'))
  const cases = ['#974457', '#2a3f58', '#9d957f', '#558580', '#513e55', '#e29455', '#334541']
  for (const s of [-1, 1]) {
    k.at(2.072 + s * 1.794, 0, -2.45, (-s * Math.PI) / 2, () => {
      k.box(0, 1.269, 0, 3, 1.934, 0.047, '#c8c9c5')
      for (let j = 0; j < 4; j++) {
        const y = 0.92 + j * 0.35
        k.box(0, y + 0.13, 0.034, 2.94, 0.022, 0.021, steel)
        for (let i = 0; i < 10; i++) {
          const u = (i - 4.5) * 0.28
          k.box(u, y, 0.086, 0.146, 0.256, 0.086, cases[(i + 2 * j) % cases.length])
          panel(k, u - 0.035, y + 0.078, 0.131, 0.043, 0.058, ink)
          panel(k, u, y - 0.076, 0.132, 0.094, 0.034, cream)
        }
      }
    })
  }
  k.at(1.73, 0, -4.345, 0, () => counter(k, 2.89, orange, ink))
  k.box(1.98, 1.77, -5.296, 3.23, 0.62, 0.096, ink)
  letters(k, 'PHONE REPAIRS', [1.98, 1.77, -5.24], [2.9, 0.48], [ink, cream])
  k.box(1.98, 1.46, -5.236, 3.2, 0.026, 0.024, 'light:#ffb668')
  for (let j = 0; j < 2; j++) {
    const z = -0.357 - j * 0.332
    const y = 0.775 + j * 0.244
    k.box(2.32, y / 2, z, 1.73, y, 0.328, j ? ink : '#f0ede7')
    k.box(2.32, y - 0.037, z + 0.166, 1.73, 0.043, 0.012, 'light:#ffd399')
    for (let i = 0; i < 5; i++) {
      const x = 1.65 + i * 0.333
      k.box(x, y + 0.021, z, 0.157, 0.042, 0.16, steel)
      k.box(x, y + 0.134, z, 0.116, 0.209, 0.028, ink, -0.29)
      k.box(x, y + 0.134, z + 0.016, 0.1, 0.178, 0.005, cases[(i + j * 2) % cases.length], -0.29)
      k.box(x, y + 0.031, z + 0.092, 0.082, 0.066, 0.012, cream, -0.38)
    }
  }
}

function sushiTray(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.017, z, 0.44, 0.034, 0.23, ink)
  k.box(x, y + 0.022, z + 0.117, 0.44, 0.012, 0.008, '#a33727')
  for (const i of [-1, 0, 1]) {
    const u = x + i * 0.128
    k.box(u, y + 0.063, z + 0.055, 0.093, 0.058, 0.057, cream)
    k.box(u, y + 0.101, z + 0.055, 0.115, 0.019, 0.068, i < 0 ? '#ad3b37' : '#ea8651')
    k.cyl(u, y + 0.071, z - 0.044, 0.046, 0.046, 0.074, '#23352c', 8)
    k.cyl(u, y + 0.11, z - 0.044, 0.039, 0.039, 0.006, cream, 8)
    k.cyl(u, y + 0.115, z - 0.044, 0.017, 0.017, 0.006, '#72944a', 6)
  }
}

export function ohayo(k: Kit, w: number, h: number) {
  lining(k, w - 0.26, h, 5.6, '#be9d76', '#7c593d')
  // A small counter runs along the window. Leave room to queue at left.
  k.box(0.72, 0.98, -0.36, 1.97, 0.078, 0.48, oak)
  for (const s of [-1, 1]) {
    const x = 0.72 + s * 0.44
    k.cyl(x, 0.351, -0.932, 0.044, 0.044, 0.702, ink, 8)
    k.cyl(x, 0.036, -0.932, 0.161, 0.205, 0.072, ink, 8)
    k.cyl(x, 0.738, -0.932, 0.197, 0.197, 0.072, '#aa402c', 10)
    sushiTray(k, x, 1.019, -0.38)
    const u = 0.72 + 0.528 * s
    k.box(u, (h + 2.049) / 2, -0.7, 0.02, h - 2.049, 0.02, ink)
    k.ball(u, 1.846, -0.7, 0.156, 0.213, 0.156, 'light:#fd9150')
    for (const y of [1.654, 2.036]) k.cyl(u, y, -0.7, 0.079, 0.079, 0.039, ink, 8)
  }
  k.at(-0.196, 0, -3.122, 0, () => counter(k, 3.4, '#805039', oak))
  k.box(-0.687, 1.128, -3.073, 1.875, 0.376, 0.406, 'plateGlass:#bed2d4')
  k.box(-0.687, 1.33, -3.073, 1.905, 0.028, 0.436, steel)
  for (let i = 0; i < 3; i++) sushiTray(k, i * 0.548 - 1.25, 0.94, -3.055)
  for (const u of [-1.219, 0, 1.219]) menuPanel(k, u, 2.006, -5.47, 1.102, orange)
  k.box(0, 0.495, -5.181, w - 0.53, 0.99, 0.603, steel)
  for (const x of [-1.43, -0.93, 0.66, 1.19]) {
    k.cyl(x, 1.127, -5.16, 0.195, 0.156, 0.274, cream, 9)
    k.cyl(x, 1.288, -5.16, 0.141, 0.19, 0.048, ink, 9)
  }
}

// Seen from both the chairs and the windows, the brass-capped shampoos
// need a full profile but sit flat on their shelves.
function shampooStand(k: Kit) {
  const bottles = ['#708a88', '#b4763c', cream, '#93484a']
  k.box(0, 0.57, 0, 0.82, 1.09, 0.24, '#bfaf9a')
  for (const [row, y] of [1.15, 1.51].entries()) {
    k.box(0, y - 0.018, 0, 0.88, 0.036, 0.28, cream)
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.155
      const h = 0.187 + (i % 2) * 0.04
      const tint = bottles[row + Math.floor(i / 2)]
      cup(k, x, y + h / 2, 0, 0.053, 0.06, h, tint, 7)
      cup(k, x, y + h + 0.017, 0, 0.031, 0.04, 0.034, 'metal:#bc924f', 6)
      panel(k, x, y + h * 0.53, 0.059, 0.061, 0.046, tint === cream ? '#bfaf9a' : cream)
    }
  }
}

// 157. The three narrow Mill Road lights and the four Cavendish Road
// casements all look into one room. Keep the recessed porch outside it.
export function mbHair(k: Kit, w: number, h: number, cut: number) {
  const l = -w / 2 + 0.106,
    r = w / 2 - 0.108,
    rear = 9.79
  for (const [y, finish] of [
    [-0.02, '#957c65'],
    [h + 0.02, '#ece7dc'],
  ] as const) {
    k.box(0, y, -(rear + cut) / 2, r - l, 0.04, rear - cut, finish)
    k.box(-cut / 2, y, -cut / 2, r - l - cut, 0.04, cut, finish)
  }
  k.box(l, h / 2, -rear / 2, 0.05, h, rear, '#e8ddd2')
  k.box(0, h / 2, -rear, r - l, h, 0.06, '#665349')
  k.box(r, 0.284, -(cut + rear) / 2, 0.05, 0.568, rear - cut, '#967960')
  k.at(-1.15, 0, -1.038, 0, () => counter(k, 1.66, '#4e4641', '#eee8df'))
  planter(k, -1.666, 0.94, -1.043, 0.12, 1, 0.29)
  for (const [i, z] of [-2.48, -4.61, -6.77, -8.64].entries()) {
    k.at(l + 0.037, 0, z, Math.PI / 2, () => stylingChair(k, false, 0.15 - (i % 3) * 0.2))
    k.box(-0.089, h - 0.034, z, 2.65, 0.068, 0.126, '#afaa9e')
    k.box(-0.089, h - 0.074, z, 2.56, 0.012, 0.091, 'light:#fff0db')
    if (i < 3) k.at(r - 0.202, 0, z - 1.084, -Math.PI / 2, () => shampooStand(k))
  }
  letters(k, 'MB HAIR STUDIO', [0.59, 1.668, -rear + 0.036], [2.61, 0.394], ['#665349', cream])
  k.at(1.36, 0, -9.33, 0, () => shampooStand(k))
  k.box(1.6, 0.246, -2.574, 0.514, 0.492, 1.42, '#584439')
  k.box(1.864, 0.692, -2.574, 0.128, 0.463, 1.42, '#72533f')
  planter(k, 1.589, 0, -3.966, 0.174, 3, 0.654)
}
