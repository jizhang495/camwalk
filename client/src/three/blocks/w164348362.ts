import type { BuildingDetail } from './types'
import { panel } from '../wallPanel'
import { reveal } from '../regional/westCambridgeLabs'
import { apartments, endLights, entry, felt, forsterRange, roofHead } from './forsterCourt'

// Four levels above the high side of the site. The gallery on the angled
// eastern end follows the private north–south path across the entrance.
// https://www.cambridge2000.com/cambridge2000/html/2004/PA1016620.html
const eaves = 12.2,
  wall = 'metal:#8b96a2'

export default {
  id: 'w164348362',
  name: 'Forster Court, north range',
  partOf: 'w164348339',
  view: [-1914.569, -614.259, -1918.657, -579.84, 5.355],
  eaves,
  roofRise: 0,
  wall,
  roof: felt,
  mass(k, site) {
    return forsterRange(k, site, eaves, 0.33, wall, (face, edge) => {
      if (edge === 5 || edge === 7) {
        if (edge === 5) {
          roofHead(k, eaves, 7.64, 2.18, 2.32, 2.22, 1.08)
          roofHead(k, eaves, -0.2, 10.38, 3.14, 2.17, 0.79)
        }
        apartments(
          k,
          face,
          [-17.41, -10.72, -3.43, 3.43, 10.72, 17.41],
          edge === 5 ? 0 : 5,
          edge === 7 ? 2 : undefined
        )
        if (edge === 7) {
          // The entrance faces the north end of the footway across the lawn.
          // https://docs.planning.org.uk/20250911/179/T29OQ3DXK1I00/2pryx5dt98mm2eyo.pdf#page=5
          const step = face.step(-4.75)
          entry(k, -4.75, step)
          reveal(k, -2.05, step + 1.29, 0.032, 2.47, 2.14, 0.091, 'metal:#434e59', 'glass:#4b6473')
          k.box(-2.05, step + 1.29, 0.082, 0.071, 2.13, 0.095, 'metal:#434e59')
          k.box(-3.4, step + 2.55, 0.248, 5.75, 0.118, 0.569, 'metal:#a5b1b8')
        }
      } else if (edge === 6) {
        endLights(k, face, 1)
      } else if (edge === 2) {
        const bottom = face.step(0) + 0.17,
          top = eaves - 0.52
        k.box(0, (bottom + top) / 2, 0.021, 5.36, top - bottom, 0.073, 'glass:#475e75')
        for (let i = -2; i <= 2; i++)
          k.box(i * 1.295, (bottom + top) / 2, 0.091, 0.092, top - bottom, 0.1, 'metal:#343c44')
        for (let j = 1; j <= 4; j++) {
          const y = face.foot + j * face.pitch - 0.15
          panel(k, 0, y, 0.072, 5.31, 0.22, 'metal:#829db0')
        }
      } else if (edge === 1 || edge === 3) {
        // Keep the private entrances closed on the existing solid outline.
        const x = edge === 1 ? 0.32 : -0.32
        entry(k, x, face.step(x))
        for (let i = 1; i < 4; i++)
          reveal(
            k,
            x,
            face.foot + i * face.pitch + 1.31,
            0.022,
            1.79,
            2.21,
            0.11,
            'metal:#455262',
            'glass:#506777'
          )
      } else {
        const width = edge === 0 ? 1.58 : 0.65
        for (let i = 0; i < 4; i++)
          reveal(
            k,
            0,
            face.foot + i * face.pitch + 1.61,
            0.024,
            width,
            1.37,
            0.084,
            'metal:#414951',
            'glass:#657589'
          )
      }
    })
  },
} satisfies BuildingDetail
