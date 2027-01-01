import type { Kit } from '../kit'
import { espresso } from './botolphCoffee'
import { bistro, counter } from './displayJoinery'
import { band, felt, parade } from './miltonParade'
import { iron, storefront, white } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// Red retractable awning and the pavement side of the café in 2024.
// https://www.greatercambridge.org.uk/news/milton-road-update-february-2024
const brick = 'brick:#ac6048',
  red = '#9e343c',
  wood = '#87532e'

function dining(k: Kit) {
  k.at(0.21, 0, -2.791, 0, () => counter(k, 3.692, wood, '#dbd1be'))
  k.at(-0.538, 0.944, -2.777, 0, () => espresso(k, red))
  for (const x of [-2.569, -0.729, 1.98]) {
    k.at(x, 0, -1.135, Math.PI / 2, () => bistro(k, wood, red))
    k.rod(x, 2.981, -1.135, x, 2.301, -1.135, 0.012, iron, 5)
    k.cyl(x, 2.217, -1.135, 0.057, 0.195, 0.193, 'metal:#a36738', 9)
    k.cyl(x, 2.107, -1.135, 0.108, 0.085, 0.054, 'light:#ffdd9b', 8)
  }
  for (let i = -1; i <= 1; i++) {
    const x = i * 1.153
    k.box(x, 1.833, -3.534, 1.056, 0.739, 0.062, wood)
    k.box(x, 1.833, -3.493, 0.98, 0.657, 0.031, '#2b3331')
    for (let j = 0; j < 5; j++)
      k.box(x - 0.143, 1.631 + j * 0.102, -3.47, 0.468 + (j % 3) * 0.089, 0.023, 0.012, white)
  }
}

function cafe(k: Kit, w: number) {
  const shop = { name: '121 Café', paint: '#724737', ink: '#ecd5af', frame: '#3d3534' }
  storefront(k, w, band, w * 0.631, shop, () => dining(k))
  const span = w - 0.416
  const reach = 1.527
  k.box(w / 2, 2.782, 0.91, span, 0.066, reach + 0.074, '#a33d42', 0.204)
  k.box(w / 2, 2.532, 1.668, span, 0.193, 0.064, red)
  k.box(w / 2, 2.468, 1.705, span, 0.027, 0.019, '#dac29b')
  for (const x of [0.337, w - 0.337]) {
    k.rod(x, 2.33, 0.142, x, 2.642, 1.662, 0.024, iron, 7)
    k.rod(x, 2.924, 0.124, x, 2.642, 1.662, 0.022, iron, 7)
  }
}

const model: BuildingDetail = {
  id: 'w629906241',
  name: '121 Café',
  view: [1081.761, -1785.565, 1075.005, -1789.102, 2.918],
  wall: brick,
  roof: felt,
  eaves: 6.697,
  roofRise: 0,
  mass(k, { points }) {
    if (points.length !== 7) return false
    parade(k, points, 1, 2, 5, brick, 6.697, (w) => cafe(k, w))
    return true
  },
}
export default model
