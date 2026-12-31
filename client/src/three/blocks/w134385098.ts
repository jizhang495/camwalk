import type { Kit } from '../kit'
import { board } from '../regional/gwydirParts'
import { cup } from '../regional/shopProps'
import { steppedHome } from '../regional/stMatthewsBlocks'
import { panel } from '../wallPanel'
import { cafeTable, recessedShop, shopLights } from './norfolkParade'
import { plant } from './peasHillFronts'
import type { BuildingDetail } from './types'

// https://www.geograph.org.uk/photo/8298170
// Fu, 9 April 2026. The door lies hard against the narrow left light.
// Tangled leaves in this bay and pots along the wide one screen the tables.
const oak = '#b48a5c',
  black = '#231b19'
function fit(k: Kit) {
  shopLights(k, [1.075, 2.707, 4.351])
  k.box(2.7, 2.288, -0.153, 4.61, 0.571, 0.11, '#ddc596')
  k.box(2.7, 2.269, -0.089, 3.73, 0.455, 0.026, '#d7bd94')
  k.box(2.7, 2.033, -0.077, 4.603, 0.019, 0.028, '#977c5e')
  board(
    k,
    1.564,
    2.304,
    -0.072,
    0.934,
    0.36,
    (c, w, h) => {
      c.fillStyle = black
      c.font = '600 ' + h * 0.782 + 'px "Noto Serif CJK SC","Microsoft YaHei","PingFang SC",serif'
      c.fillText('福', w * 0.306, h * 0.509, w * 0.335)
      c.font = 'italic ' + h * 0.893 + 'px Georgia,serif'
      c.fillText('fu', w * 0.674, h * 0.526, w * 0.431)
    },
    { clear: true, scale: 460 }
  )
  k.sign(0.512, 2.099, -0.088, 0.142, 0.091, '12', black, '#eee4d7', 0, { border: false })
  k.sign(2.477, 1.461, -0.22, 0.416, 0.181, 'OPEN', '#312e2c', '#b9a782', 0, { font: 'Arial', weight: 400 })
  panel(k, 1.74, 0.322, -0.311, 0.281, 0.076, 'metal:#888681')
  for (const [x, h] of [
    [0.791, 1.32],
    [2.421, 1.16],
    [3.364, 0.879],
    [4.341, 1.02],
  ]) {
    k.at(0, 0, -0.513, 0, () => plant(k, x, 0.434, h, '#a48469'))
    const t = 0.435 + h * 0.918
    k.rod(x, 0.523, -0.43, x + 0.052, t, -0.432, 0.009, '#626345', 4)
    for (let j = 0; j < 6; j++) {
      const y = 0.596 + ((t - 0.616) * j) / 6
      k.box(
        x + (j % 2 ? 0.066 : -0.064),
        y,
        -0.43,
        0.157,
        0.062,
        0.07,
        j % 3 ? '#5a7138' : '#788143',
        0,
        0.08,
        j % 2 ? 0.52 : -0.33
      )
    }
  }
  for (const z of [-1.391, -3.406]) {
    cafeTable(k, 1.046, z, oak, true)
    for (const x of [3.268, 4.372]) cafeTable(k, x, z, oak, true)
  }
  k.box(3.54, 0.552, -4.857, 3.055, 0.853, 0.498, '#8f5f40')
  k.box(3.54, 0.989, -4.857, 3.112, 0.046, 0.558, black)
  k.box(3.518, 1.609, -5.261, 2.943, 0.901, 0.106, '#422f26')
  panel(k, 3.518, 1.609, -5.205, 2.859, 0.806, '#212226')
  for (let i = 0; i < 5; i++) cup(k, 4.117 + 0.142 * i, 1.054, -4.85, 0.067, 0.043, 0.087, '#dad8cf', 8)
}

export default {
  id: 'w134385098',
  name: 'Fu',
  aliases: ['12 Norfolk Street', 'Fu Chinese Restaurant', '福'],
  view: [1345.92, -71.06, 1342.48, -79.15, 1.79],
  wall: 'stock:#d8c29f',
  mass(k, b) {
    steppedHome(k, b, 12, (k, s) =>
      recessedShop(
        k,
        s,
        {
          door: 1.74,
          frame: '#a65221',
          stall: '#e0ca96',
          base: 0.402,
          pier: 'paintedStock:#ecdaac',
          flat: '#243f6f',
          floor: '#918371',
          plaster: '#cab787',
          flatNumber: '18',
        },
        fit
      )
    )
    return true
  },
} satisfies BuildingDetail
