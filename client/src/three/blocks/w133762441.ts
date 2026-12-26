import { campusRoof } from './academicRange'
import { yardWalls } from './grangeYard'
import type { BuildingDetail } from './types'

// The lower and more squarely aligned roof. The middle rows of the EA
// composite climb about 0.3 m per metre towards the east–west ridge.
const eaves = 2.31,
  roofRise = 0.76
const wall = 'brick:#c59b82'
export default {
  id: 'w133762441',
  name: 'Low gabled building by the University Library west car park',
  partOf: 'r1950099',
  view: [-744.638, -119.661, -736.39, -120.103, 1.52],
  eaves,
  roofRise,
  wall,
  roof: 'metal:#aeaead',
  mass(k, site) {
    yardWalls(
      k,
      site,
      eaves,
      wall,
      {
        0: [{ kind: 'light', x: 0.35, sill: 1.44, w: 2.03, h: 0.53 }],
        1: [{ kind: 'vent', x: -0.79, sill: 1.49, w: 0.85, h: 0.38 }],
        3: [{ kind: 'pair', x: 0.24, w: 2.65, h: 2.02, paint: '#596b65' }],
      },
      [0, 2]
    )
    campusRoof(k, site.points, wall, eaves, eaves + roofRise, 0.5)
    return true
  },
} satisfies BuildingDetail
