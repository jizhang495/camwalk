import type { Kit } from '../kit'
import { counter, lining } from '../blocks/displayJoinery'
import { clothesRail, foldedTable } from '../blocks/marketStreetDisplays'
import { mannequin } from '../blocks/shopDisplays'
import { disc, shelves } from './shopProps'

const rail = ['#364958', '#945053', '#34343e', '#c76957', '#334359', '#d5c5b5', '#698579']
const oak = 'weatheredOak:#a7774a'
const white = '#f3f3e9'
const type = { border: false, height: 0.87, weight: 700, pixelsPerMetre: 370 }

// The thin timber slats hold columns of bright sample shirts in the operator's
// 2025 shop photo. Leave the changing prints abstract.
function swatches(k: Kit, x: number, z: number, rows: number, offset: number) {
  for (const s of [-1, 1]) k.box(x + s * 0.122, 1.41, z, 0.015, 1.271, 0.025, oak)
  for (let i = 0; i < rows; i++) {
    const y = 0.922 + i * 0.248,
      tint = rail[(i + 2 * offset) % rail.length]
    k.box(x, y, z + 0.014, 0.226, 0.23, 0.034, tint)
    const ink = (i + offset) % 3 ? '#ebe2c4' : '#d9a54a'
    k.box(x, y + 0.032, z + 0.033, 0.152, 0.03, 0.009, ink)
    k.box(x, y - 0.023, z + 0.033, 0.093, 0.012, 0.009, ink)
  }
}

// 37 Bridge Street. Display busts, sample rail at left, folded stock
// opposite and the pale counter at the back.
// https://talkingts.co.uk/bridge-street-shop/
export function talkingTs(k: Kit, f: number, mint: string) {
  k.sign(1.81, 3.12, 0.175, 1.31, 0.211, 'TALKING T’S', 'transparent', white, 0, type)
  k.sign(3.23, 3.106, 0.176, 0.221, 0.116, 'No.37', 'transparent', white, 0, type)
  k.box(0.332, 3.133, 0.186, 0.166, 0.171, 0.079, 'enamel:#283d65')
  for (const x of [0.232, 3.324]) {
    k.box(x, 1.437, 0.134, 0.192, 2.862, 0.139, mint)
    for (const s of [-1, 0, 1]) k.box(x + s * 0.043, 1.677, 0.205, 0.017, 1.954, 0.014, '#93aead')
    for (const y of [0.33, 2.762]) k.box(x, y, 0.142, 0.218, 0.056, 0.157, mint)
  }
  k.at(0, f, 0, 0, () => {
    k.at(1.766, 0, -0.106, 0, () => lining(k, 3.324, 2.844, 6.48, '#d9dfc9', 'weatheredOak:#b69973'))
    for (const x of [0.878, 2.688]) {
      k.box(x, 0.419, -0.355, 1.057, 0.838, 0.359, oak)
      for (const dx of [-0.313, 0, 0.313]) k.box(x + dx, 2.476, -0.214, 0.048, 0.072, 0.078, 'light:#f8e5bd')
    }
    swatches(k, 0.478, -0.252, 5, 1)
    for (let i = 0; i < 3; i++) swatches(k, 2.391 + i * 0.298, -0.299, 5, i)
    for (const [i, x] of [0.829, 1.203].entries()) {
      const tint = i ? '#bf3b37' : '#42595d'
      k.box(x, 1.118, -0.362, 0.272, 0.551, 0.154, tint)
      for (const s of [-1, 1]) k.box(x + 0.148 * s, 1.296, -0.362, 0.061, 0.18, 0.146, tint, 0, 0, s * 0.33)
      k.box(x, 1.19, -0.281, 0.14, 0.069, 0.01, '#e3d8be')
      k.ball(x, 1.49, -0.367, 0.089, 0.131, 0.092, i ? '#d6c7a5' : '#e3d9c8')
    }
    k.at(0.496, 0, -2.97, Math.PI / 2, () => clothesRail(k, 3.42, rail))
    k.at(2.647, 0, -2.057, -Math.PI / 2, () => foldedTable(k, 1.741, 0.872, oak, rail))
    k.at(1.412, 0, -5.305, 0, () => counter(k, 2.13, mint, oak))
    k.box(2.286, 1.154, -6.534, 0.856, 2.298, 0.028, '#677c78')
  })
}

// Oxfam's 34/35 entrance and pale projecting blade in July 2023.
// Current branch stock includes second-hand clothing, books and homeware.
// https://www.geograph.org.uk/photo/7807461
// https://www.oxfam.org.uk/shops/oxfam-shop-bridge-street/
export function oxfam(k: Kit, f: number) {
  const green = '#83b943'
  disc(k, 0.852, 3.435, 0.16, 0.168, green, 14)
  disc(k, 0.852, 3.457, 0.166, 0.077, white, 9)
  k.box(4.171, 1.564, 0.094, 0.422, 3.063, 0.144, 'enamel:#e6e3d9')
  k.box(0.603, 3.649, 0.447, 0.071, 0.064, 0.786, 'metal:#656966')
  k.box(0.603, 3.358, 0.556, 0.082, 0.485, 0.508, green)
  for (const s of [-1, 1])
    k.sign(
      0.603 + s * 0.046,
      3.347,
      0.556,
      0.453,
      0.135,
      'OXFAM',
      'transparent',
      white,
      (s * Math.PI) / 2,
      type
    )
  k.at(0, f, 0, 0, () => {
    k.at(4.425, 0, -0.12, 0, () => lining(k, 8.334, 3.076, 6.584, '#d6c7ab', 'weatheredOak:#bc9b70'))
    k.at(1.618, 0, -0.859, 0, () => {
      k.box(0, 0.277, 0, 2.114, 0.552, 0.922, '#e2dccc')
      mannequin(k, -0.492, '#233540', true, 0.556)
      mannequin(k, 0.272, '#974a34', true, 0.556)
    })
    k.at(5.944, 0, -1.341, Math.PI / 2, () => clothesRail(k, 1.714, rail))
    k.at(7.446, 0, -0.881, 0, () => foldedTable(k, 1.527, 0.889, oak, rail))
    k.at(2.051, 0, -3.179, 0, () => clothesRail(k, 2.84, rail))
    k.at(3.995, 0, -5.394, 0, () => counter(k, 2.375, '#6c5845', oak))
    for (const x of [1.648, 6.96]) k.at(x, 0, -6.354, 0, () => shelves(k, 2.439, oak, rail))
  })
}
