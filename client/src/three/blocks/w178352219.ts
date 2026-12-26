import type { BuildingDetail } from './types'
import { luardVilla, slate } from './luardGables'

// Match the southern half across the 52 mm foundation change.
const eaves = 6.852
const wall = 'stock:#dec9a6'
export default {
  id: 'w178352219',
  name: 'Hills Road gables opposite Cavendish Avenue',
  view: [1459.9, 2174.4, 1446.3, 2178.7, 4.3],
  eaves,
  roofRise: 2.5,
  wall,
  roof: slate,
  mass(k, site) {
    return luardVilla(k, site, 1, wall, eaves)
  },
} satisfies BuildingDetail
