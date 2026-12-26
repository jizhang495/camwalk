import type { Kit } from '../kit'
import { sheet, threshold, walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The large shed, stepped side ranges and shutters are in the
// Newmarket Road study w834716398. The forecourt is already mapped.
const orange = 'enamel:#ef691e',
  aluminium = 'metal:#898b8b',
  trim = 'metal:#444d51'

function sliding(k: Kit, label: string) {
  k.box(0, 1.39, 0.092, 4.55, 2.84, 0.1, 'glass:#374852')
  // Paired moving panels stand just proud of the fixed sidelights.
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 1.12,
      z = i === 1 || i === 2 ? 0.252 : 0.169
    k.box(x, 0.15, z, 1.12, 0.26, 0.071, aluminium)
    k.box(x, 1.09, z, 1.12, 0.087, 0.036, orange)
    k.box(x, 2.48, z, 1.12, 0.094, 0.085, trim)
    for (const s of [-1, 1]) k.box(x + s * 0.535, 1.25, z, 0.05, 2.5, 0.079, trim)
  }
  k.box(0, 0.016, 0.223, 4.55, 0.032, 0.477, aluminium)
  k.box(0, 2.78, 0.209, 4.64, 0.49, 0.286, orange)
  k.sign(0, 2.78, 0.36, 3.38, 0.422, label, 'transparent', '#fff8ec', 0, { weight: 700, tracking: 0.045 })
}

// Rows of lidded paint tins on shallow shelves. One pane in front of
// each rack and the top light above the stock in a separate metal frame.
function rack(k: Kit, accent: string) {
  k.box(0, 1.58, 0.085, 2.61, 3.08, 0.223, '#464544')
  for (const x of [-1.31, 1.31]) k.box(x, 1.59, 0.28, 0.087, 3.19, 0.593, trim)
  for (let j = 0; j < 3; j++) {
    const y = 0.39 + 0.534 * j
    k.box(0, y, 0.311, 2.61, 0.077, 0.506, aluminium)
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.473
      k.cyl(x, y + 0.234, 0.383, 0.17, 0.158, 0.39, (i + j) % 3 === 0 ? accent : '#e4ded1', 9)
      k.cyl(x, y + 0.44, 0.383, 0.177, 0.177, 0.033, orange, 9)
      k.box(x, y + 0.251, 0.551, 0.169, 0.102, 0.008, (i + j) % 3 === 0 ? '#fff6da' : accent)
    }
  }
  k.box(0, 1.58, 0.58, 2.585, 3.067, 0.011, 'plateGlass:#a0b6be')
  k.box(0, 2.29, 0.603, 2.65, 0.081, 0.095, aluminium)
}

function canopy(k: Kit) {
  const high = (x: number) => 3.73 + 1.04 * (1 - (x / 13) ** 2)
  for (let i = 0; i < 16; i++) {
    const a = 13 * (i / 8 - 1),
      b = 13 * ((i + 1) / 8 - 1),
      l = high(a),
      r = high(b)
    sheet(
      k,
      [
        [a, l, 2.66],
        [b, r, 2.66],
        [b, r, -0.05],
        [a, l, -0.05],
      ],
      aluminium
    )
    sheet(
      k,
      [
        [a, l - 0.28, 2.66],
        [b, r - 0.28, 2.66],
        [b, r, 2.66],
        [a, l, 2.66],
      ],
      orange
    )
    sheet(
      k,
      [
        [a, l - 0.28, -0.05],
        [b, r - 0.28, -0.05],
        [b, r - 0.28, 2.66],
        [a, l - 0.28, 2.66],
      ],
      '#deded7'
    )
    if (i % 2 === 0) k.rod(a, l - 0.23, 0.05, a, l - 0.25, 2.68, 0.061, aluminium)
  }
  for (const x of [-11.2, -6.5, 6.5, 11.2]) k.rod(x, high(x), 2.44, x, 6.15, 0.08, 0.034, trim)
  k.box(0, 5.86, 0.172, 11.2, 2.52, 0.35, '#f5f3ed')
  k.sign(0, 5.9, 0.361, 9.45, 2.33, 'B&Q', 'transparent', '#ed6419', 0, { weight: 900, raised: true })
}

export default {
  id: 'w42232567',
  name: 'B&Q Cambridge',
  aliases: ['B&Q'],
  view: [2127.2, -779.05, 2136.92, -799.15, 3.94],
  extra(k, site, h) {
    walls(k, site, h, (face, _, i) => {
      if (i === 14) {
        k.box(0, 4.8, 0.164, 9.1, 3.35, 0.35, orange)
        k.sign(0, 4.8, 0.35, 8.1, 2.88, 'B&Q', 'transparent', '#fff9ef', 0, { weight: 900, raised: true })
      }
      if (i !== 1) return
      const centre = 6
      // Split the large panelled wall at the sides of the shopfront.
      for (const x of [-37.8, -32, -24, -17, -10, 20, 26, 32, 37.8]) {
        k.box(x, 3.5, 0.082, 0.302, 6.98, 0.216, aluminium)
        k.box(x, 0.494, 0.154, 0.422, 0.97, 0.311, 'stone:#a39d94')
      }
      k.at(centre, 0, 0, 0, () => canopy(k))
      for (const s of [-1, 1]) {
        const x = centre + s * 4.14
        k.at(x, threshold(k, site, face, x), 0, 0, () => sliding(k, s === -1 ? 'ENTRANCE' : 'EXIT'))
        const u = centre + s * 8.64
        k.at(u, threshold(k, site, face, u), 0, 0, () => rack(k, s === -1 ? '#597880' : '#798d60'))
      }
    })
  },
} satisfies BuildingDetail
