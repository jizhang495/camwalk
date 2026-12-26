import { onFront, opening, wall, type Bands } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { lid } from '../regional/sixSixParts'
import type { BuildingDetail } from './types'

// Flat-roofed substation on Burleigh Place, 3.3 m high in the 1 m survey. It stood against
// Abbeygate House, which was gone by April 2026. OpenStreetMap names UK Power Networks as its
// operator. Its brick is seen in https://www.geograph.org.uk/photo/710658 (22 February 2008), on the
// left with a green louvred door. The number and size of the doors are estimates.
const brick: Bands = [
  [0.3, coat('gault:#a98a5e')],
  [99, coat('gault:#c8a674')],
]
const high = 3.3,
  green = '#33513f'

const model: BuildingDetail = {
  id: 'w921518304',
  name: 'Burleigh Place substation',
  view: [1119.2, -187.3, 1125.1, -181.6, 1.6],
  mass(k, site) {
    onFront(k, site, 2, (s) => {
      const ring = s.ring.map((p) => p),
        way = opening(2.02, 2.1, 0.06, 2.4, 0.12)
      for (const i of [0, 1, 2, 3]) {
        const p = ring[i],
          q = ring[(i + 1) % 4],
          front = i === 2
        const side = i === 3 ? [opening(3.4, 1.05, 0.06, 2.3, 0.12), opening(10.5, 1.05, 0.06, 2.3, 0.12)] : []
        wall(k, s, p, q, { tops: high, bands: brick, ops: front ? [way] : side }, (w) => {
          k.box(w / 2, high + 0.02, 0.01, w + 0.08, 0.16, 0.1, 'metal:#595d5f')
          for (const o of front ? [way] : side) {
            const leaves = front ? 2 : 1
            sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.11, '#1c1f1e')
            for (let l = 0; l < leaves; l++) {
              const wide = o.w / leaves,
                x = o.x - o.w / 2 + (l + 0.5) * wide
              for (const t of [-1, 1]) k.box(x + t * (wide / 2 - 0.04), 1.23, -0.06, 0.07, 2.26, 0.06, green)
              for (let j = 0; j < 19; j++) k.box(x, 0.2 + j * 0.118, -0.065, wide - 0.14, 0.085, 0.022, green, 0.6)
              k.box(x + (l ? -1 : 1) * (wide / 2 - 0.12), 1.15, -0.02, 0.05, 0.16, 0.05, 'metal:#a9aba9')
            }
            k.box(o.x, -0.012, -0.02, o.w + 0.1, 0.12, 0.3, '#8f8b82')
          }
          if (front) k.box(3.45, 1.6, 0.012, 0.3, 0.22, 0.012, '#d8b62f')
        })
      }
      lid(k, s, ring.map(([x, z]) => [x, z]), high + 0.02, coat('felt:#565759'))
    })
    return true
  },
}
export default model
