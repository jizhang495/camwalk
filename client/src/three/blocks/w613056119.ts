import { onPlot } from '../regional/millRoadWork'
import type { BuildingDetail } from './types'

// A separate low narrow roof in the 2019 last-return survey at the
// edge of the car park. It is partly screened in the group photo.
// The door and grey skin are inferred, as is its use for storage.
export default {
  id: 'w613056119',
  partOf: 'w613056120',
  name: 'East Barnwell Scout Centre outbuilding',
  view: [2904.9, -619.54, 2901.7, -624.5, 1.16],
  eaves: 2.11,
  roofRise: 0.13,
  wall: 'ribbedMetal:#858a87',
  roof: 'metal:#72736f',
  mass(k, site) {
    onPlot(k, site, site.points[0], site.points[1], ({ foot }) => {
      const base = foot([0, 0], [2.82, 7.04])
      const metal = 'metal:#737674'
      k.box(1.41, (2.11 + base) / 2, -3.51, 2.818, 2.11 - base, 7.02, 'ribbedMetal:#858a87')
      k.box(1.41, 2.158, -3.51, 2.9, 0.098, 7.12, metal)
      for (const x of [0.77, 2.05]) {
        k.box(x, 1.038, 0.032, 1.226, 1.962, 0.06, 'metal:#7b817e')
        k.box(x, 1.061, 0.074, 0.046, 1.889, 0.041, 'metal:#a3a39e')
      }
      for (const x of [0.084, 1.41, 2.736]) k.box(x, 1.062, 0.094, 0.055, 2.07, 0.052, metal)
    })
    return true
  },
} satisfies BuildingDetail
