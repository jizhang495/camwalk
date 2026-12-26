import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'
import { brick, floor, steel, storey, westPier, wolfsonEdge } from './wolfsonCourt'

export default {
  id: 'w681094140',
  name: 'Wolfson north seminar room pier',
  view: [88.14, -366.58, 88.27, -358, 5.75],
  wall: brick,
  mass(k, site) {
    wolfsonEdge(k, site, 4, 3, (w) => {
      westPier(k, w, 1, 4)
      // The north elevation has a dark drain tight to the lift lobby,
      // turning under the slab above the second projecting bay.
      const h = floor + storey * 2
      k.cyl(-w / 2 + 0.295, h / 2 + 0.188, 0.171, 0.05, 0.05, h - 0.379, steel, 8)
      for (const y of [floor, floor + storey]) k.box(-w / 2 + 0.295, y, 0.128, 0.171, 0.062, 0.177, steel)
      panel(k, -0.224, 0.753, 0.045, 1.019, 0.294, '#352f27')
      for (const j of [-1, 0, 1]) panel(k, -0.224, 0.753 + j * 0.081, 0.056, 0.964, 0.025, steel)
    })
    return true
  },
} satisfies BuildingDetail
