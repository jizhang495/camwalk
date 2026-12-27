import type { BuildingDetail } from './types'
import { luardVilla, slate } from './luardGables'

const eaves = 6.8
const wall = 'stock:#d6c09e'
export default {
  id: 'w178352217',
  name: 'Hills Road gables from the Luard Road corner',
  partOf: 'w178352219',
  view: [1465.3, 2188.5, 1447.5, 2183.45, 3.9],
  eaves,
  roofRise: 2.5,
  wall,
  roof: slate,
  mass(k, site) {
    return luardVilla(k, site, -1, wall, eaves)
  },
} satisfies BuildingDetail
