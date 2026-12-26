import type { BuildingDetail } from './types'
import { walls } from '../regional/placeParts'

// Central entrance to a combined row of houses. Keep the portico light
// enough for the pilasters and the entrance behind it to remain visible.
// The tall bays, attic gables and chimney groups are in w148815866.
// https://greatercambridgeplanning-uat.azurewebsites.net/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=28
const stone = 'stone:#e2d3b9'
const dark = '#3a3029'
const metal = 'metal:#4f473c'
const model: BuildingDetail = {
  id: 'w148815859',
  name: 'Arundel House Hotel',
  view: [136, -988.8, 132.85, -997.6, 5.47],
  extra(k, site, h) {
    walls(k, site, h, ({ w }, _, i) => {
      if (i !== 1) return
      // Stone keys below the six gables pick up the horizontal courses
      // of the adjoining terrace. Omit the crests on the roof behind it.
      for (const side of [-1, 1]) {
        for (const n of [3, 6, 9]) {
          const x = (side * w * n) / 21
          for (const u of [x - 1.55, x + 1.55]) {
            k.box(u, 6.15, 0.069, 0.167, 11.58, 0.186, stone)
            for (const y of [3.89, 8.04, 11.77]) k.box(u, y, 0.098, 0.276, 0.236, 0.256, stone)
          }
          k.box(x, h + 0.06, 0.162, 3.42, 0.18, 0.347, stone)
        }
        const u = side * 1.23
        k.box(u, 1.51, 0.104, 0.32, 3.21, 0.27, stone)
        k.box(u, 0.285, 0.147, 0.484, 0.63, 0.34, stone)
        k.box(u, 2.94, 0.153, 0.51, 0.274, 0.37, stone)
        k.box(u, 2.58, 0.39, 0.052, 0.079, 0.46, metal)
        k.cyl(u, 2.375, 0.54, 0.145, 0.102, 0.352, '#f4d899', 6)
        k.cyl(u, 2.59, 0.54, 0.027, 0.209, 0.119, metal, 6)
        k.cyl(u, 2.18, 0.54, 0.118, 0.045, 0.091, metal, 6)
        k.box(side * 2.13, 3.34, 0.714, 0.057, 0.068, 1.74, metal, -0.573)
      }
      k.box(0, 3.11, 0.728, 4.92, 0.114, 1.56, 'glass:#526160', 0.095)
      for (const u of [-2.42, -1.21, 0, 1.21, 2.42]) k.box(u, 3.13, 0.734, 0.063, 0.126, 1.62, metal, 0.095)
      k.box(0, 2.967, 1.52, 4.94, 0.466, 0.119, dark)
      k.sign(0, 2.967, 1.585, 4.86, 0.415, 'ARUNDEL HOUSE HOTEL', dark, '#f0dbab', 0, {
        font: 'Georgia',
        tracking: 0.048,
      })
    })
  },
}
export default model
