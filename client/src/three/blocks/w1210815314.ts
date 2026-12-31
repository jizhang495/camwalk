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

// Fred Howarth, completed Mill Lane elevation and court, and Haworth
// Tompkins' ground-floor plan. The former plot division is a party wall.
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
// https://www.pem.cam.ac.uk/college/news/dolby-quarter-new-era-pembroke-college
const level = 0.0031
const bays: ShopBay[] = [
  [-3.487, 2.872, 1],
  [0, 2.848, 0],
  [3.514, 2.809, -1],
]
export default {
  id: 'w1210815314',
  name: 'Dolby Court north cloister',
  view: [-16.14, 290.56, -21.801, 270.327, 7.5],
  shopOpenings: shopOpenings([-19.77, 258.99], [-29.83, 261.9], level, bays),
  wall: red,
  roof: copper,
  roofRise: 0,
  eaves: 13.55 + level,
  facade(k, { w, z }) {
    k.at(0, level, 0, 0, () => {
      if (z > 269) cloister(k, w, [-3.442, 0.02, 3.563], -1)
      if (z < 262) {
        retailShell(k, w, bays)
        roomBay(k, -3.487, 1)
        roomBay(k, 0, -1)
        roomBay(k, 3.514, 1)
      }
    })
    return true
  },
  extra(k) {
    northRoof(k, 8.11, 18.79, level)
  },
} satisfies BuildingDetail
