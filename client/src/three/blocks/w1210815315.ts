import type { BuildingDetail } from './types'
import {
  cloister,
  copper,
  northRoof,
  red,
  retailShell,
  roomBay,
  shopOpenings,
  type ShopBay,
} from './dolbyCourt'

// Two western bays abutting the retained yellow Miller's Yard front.
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
// https://www.pricemyers.com/projects/mill-lane-pembroke-college-225
const level = 0.1259
const bays: ShopBay[] = [
  [-2.021, 2.856, 0],
  [1.618, 2.807, 1],
]
export default {
  id: 'w1210815315',
  name: 'Dolby Court western arcade',
  view: [-25.87, 291.87, -31.578, 273.178, 7.46],
  shopOpenings: shopOpenings([-29.83, 261.9], [-37.52, 264.07], level, bays),
  wall: red,
  roof: copper,
  roofRise: 0,
  eaves: 13.55 + level,
  facade(k, { w, z }) {
    k.at(0, level, 0, 0, () => {
      if (z > 272) cloister(k, w, [-2.969, 0.228, 3.4], 0)
      if (z < 264) {
        retailShell(k, w, bays)
        roomBay(k, -2.021, -1)
        roomBay(k, 1.618, 1)
        k.box(3.652, 4.868, 0.058, 0.105, 10.847, 0.137, 'metal:#56413b')
        k.box(3.652, 10.345, 0.087, 0.22, 0.422, 0.197, copper)
      }
    })
    return true
  },
  extra(k) {
    northRoof(k, 0, 8.11, level)
  },
} satisfies BuildingDetail
