import { walls } from '../regional/placeParts'
import { cladding, deliveries, retailRoof, waveFront, waveReturn } from './henleyPark'
import type { BuildingDetail } from './types'

const eaves = 8.2
const rise = 1.1

// The sign changed more than once. B&M gives a January 2027 opening,
// after this study. Keep the glazed shell and the shared canopy visible.
export default {
  id: 'w3875491',
  name: 'Cambridge Retail Park, Unit 8',
  tenantUnverified: true,
  view: [1948.645, -611.446, 1965.456, -604.577, 3.69],
  eaves,
  roofRise: rise,
  mass(k, site) {
    retailRoof(k, site, eaves, rise, [1974.8, -600.9], [2021.6, -584.8], [0, 1, 2])
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      if (i === 5) waveFront(k, site, face, base, -1)
      else if (i === 4) waveReturn(k, w, base, 1)
      else if (i === 3) {
        cladding(k, w, 9.36, base)
        k.box(0, 5.92, 0.44, w, 0.17, 1.11, 'metal:#5a6469')
      } else if (i === 0) deliveries(k, site, face, base, [-5.87], 3.36)
      else if (i === 1) cladding(k, w, eaves, base)
      else k.box(0, (base + eaves) / 2, -0.094, w + 0.016, eaves - base, 0.188, 'metal:#98a1a4')
    })
    return true
  },
} satisfies BuildingDetail
