import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'
import { floor, shadow, steel, storey, wolfsonEdge } from './wolfsonCourt'

export default {
  id: 'w166139314',
  name: 'Wolfson Building south entrance screen',
  view: [100.866, -331.914, 98.155, -339.717, 3.916],
  wall: steel,
  mass(k, site) {
    // The mapped layer -1 polygon is a recess within w135558509. Its
    // inner nodes BB010-A/B give the spacing of the secondary entrances.
    // Close the screen at the collision edge below the suspended room.
    wolfsonEdge(k, site, 0, 5, (w) => {
      const h = floor + storey - 0.27
      k.box(0, h / 2, -0.179, w - 0.115, h, 0.053, shadow)
      k.box(0, 0.423, -0.028, w - 0.088, 0.265, 0.319, 'portland:#8f8779')
      for (const x of [-1.661, 1.672]) {
        const hand = Math.sign(x)
        k.box(x, 1.693, -0.121, 1.317, 2.568, 0.084, steel)
        panel(k, x, 1.733, -0.067, 1.17, 2.219, 'glass:#263541')
        k.box(x + hand * 0.753, 1.721, -0.089, 0.16, 2.535, 0.138, '#805735')
        k.box(x - hand * 0.47, 1.634, -0.016, 0.045, 0.471, 0.051, 'metal:#bba174')
        for (const y of [1.43, 1.842]) k.box(x - hand * 0.47, y, -0.043, 0.041, 0.039, 0.085, steel)
        panel(k, x, 0.719, -0.045, 1.146, 0.168, steel)
        k.box(x, 2.863, -0.084, 0.625, 0.069, 0.112, '#4f4e46')
        k.box(x, 3.753, -0.125, 1.68, 1.343, 0.074, 'glass:#304153')
      }
      k.box(0, 2.037, -0.125, 1.939, 3.877, 0.083, 'glass:#28363e')
      k.box(0, 2.988, -0.061, w - 0.136, 0.125, 0.133, steel)
      k.box(0, 3.753, -0.063, 1.618, 1.324, 0.074, 'glass:#34424d')
      k.box(0, 1.885, -0.053, 0.107, 2.764, 0.085, steel)
      k.box(0, 4.517, -0.04, w - 0.112, 0.222, 0.195, steel)
    })
    return true
  },
} satisfies BuildingDetail
