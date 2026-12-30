import type { Kit } from '../kit'
import { bag, clothesRail, dummy } from './burleighClothes'
import { counter, lining } from './displayJoinery'

// Positions along edge 8 of 31–39 Burleigh Street. Depths, merchandise
// and the fittings beyond Scope’s window are estimates.
const wood = '#bd8d5a'
const milk = '#f3ebe0'
const iron = '#292e33'
const sides = [-1, 1]

// Only the top of the rear cabinets shows above the window displays.
// Group the back stock by colour and keep the label detail near the glass.
function backStock(k: Kit, w: number, finish: string, stock: string[]) {
  k.box(0, 0.479, 0, w, 0.958, 0.336, finish)
  k.box(0, 1.522, -0.149, w, 1.128, 0.037, finish)
  for (const s of sides) k.box(s * (w / 2 - 0.017), 1.522, 0.019, 0.034, 1.128, 0.298, finish)
  const n = Math.round(w / 0.385)
  const pitch = (w - 0.068) / n
  for (let j = 0; j < 2; j++) {
    const y = 0.958 + j * 0.554
    k.box(0, y + 0.024, 0, w, 0.048, 0.359, finish)
    for (let i = 0; i < n; i++) {
      const h = 0.231 + ((i + j) % 4) * 0.057
      k.box(
        (i + 0.5 - n / 2) * pitch,
        y + 0.048 + h / 2,
        0.011,
        pitch - 0.028,
        h,
        0.238,
        stock[(i + j) % stock.length]
      )
    }
  }
}

export function scopeDisplay(k: Kit) {
  // https://charityretail.org.uk/shops/CS-17860
  const fabric = ['#955061', '#455c73', '#d1a86b', '#63816e']
  k.at(7.15, 0, 0, 0, () => lining(k, 6.22, 2.53, 5.77, '#d9c9b8', '#af936b'))
  k.at(5.99, 0, -4.95, 0, () => clothesRail(k, 3.36, fabric, true))
  k.at(9.02, 0, -5.534, 0, () => backStock(k, 1.94, '#72455f', fabric))
  k.at(8.63, 0, -3.86, 0, () => counter(k, 1.87, '#78355f', milk))
  k.at(6.36, 0, -2.76, 0.2, () => clothesRail(k, 2.68, fabric))
  // Mr Ignavy, 29 October 2021. Three dressed figures, handbags to the
  // left, and dark clothing rails seen through the door to their right.
  // https://www.geograph.org.uk/photo/7036341
  dummy(k, 5.318, -0.582, '#823140', true)
  dummy(k, 6.386, -0.681, '#644652', true)
  dummy(k, 7.117, -0.564, '#233950', false)
  k.box(9.574, 0.01, -0.672, 1.061, 0.02, 1.273, iron)
  for (const s of sides) k.box(4.581 + s * 0.291, 1.02, -0.66, 0.027, 2.04, 0.312, wood)
  for (let i = 0; i < 4; i++) {
    const y = 0.545 + i * 0.482
    k.box(4.581, y - 0.019, -0.66, 0.581, 0.038, 0.311, wood)
    bag(k, 4.581, y, -0.626, fabric[i])
  }
  k.at(8.238, 0, -0.875, -0.413, () => clothesRail(k, 1.358, fabric, true))
  // Two campaign posters hang against the right edge of the display light.
  for (const x of [8.092, 8.564]) k.box(x, 1.493, -0.153, 0.009, 1.994, 0.01, iron)
  for (const [i, paper] of ['#ffd72a', '#146c9e'].entries()) {
    const y = 0.902 + i * 0.821
    const ink = i ? milk : '#175782'
    k.box(8.328, y, -0.137, 0.603, 0.776, 0.013, paper)
    k.box(8.328, y + 0.209, -0.127, 0.462, 0.114, 0.009, ink)
    for (let j = 0; j < 4; j++)
      k.box(8.328, y + 0.06 - j * 0.059, -0.127, 0.388 - (j % 2) * 0.092, 0.023, 0.009, ink)
  }
}
