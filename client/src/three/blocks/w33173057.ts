import { mrcHouse, red, tiles } from '../regional/mrcChaucer'
import { site } from '../regional/places/plans/mrcChaucer'
import type { BuildingDetail } from './types'

export default {
  id: 'w33173057',
  name: 'MRC Cognition and Brain Sciences Unit',
  aliases: ['MRC CBU', 'Medical Research Council Cognition and Brain Sciences Unit'],
  view: [142.56, 1253.461, 125.196, 1263.87, 2.617],
  wall: red,
  roof: tiles,
  eaves: 7.151,
  roofRise: 4.322,
  mass(k) {
    k.at(site.origin[0], -0.143, site.origin[1], site.yaw, () => mrcHouse(k))
    return true
  },
} satisfies BuildingDetail
