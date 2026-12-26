import type { Kit } from '../kit'
import { walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The long elevation, returns and stepped hip belong to the
// w1101680580 study. The projecting joinery stays over head height.
const wine = 'enamel:#6f2828',
  gilt = 'metal:#d9b263',
  iron = 'metal:#303230'

function lantern(k: Kit, x: number) {
  k.box(x, 2.49, 0.125, 0.084, 0.08, 0.3, iron)
  k.box(x, 2.31, 0.277, 0.156, 0.285, 0.156, 'light:#f7de9d')
  k.cyl(x, 2.5, 0.277, 0.065, 0.17, 0.104, iron, 4)
  k.cyl(x, 2.152, 0.277, 0.15, 0.076, 0.065, iron, 4)
  for (const side of [-1, 1]) k.box(x + side * 0.079, 2.31, 0.351, 0.018, 0.29, 0.018, iron)
}

function basket(k: Kit, x: number) {
  k.rod(x, 3.38, 0.01, x, 3.38, 0.57, 0.025, iron)
  k.rod(x, 3.14, 0.01, x, 3.38, 0.37, 0.021, iron)
  for (const s of [-1, 1]) k.rod(x, 3.38, 0.46, x + s * 0.17, 2.86, 0.46, 0.009, iron, 5)
  k.cyl(x, 2.74, 0.46, 0.23, 0.115, 0.19, '#664838', 8)
  k.ball(x, 2.848, 0.46, 0.3, 0.139, 0.263, '#4e6936')
  for (const [u, h, z, colour] of [
    [-0.24, 2.76, 0.52, '#b82b48'],
    [0.16, 2.73, 0.65, '#eee3ce'],
    [-0.073, 2.86, 0.694, '#d1446b'],
    [0.245, 2.845, 0.479, '#b42a47'],
  ] as const)
    k.ball(x + u, h, z, 0.087, 0.072, 0.082, colour)
}

export default {
  id: 'w137328263',
  name: 'The Wrestlers',
  view: [1981.3, -749, 1973.75, -771.55, 3.23],
  extra(k, site, h) {
    walls(k, site, h, (_, __, i) => {
      if (i !== 2) return
      k.box(0, 3.107, 0.114, 7.42, 0.755, 0.24, wine)
      for (const y of [2.759, 3.45]) k.box(0, y, 0.231, 7.49, 0.061, 0.087, gilt)
      k.box(0, 3.536, 0.142, 7.62, 0.096, 0.38, wine)
      k.sign(0, 3.11, 0.246, 7.08, 0.61, 'THE WRESTLERS', 'transparent', '#fae6b6', 0, {
        font: 'Georgia',
        weight: 700,
        tracking: 0.056,
        raised: true,
      })
      k.box(0, 2.55, 0.45, 2.3, 0.116, 1.04, wine)
      k.box(0, 2.63, 0.45, 2.41, 0.071, 1.08, 'metal:#50524c')
      for (const s of [-1, 1]) {
        lantern(k, s * 1.124)
        basket(k, s * 4)
        k.rod(s * 0.947, 2.13, 0.05, s * 0.947, 2.5, 0.76, 0.035, iron)
      }
    })
  },
} satisfies BuildingDetail
