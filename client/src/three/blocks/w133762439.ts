import { sheet, type P3 } from '../regional/placeParts'
import { strip } from '../regional/wallFrame'
import { yardWalls } from './grangeYard'
import type { BuildingDetail } from './types'

// Closest to the library service road. Historic England's 2019 location
// plan labels a substation here. The survey has no reliable roof return.
const eaves = 2.34
const wall = 'brick:#b99481',
  roof = 'matte:#636866'
export default {
  id: 'w133762439',
  name: 'Small enclosure beside the University Library west drive',
  partOf: 'r1950099',
  view: [-718.92, -113.386, -723.86, -117.6, 1.28],
  eaves,
  roofRise: 0,
  wall,
  roof,
  mass(k, site) {
    yardWalls(
      k,
      site,
      eaves,
      wall,
      {
        0: [{ kind: 'vent', x: -0.64, sill: 1.54, w: 1.18, h: 0.44 }],
        1: [{ kind: 'steel', x: 0.24, w: 2.25, h: 2.03, paint: 'enamel:#485a53' }],
        2: [{ kind: 'vent', x: -0.22, sill: 0.39, w: 1.5, h: 0.47 }],
        3: [{ kind: 'vent', x: 0, sill: 1.46, w: 1.32, h: 0.49 }],
      },
      []
    )
    const cap = site.points.map(([x, z]): P3 => [x, eaves, z])
    sheet(k, cap, roof)
    cap.forEach((a, i) => strip(k, a, cap[(i + 1) % cap.length], 0.149, 0.198, 'stone:#aea994'))
    return true
  },
} satisfies BuildingDetail
