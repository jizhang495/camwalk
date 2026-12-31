import type { Kit } from '../kit'
import { bead, cup, shelves } from '../regional/shopProps'
import { steppedHome } from '../regional/stMatthewsBlocks'
import { panel } from '../wallPanel'
import { recessedShop } from './norfolkParade'
import type { BuildingDetail } from './types'

// https://ratings.food.gov.uk/business/1473429
// The adjacent barber's gallery catches the end of a dark blue "Day 1"
// sign. The display racks, stock, aisles and counter positions are estimates.
const blue = '#253768',
  cream = '#eee6d0'
const stock = ['#a23c35', '#dbb448', '#bf724a', '#78854a', '#6b9a98', '#ede1c3', '#714130']

function produce(k: Kit, x: number, i: number) {
  const tint = ['#315953', '#335363', '#3d604a'][i]
  for (let j = 0; j < 3; j++) {
    const y = 0.267 + j * 0.247
    k.box(x, y - 0.16, 0.284, 0.568, 0.286, 0.561, tint)
    for (let slat = 0; slat < 2; slat++) panel(k, x, y - 0.075 - slat * 0.077, 0.568, 0.422, 0.036, '#27342e')
    k.box(x, y - 0.042, 0.28, 0.591, 0.035, 0.583, tint)
  }
  for (let j = 0; j < 16; j++) {
    const u = x + ((j % 4) - 1.5) * 0.122,
      v = 0.289 + (Math.floor(j / 4) - 1.5) * 0.126
    bead(k, u, 0.78 + (j % 3) * 0.011, v, 0.071, 0.067, 0.07, ['#c89235', '#97a444', '#b94b33'][i])
  }
  k.box(x, 0.736, 0.581, 0.16, 0.104, 0.018, cream, -0.084)
  panel(k, x, 0.746, 0.595, 0.108, 0.013, '#514337')
}

function fit(k: Kit) {
  k.box(2.7, 2.312, -0.106, 4.634, 0.622, 0.196, blue)
  k.sign(2.7, 2.317, -0.004, 3.519, 0.458, 'Day 1', blue, cream, 0, {
    border: false,
    font: 'Georgia,serif',
    height: 0.89,
  })
  k.box(2.7, 2.048, 0.004, 4.645, 0.031, 0.021, '#b29a6c')
  for (let j = 0; j < 3; j++) produce(k, 3.627 + j * 0.588, j)
  for (const x of [1.48, 3.974]) k.at(x, 0.13, -5.142, 0, () => shelves(k, 2.413, '#aba287', stock, 5))
  for (const x of [0.53, 4.867])
    k.at(x, 0.13, -2.69, x < 1 ? Math.PI / 2 : -Math.PI / 2, () => shelves(k, 4.238, cream, stock, 5))
  k.at(1.379, 0.13, -2.512, 0, () => shelves(k, 1.419, '#9b9280', stock, 4))
  k.box(3.976, 0.547, -1.78, 1.564, 0.834, 0.641, '#72624b')
  k.box(3.976, 0.984, -1.78, 1.611, 0.058, 0.704, cream)
  k.box(3.568, 1.161, -1.769, 0.416, 0.294, 0.083, '#353537')
  panel(k, 3.568, 1.162, -1.721, 0.376, 0.238, 'glass:#394345')
  for (let j = 0; j < 2; j++) {
    const y = 0.479 + j * 0.389
    k.box(1.24, y, -0.406, 1.434, 0.034, 0.28, '#b3a695')
    for (let i = 0; i < 9; i++) {
      const u = 0.63 + 0.149 * i
      cup(k, u, y + 0.14, -0.414, 0.062, 0.062, 0.242, stock[(i + 2 * j) % stock.length], 7)
      cup(k, u, y + 0.27, -0.414, 0.026, 0.062, 0.062, cream, 7)
      panel(k, u, y + 0.154, -0.351, 0.077, 0.082, cream)
    }
  }
}

export default {
  id: 'w134385100',
  name: 'Day 1',
  aliases: ['20 Norfolk Street', 'Laxshan Day One', 'Laxshan Day 1'],
  view: [1362.55, -68.1, 1360.04, -76.42, 1.79],
  wall: 'stock:#d8c29f',
  mass(k, b) {
    steppedHome(k, b, 20, (k, s) =>
      recessedShop(
        k,
        s,
        {
          door: 2.57,
          frame: '#e4ddd0',
          base: 0.426,
          pier: 'stock:#d8c29f:#a2947d:0.76',
          flat: '#3e5355',
          floor: '#928572',
          plaster: '#dfd5c2',
        },
        fit
      )
    )
    return true
  },
} satisfies BuildingDetail
