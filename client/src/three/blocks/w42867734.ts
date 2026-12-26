import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { retailPair } from './beehiveRetailPair'
import type { BuildingDetail } from './types'

// Unit 10A. Three glazed bays followed by three solid ones on this footprint.
// The red staff door on the other side of the windows is in the adjoining way.
// https://www.geograph.org.uk/photo/7372687
// https://www.geograph.org.uk/photo/7841794
// Southern foundation is 0.166 m higher under the same roof.
const h = 7.011

function board(k: Kit) {
  k.box(0, 0.89, 0, 5.61, 1.79, 0.214, 'enamel:#a62935')
  k.sign(0, 0.89, 0.125, 4.52, 1.29, 'TKmaxx', 'transparent', '#fffaf0', 0, {
    font: 'Arial',
    weight: 900,
    height: 1.12,
    tracking: -0.066,
    border: false,
    raised: true,
    pixelsPerMetre: 155,
  })
  k.box(0, -0.884, 0, 5.61, 1.757, 0.214, 'enamel:#bdc45c')
  panel(k, 0, -0.884, 0.121, 5.34, 1.5, '#9eaf9c')
  for (const [x, text, tint] of [
    [-1.24, 'HOME', '#fffef5'],
    [1, 'SENSE', '#50535a'],
  ] as const)
    k.sign(x, -0.884, 0.142, text === 'HOME' ? 2 : 2.43, 0.795, text, 'transparent', tint, 0, {
      font: 'Georgia,serif',
      weight: 700,
      height: 0.92,
      tracking: 0.014,
      border: false,
      pixelsPerMetre: 185,
    })
}

// Clothing rails to the north of the doors, homeware to the south.
// Stock and colours are illustrative. Leave the circular promotion undated.
function stock(k: Kit, j: number, w: number) {
  const steel = 'metal:#9ca5a5',
    dark = 'enamel:#383f40'
  const fabrics = ['#a55547', '#596b76', '#cfb498', '#435156', '#cac5b0', '#834240']
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.54), 1.27, 0.423, 0.062, 2.46, 0.62, dark)
  for (let row = 0; row < 4; row++) {
    const y = 0.235 + row * 0.562
    k.box(0, y, 0.475, w - 1.05, 0.065, 0.754, steel)
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 0.741
      k.box(x, y + 0.198, 0.513, 0.644, 0.329, 0.56, fabrics[(i + row + j) % 6])
      panel(k, x, y + 0.19, 0.801, 0.649, 0.027, '#e0d8c7')
    }
  }
  if (j === 0) {
    for (const s of [-1, 1]) {
      const c = s * 1.3
      for (const d of [-1, 1]) k.box(c + d * 0.958, 0.92, 1.556, 0.045, 1.784, 0.056, steel)
      k.box(c, 1.792, 1.56, 2.06, 0.055, 0.064, steel)
      for (let i = 0; i < 7; i++) {
        const x = c + (i - 3) * 0.253
        k.box(x, 1.154, 1.616, 0.186, 0.988, 0.533, fabrics[(i + (s === 1 ? 2 : 0)) % 6], 0, 0.26)
        k.box(x, 1.697, 1.556, 0.034, 0.161, 0.05, dark)
      }
    }
    k.cyl(-1.43, 1.91, 2.389, 0.695, 0.695, 0.017, '#59804b', 20, Math.PI / 2)
    for (const i of [-1, 0, 1])
      panel(k, -1.43, 1.91 + i * 0.149, 2.408, i ? 0.502 : 0.696, i ? 0.042 : 0.082, '#dde3c5')
  } else {
    for (const s of [-1, 1]) {
      const c = s * 1.42
      k.box(c, 0.342, 1.702, 2.18, 0.6, 0.924, s === 1 ? '#afb3ae' : '#8d6c53')
      k.box(c, 0.671, 1.702, 2.26, 0.087, 0.993, '#d8cdb7')
      k.cyl(c - 0.505, 0.772, 1.58, 0.118, 0.262, 0.113, dark, 10)
      k.cyl(c - 0.505, 1.149, 1.58, 0.028, 0.028, 0.69, steel, 8)
      k.cyl(c - 0.505, 1.58, 1.58, 0.242, 0.343, 0.435, '#e9d7b2', 12)
      for (let i = 0; i < 3; i++)
        k.box(c + 0.412, 0.804 + 0.202 * i, 1.762, 0.76, 0.186, 0.63, fabrics[i + (s === 1 ? 2 : 0)])
    }
  }
}
export default {
  id: 'w42867734',
  name: 'TK Maxx and Homesense, Beehive Centre',
  aliases: ['TK Maxx Beehive Centre', 'Homesense Beehive Centre', 'Unit 10A Beehive Centre'],
  view: [1906.8, -314.8, 1925.65, -307.95, 3.9],
  eaves: h,
  roofRise: 2,
  mass: (k, site) => retailPair(k, site, h, '10A', board, stock),
} satisfies BuildingDetail
