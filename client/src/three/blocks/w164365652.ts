import type { BuildingDetail } from './types'
import { felt, labRoof, labWalls, louvres, serviceDoor } from './whittleWalls'

// The low block in front of the silver inlet, seen looking east in May 2022.
// https://www.geograph.org.uk/photo/7720686
const eaves = 3.9
const wall = 'stock:#e4ba8b'

export default {
  id: 'w164365652',
  name: 'Whittle Laboratory yard building',
  partOf: 'r2192012',
  view: [-1718.36, -894.935, -1717.594, -903.16, 1.755],
  eaves,
  roofRise: 0,
  wall,
  roof: felt,
  mass(k, site) {
    const [a, b, c, d] = site.points
    labRoof(k, site.points, eaves)
    const face = labWalls(k, site, eaves, wall)
    face(c, d)
    face(d, a, (front) => {
      serviceDoor(front, -2.24, 1.53, 2.65, 'enamel:#dcc8a9')
      serviceDoor(front, 3.24, 0.99, 2.45, 'enamel:#cfb99c')
      for (const x of [-2.24, 3.24]) {
        k.box(x, 2.891, 0.059, 0.41, 0.145, 0.129, 'metal:#5e5849')
        k.box(x, 2.858, 0.134, 0.342, 0.073, 0.032, '#ebe7d4')
      }
    })
    face(a, b, () => louvres(k, 0.52, 2.82, 0.023, 1.88, 0.7, 6))
    face(b, c, ({ grade }) => {
      const y = grade(-3.78)
      k.cyl(-3.78, (y + eaves) / 2, 0.076, 0.057, 0.057, eaves - y, 'metal:#565754', 8)
      k.box(-3.78, 3.79, 0.068, 0.234, 0.218, 0.159, 'metal:#474947')
      louvres(k, 1.91, 1.03, 0.022, 1.17, 0.62, 5)
    })
    return true
  },
} satisfies BuildingDetail
