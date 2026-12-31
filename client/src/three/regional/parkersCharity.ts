import { panel, sheet } from '../blocks/botolphMasonry'
import { counter, lining } from '../blocks/displayJoinery'
import { foldedTable } from '../blocks/marketStreetDisplays'
import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { shelves } from './shopProps'

// No 42, Parker's House. The kitchen showroom next door widens behind
// the narrow book window. Keep its partition clear at x=5.09 m.
// https://www.geograph.org.uk/photo/3238298
// https://charityretail.org.uk/shops/CS-13340
const bronze = 'metal:#3a3633'
const blue = '#23488b'
const ivory = '#f5f0e9'
const shades = ['#5f6070', '#c56f49', '#c1d4d1', '#b09572', '#8f415a', '#334358']

// Each garment folds over the hanger and flares out at the hem.
function clothesRail(k: Kit, w: number) {
  const steel = 'metal:#777675'
  k.box(0, 1.71, 0, w, 0.033, 0.033, steel)
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.021)
    k.box(x, 0.875, 0, 0.038, 1.67, 0.038, steel)
    k.box(x, 0.02, 0, 0.057, 0.04, 0.63, steel)
  }
  const n = Math.floor((w - 0.12) / 0.18)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * (w - 0.12)
    const hem = 0.88 - (i % 4) * 0.061
    const cloth = shades[Math.floor(i * 0.63) % shades.length]
    sheet(
      k,
      [x - 0.008, 1.585, -0.008],
      [x + 0.008, 1.585, 0.008],
      [x + 0.008, 1.71, 0.008],
      [x - 0.008, 1.71, -0.008],
      steel
    )
    for (const s of [-1, 1]) {
      k.tri([x, 1.59, 0], [x, 1.53, s * 0.21], [x + 0.07, hem, 0], cloth)
      sheet(k, [x, 1.53, s * 0.21], [x + 0.07, hem, 0], [x, hem, s * 0.22], [x - 0.06, 1.23, s * 0.24], cloth)
    }
  }
}

export function cancerResearch(k: Kit, bay: number) {
  const door = bay * 1.5
  for (const [l, r] of [
    [bay + 0.25, door - 0.46],
    [door + 0.46, 2 * bay - 0.25],
    [2 * bay + 0.25, 3 * bay - 0.36],
  ])
    panel(k, (l + r) / 2, 1.75, -0.15, r - l, 2.68, 'plateGlass:#aec1cc')
  panel(k, door, 1.65, -0.2, 0.93, 2.9, 'plateGlass:#aec1cc')
  k.box(door, 0.057, -0.2, 0.93, 0.385, 0.096, bronze)
  k.box(door, 2.995, -0.135, 1.08, 0.19, 0.16, bronze)
  k.box(bay * 3 - 0.05, 1.4, -0.133, 0.1, 3.4, 0.325, bronze)
  k.sign(door, 3.49, 0.2, 3.08, 0.61, 'CANCER RESEARCH UK', blue, ivory, 0, { border: false, weight: 600 })

  // Paperbacks on short shelves in the splayed return next to No 44.
  const x = bay + 0.608
  k.box(x, 1.75, -0.319, 0.724, 2.68, 0.018, '#9f9488')
  for (let row = 0; row < 3; row++) {
    const y = 0.52 + row * 0.395
    k.box(x, y - 0.02, -0.246, 0.71, 0.04, 0.145, ivory)
    const height = (i: number) => (i < 0 || i > 6 ? 0 : 0.236 + ((i + row) % 3) * 0.036)
    for (let i = 0; i < 7; i++) {
      const h = height(i)
      const u = x + (i - 3) * 0.098
      const tint = shades[(row * 2 + i) % shades.length]
      panel(k, u, y + h / 2, -0.181, 0.098, h, tint, 0.74, 1)
      sheet(
        k,
        [u - 0.049, y + h, -0.181],
        [u + 0.049, y + h, -0.181],
        [u + 0.049, y + h, -0.295],
        [u - 0.049, y + h, -0.295],
        ivory
      )
      for (const s of [-1, 1]) {
        const v = u + s * 0.049
        const low = height(i + s)
        if (low < h)
          sheet(k, [v, y + low, -0.181], [v, y + low, -0.295], [v, y + h, -0.295], [v, y + h, -0.181], tint)
      }
      panel(k, u, y + h - 0.072, -0.178, 0.07, 0.029, ivory)
    }
  }

  const left = 5.105,
    right = bay * 3 - 0.25
  k.at((left + right) / 2, 0.083, -0.15, 0, () => {
    lining(k, right - left, 3.035, 8.6, '#ede6de', '#bead96')
    for (const [i, u] of [-1.18, 0.95, 2.45].entries()) {
      k.box(u, 0.21, -0.51, 0.814, 0.42, 0.65, i === 1 ? blue : ivory)
      k.at(0, 0, -0.7, 0, () => mannequin(k, u, ['#206580', '#a13452', '#393b51'][i], i !== 2, 0.42))
    }
    for (const z of [-2.3, -5]) k.at(0, 0, z, Math.PI / 2, () => clothesRail(k, 1.85))
    k.at(-3.05, 0, -4.35, Math.PI / 2, () => clothesRail(k, 2.21))
    k.at(2, 0, -2.29, 0, () => foldedTable(k, 1.71, 0.85, ivory, shades))
    k.at(3.22, 0, -4.57, -Math.PI / 2, () => shelves(k, 2.6, ivory, shades))
    k.at(-1.69, 0, -8.33, 0, () => shelves(k, 2.95, '#906548', shades))
    k.at(1.76, 0, -6.9, 0, () => counter(k, 2.7, blue, ivory))
    k.sign(1.63, 2.01, -8.53, 2.46, 0.4, 'Donations', blue, ivory)
  })
}
