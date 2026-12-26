import { face } from '../regional/barnabasChurch'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// No. 54, south of High Street by Union Lane. The shell and rear wings
// are in w165410754. The council records sash bars surviving on this pub.
// https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=17
// Cream walls, central black entrance and paired lanterns after reopening.
// https://www.miltonbrewery.co.uk/pages/haymakers-chesterton-opens/
// https://camra.org.uk/pubs/haymakers-cambridge-131508
const black = '#232325'
const chalk = '#f4efe2'
const model: BuildingDetail = {
  id: 'w131306510',
  name: 'The Haymakers',
  aliases: ['Haymakers, Chesterton'],
  view: [1495.18, -1504.72, 1498.38, -1504.3, 2.29],
  extra(k, building) {
    face(k, building.points[9], building.points[10], (w) => {
      const mid = w / 2
      k.box(mid, 0.19, 0.024, w, 0.38, 0.064, '#3e3e3b')
      for (const offset of [-3.2, 0, 3.2]) {
        const x = mid + offset
        sashWindow(k, x, 4.04, 0.018, 1.19, 1.44, 3, chalk)
        k.box(x, 3.266, 0.085, 1.33, 0.096, 0.21, '#d4c9ae')
        if (!offset) continue
        sashWindow(k, x, 1.55, 0.018, 1.56, 1.83, 3, chalk)
        k.box(x, 0.57, 0.088, 1.73, 0.127, 0.23, '#d4c9ae')
      }

      // Painted timber cheeks, a glazed top light and low fielded panels.
      k.box(mid, 1.286, 0.072, 1.59, 2.57, 0.16, black)
      k.box(mid, 2.34, 0.156, 1.25, 0.29, 0.035, 'glass:#415055')
      for (const dir of [-1, 1]) {
        k.box(mid + dir * 0.71, 1.22, 0.18, 0.106, 2.44, 0.092, '#383737')
        const u = mid + dir * 0.323
        k.box(u, 1.535, 0.166, 0.514, 1.01, 0.044, 'glass:#363a3b')
        k.box(u, 1.534, 0.2, 0.51, 0.042, 0.028, black)
        k.box(u, 0.546, 0.171, 0.495, 0.644, 0.056, '#3d3c3a')
        k.box(u, 0.546, 0.205, 0.414, 0.54, 0.027, black)

        const lamp = mid + dir * 1.34
        k.box(lamp, 2.31, 0.184, 0.057, 0.062, 0.375, black)
        k.box(lamp, 2.064, 0.328, 0.213, 0.355, 0.211, '#e9d6a6')
        for (const dy of [-0.202, 0.202]) k.box(lamp, 2.064 + dy, 0.328, 0.29, 0.057, 0.278, black)
        for (const dx of [-0.109, 0.109]) k.box(lamp + dx, 2.064, 0.432, 0.026, 0.37, 0.032, black)
      }
      k.box(mid + 0.51, 1.01, 0.213, 0.057, 0.23, 0.061, '#b2985f')
      k.box(mid, 2.835, 0.094, 4.8, 0.614, 0.179, black)
      k.sign(mid, 2.835, 0.192, 4.61, 0.524, 'THE HAYMAKERS', black, chalk, 0, {
        font: 'Georgia',
        weight: 700,
        tracking: 0.07,
      })
      k.box(mid, 3.153, 0.112, 4.96, 0.065, 0.243, '#383636')
      k.sign(0.93, 2.53, 0.031, 1.48, 0.267, 'HIGH STREET', chalk, black, 0, { border: true, weight: 700 })
    })
  },
}
export default model
