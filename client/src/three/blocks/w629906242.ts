import type { Kit } from '../kit'
import { counter, shelves } from './displayJoinery'
import { band, felt, parade } from './miltonParade'
import { iron, storefront, white } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// The premises are still at 123 on the bend. The short left pane faces
// a different bearing from the long right pane. Fit a single fascia.
// https://miltonroadpharmacy.co.uk/about-us/
// https://www.geograph.org.uk/photo/6835259
const brick = 'brick:#a75e45',
  green = '#216c58',
  blue = '#306481'
function pharmacy(k: Kit, w: number) {
  const fit = { name: 'Milton Road Pharmacy', paint: white, ink: blue }
  storefront(k, w, band, w * 0.578, fit, () => {
    const colours = ['#d9dfdb', '#77aca8', '#d8c6a4', '#85a6b8', '#d5babc']
    for (const i of [-1, 0, 1]) {
      k.at(i * 2.341, 0, -3.425, 0, () => shelves(k, 2.139, '#dfdccc', colours, 5))
    }
    k.at(-0.377, 0, -2.016, 0, () => counter(k, 4.118, '#739a96', white))
    k.at(-2.722, 0, -0.627, 0, () => shelves(k, 1.653, white, colours, 2))
  })
  for (const [a, b] of [
    [0.131, w * 0.578 - 0.619],
    [w * 0.578 + 0.614, w - 0.123],
  ]) {
    k.box((a + b) / 2, 0.839, 0.049, b - a, 0.933, 0.022, '#b0cacd')
    for (const [y, tint] of [
      [0.479, green],
      [0.573, blue],
    ] as const)
      k.box((a + b) / 2, y, 0.068, b - a, 0.073, 0.016, tint)
  }
  k.box(0.347, 2.978, 0.489, 0.078, 0.086, 0.903, iron)
  k.box(0.347, 2.987, 0.846, 0.119, 0.677, 0.231, green)
  k.box(0.347, 2.987, 0.846, 0.122, 0.219, 0.656, green)
}

const model: BuildingDetail = {
  id: 'w629906242',
  name: 'Milton Road Pharmacy',
  view: [1088.626, -1792.253, 1078.872, -1796.24, 2.787],
  wall: brick,
  roof: felt,
  eaves: 6.702,
  roofRise: 0,
  mass(k, { points }) {
    if (points.length !== 7) return false
    parade(k, points, 2, 4, 5, brick, 6.702, (w) => pharmacy(k, w))
    return true
  },
}
export default model
