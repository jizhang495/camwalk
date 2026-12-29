import type { BuildingDetail } from './types'
import { displayCase, glazedEntrance } from './shopDisplays'
import { numberPlate, range } from '../regional/histonParts'
import { parapet, shopCasements } from '../regional/histonShops'
import { glazed, stack, threshold } from '../regional/placeParts'

// Windsor Road and Histon Road meet at a splayed corner. The OSM charity
// shop is opposite the older parade. Keep the EA 2022 flat roof at 6.2 m
// behind the coping. The Histon front and splay follow the March 2024
// photo. The return, stack depths and contents of the cases are estimates.
// https://www.geograph.org.uk/photo/7728939
// https://www.volunteercambs.org.uk/o/EACH-East-Anglias-Childrens-Hospices/activities/Charity-Shop-Retail-Volunteer---EACH-Histon-Road/130992
// https://democracy.cambridge.gov.uk/documents/s12502/12-0321-FUL%20190%20Histon%20Rd.pdf#page=10
const cream = 'render:#cbbdaa',
  steel = 'metal:#606065',
  trim = 'enamel:#37343b',
  stackBrick = 'brick:#967571:#726458:0.56'
const model: BuildingDetail = {
  id: 'w136275689',
  name: '171–173 Histon Road',
  tenantUnverified: true,
  view: [-400.4, -1777.7, -413.2, -1779, 3],
  eaves: 6.2,
  roofRise: 0,
  wall: cream,
  roof: 'metal:#62615e',
  mass(k, site) {
    range(k, site, site.points, 0, 6.2, cream, 'metal:#62615e', (face, i) => {
      const { w } = face
      parapet(k, w, 6.2, cream)
      if (i > 2) return
      if (i === 0) {
        shopCasements(k, w, 6.2, cream, [2.04, 4.91, 7.03, 9.04], 2)
        for (const u of [3.93, 7.98]) {
          k.box(u - w / 2, 5.9, 0.146, 0.276, 0.162, 0.057, '#b3a38d')
          k.box(u - w / 2, 5.9, 0.177, 0.218, 0.104, 0.015, 'grate:#625b53')
        }
        stack(k, 0.54 - w / 2, -1.24, 6.18, 7.88, stackBrick, 1)
        stack(k, 2.8 - w / 2, -2.65, 6.18, 7.57, stackBrick, 1)
        stack(k, w / 2 + 0.91, -1.44, 6.18, 7.83, stackBrick, 2)
      } else if (i === 1) {
        shopCasements(k, w, 6.2, cream, [1.82], 2)
      } else {
        for (let j = 0; j < 3; j++)
          glazed(k, w * ((j - 1) / 3), 4.24, j === 1 ? 2.18 : 1.83, 1.51, {
            lights: 3,
            transom: 0.72,
            frame: '#eeeee5',
            sill: cream,
          })
      }
      if (i < 2) for (const s of [-1, 1]) k.box(s * (w / 2 - 0.038), 5, 0.036, 0.213, 3.04, 0.247, cream)
      k.box(0, 3.66, 0.097, w + 0.103, 0.266, 0.34, cream)
      k.box(0, 3.695, 0.192, w + 0.131, 0.058, 0.336, 'metal:#a59278')
      k.box(0, 3.515, 0.136, w + 0.123, 0.085, 0.365, steel)
      k.box(0, 3.113, 0.133, w + 0.116, 0.746, 0.31, trim)
      k.box(0, 3.155, 0.291, w + 0.119, 0.507, 0.051, i === 1 ? '#655078' : '#ac3a1d')
      k.box(0, 2.727, 0.165, w + 0.146, 0.086, 0.379, 'metal:#b6ac9d')
      if (i === 0)
        k.sign(
          0.78,
          3.155,
          0.335,
          5.35,
          0.437,
          'East Anglia’s Children’s Hospices',
          'transparent',
          '#fff8ee',
          0,
          { font: 'Arial,sans-serif', height: 0.83, weight: 600 }
        )
      if (i === 1) {
        const y = threshold(k, site, face, 0)
        k.at(0, y, 0, 0, () => glazedEntrance(k, 2.26, 2.71 - y, steel, true))
        for (const s of [-1, 1]) {
          k.box(s * 1.3, 1.31, 0.133, 0.317, 2.86, 0.288, trim)
          k.box(s * 1.3, 0.21, 0.146, 0.361, 0.473, 0.326, cream)
        }
        numberPlate(k, 0, 3.13, 0.331, '171–173')
        return
      }
      // The charity shop windows wrap round the entrance. Leave a solid
      // bay and a separate upper-floor access at the far end of Windsor.
      const span = i === 0 ? w - 1.01 : w - 3.11
      const centre = i === 0 ? 0 : -1.05
      for (const side of [-1, 1]) {
        const x = centre + (side * span) / 4
        const y = threshold(k, site, face, x)
        k.at(x, y, 0, 0, () => {
          displayCase(
            k,
            span / 2 - 0.095,
            2.71 - y,
            trim,
            i === 0 ? (side > 0 ? 'fashion' : 'folds') : side > 0 ? 'prints' : 'home',
            side + 2
          )
          // Two coloured notices sit inside the case, clear of the
          // glazing. The applied letters are legible only on the left.
          if (i === 0 && side < 0) {
            const u = -1.418
            k.box(u, 1.295, 0.28, 1.235, 1.145, 0.012, '#623f72')
            k.box(u, 1.125, 0.289, 1.22, 0.772, 0.005, '#b86640')
            k.sign(u, 1.683, 0.294, 0.673, 0.28, 'each', 'transparent', '#fcf5ec', 0, {
              font: 'Arial,sans-serif',
              height: 0.94,
            })
            for (const s of [-1, 1]) k.box(u + s * 0.48, 2.078, 0.28, 0.012, 0.43, 0.012, steel)
          } else if (i === 0) {
            k.box(0.963, 1.166, 0.28, 0.437, 1.158, 0.014, '#83333b')
            k.box(0.963, 2.019, 0.28, 0.012, 0.566, 0.012, steel)
          }
        })
      }
      for (const s of [-1, 0, 1]) k.box(centre + (s * span) / 2, 1.32, 0.131, 0.13, 2.82, 0.358, steel)
      if (i === 2) {
        const x = w / 2 - 1.46
        k.at(x, threshold(k, site, face, x), 0, 0, () => glazedEntrance(k, 1.06, 2.26, steel, false))
      }
    })
    return true
  },
}
export default model
