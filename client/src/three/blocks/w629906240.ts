import type { Kit } from '../kit'
import { cyclePlinth } from './cycleKingShowroom'
import { counter, lining, shelves } from './displayJoinery'
import { band, felt, parade } from './miltonParade'
import { iron, storefront, white, window } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// The angled end of the parade has a lower white bay. The 2024 view
// still shows the long ochre fascia and cycles against the windows.
// https://www.geograph.org.uk/photo/6835259
// https://www.greatercambridge.org.uk/news/milton-road-update-february-2024
const brick = 'brick:#a3553e',
  yellow = '#edce76',
  red = '#a2292d',
  end = 4.764
function bay(k: Kit, w: number) {
  window(k, 0.137, end - 0.097, 2.675, white, 0.179)
  k.box(end / 2, 3.131, 0.03, end, 0.922, 0.178, white)
  k.box(0.091, 1.747, 0.082, 0.188, 3.696, 0.217, white)
  // The corner wall splays in behind the first window. Keep the
  // fittings shallow here to avoid crossing the service drive.
  k.at(end / 2, 0, -0.026, 0, () => lining(k, end - 0.714, 2.695, 0.784, '#7a756a', '#62625d'))
  for (const x of [0.998, 2.284, 3.541]) {
    k.box(x, 2.221, 0.026, 0.67, 0.416, 0.015, red)
    k.box(x, 2.345, 0.037, 0.662, 0.116, 0.012, yellow)
    k.box(x, 2.146, 0.039, 0.44, 0.044, 0.014, white)
    k.box(x, 0.886, -0.434, 0.911, 1.627, 0.409, iron)
    for (let j = 0; j < 4; j++)
      k.box(x, 0.257 + j * 0.405, -0.181, 0.821, 0.35, 0.174, j % 2 ? '#374962' : '#7d3830')
  }
  k.at(end, 0, 0, 0, () => {
    const span = w - end,
      door = span * 0.553
    storefront(k, span, band, door, { name: 'WILCO  MOTORIST DISCOUNT STORE', paint: yellow, ink: red }, () => {
      for (const x of [-2.364, 0.431, 2.878]) {
        k.at(x, 0, -3.384, 0, () =>
          shelves(k, 2.067, '#716a57', [red, '#454749', '#8da3a6', yellow, '#364956'])
        )
      }
      k.at(0.098, 0, -2.039, 0, () => counter(k, 2.373, red, iron))
      for (const [i, x] of [-1.814, 2.528].entries())
        cyclePlinth(k, x, -0.724, i ? 0.122 : -0.137, i + 6, 0.123)
    })
    for (const x of [0.197, span - 0.194]) k.box(x, 1.766, 0.12, 0.316, 3.568, 0.229, 'paintedStock:#e9e7da')
    for (const [l, r] of [
      [0.123, door - 0.56],
      [door + 0.56, span - 0.119],
    ])
      k.box((l + r) / 2, 0.574, 0.069, r - l, 0.892, 0.041, white)
    for (const x of [1.156, span - 1.18]) {
      k.box(x, 1.751, 0.051, 0.72, 0.495, 0.026, red)
      k.box(x, 1.769, 0.067, 0.596, 0.181, 0.017, yellow)
    }
  })
}
const model: BuildingDetail = {
  id: 'w629906240',
  name: 'Wilco Motor Spares',
  aliases: ['Wilco Motorist Discount Store'],
  view: [1083.249, -1775.775, 1070.047, -1779.955, 3.242],
  wall: brick,
  roof: felt,
  eaves: 6.628,
  roofRise: 0,
  mass(k, { points }) {
    if (points.length !== 4) return false
    parade(k, points, 0, 1, 2, brick, 6.628, (w) => bay(k, w), { extension: end })
    return true
  },
}
export default model
