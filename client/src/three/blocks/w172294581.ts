import { board } from '../regional/cherryParadeRooms'
import { pastryCase } from '../regional/hillsShopRooms'
import { shelves } from '../regional/shopProps'
import { yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Balzano's Delicatessen, 204 Cherry Hinton Road. The display opening
// and upper bay belong to w766248716. Preserve the enclosed storage range.
// https://www.geograph.org.uk/photo/7720955
// https://indiecambridge.com/indies/balzanos-deli-and-cafe/
const blue = 'enamel:#2e3e60'
const pale = '#f5efe2'

export default {
  id: 'w172294581',
  name: "Balzano's Delicatessen",
  view: [2016.38, 1822.87, 2015.9, 1830.63, 2.68],
  extra(k, { points: p }) {
    const [a, b] = [p[2], p[3]]
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      lining(k, 5.115, 2.756, 3.85, '#e2d6bf', '#926f54')
      k.at(-0.89, 0, -1.743, 0, () => pastryCase(k, 2.428, 'tarts'))
      k.at(1.073, 0, -1.743, 0, () => counter(k, 1.481, '#80563d', '#e8dcc3'))
      k.at(-0.3, 0, -3.573, 0, () =>
        shelves(k, 3.948, '#845534', ['#778442', '#a95f43', '#b89656', '#ded5a9'], 4)
      )

      k.at(2.316, 0, -1.17, -Math.PI / 2, () =>
        shelves(k, 1.836, '#825033', ['#ac5332', '#b8954d', '#766b37', '#d9be89'], 4)
      )

      // A pair of broad display panes and the closed door to their right.
      const foot = '#30354c'
      panel(k, 0, 1.374, 0.006, 5.14, 2.718, 'plateGlass:#b8c6ca')
      k.box(0, 0.085, 0, 5.18, 0.226, 0.184, foot)
      k.box(-0.754, 0.292, 0.013, 3.63, 0.586, 0.142, blue)
      k.box(-0.754, 0.571, 0.098, 3.644, 0.076, 0.135, pale)
      for (const x of [-2.56, -0.738, 1.084, 2.514]) k.box(x, 1.336, 0.034, 0.127, 2.75, 0.176, blue)
      k.box(0, 2.256, 0.062, 5.164, 0.073, 0.114, blue)
      k.box(1.794, 0.233, 0.057, 1.369, 0.465, 0.096, blue)
      k.box(1.211, 1.081, 0.133, 0.038, 0.429, 0.081, 'metal:#ab9066')
      k.box(0, 2.913, 0.106, 5.338, 0.547, 0.278, blue)
      k.box(0, 3.209, 0.127, 5.381, 0.076, 0.362, foot)
      k.sign(0, 2.928, 0.257, 2.838, 0.376, "Balzano's", 'transparent', pale, 0, {
        font: 'Georgia,serif',
        weight: 600,
      })
      board(k, -2.504, 3.348, 0.612, ['CAFFÈ'], '#ad3526', pale)

      // Carry the blue boarding around both splays of the oriel in w766248716.
      k.at(-0.425, 0, 0, 0, () => {
        for (const [y, h] of [
          [3.609, 0.818],
          [5.969, 0.806],
        ]) {
          k.box(0, y, 0.587, 1.859, h, 0.044, blue)
          for (const s of [-1, 1])
            k.at(1.215 * s, y, 0.29, s * Math.atan2(0.58, 0.6), () => {
              k.box(0, 0, 0.015, 0.854, h, 0.044, blue)
            })
        }
      })
    })
  },
} satisfies BuildingDetail
