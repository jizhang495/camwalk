import { dormer } from './silverRoofs'
import { shop, streetWall, terraceShell, yard } from './silverShops'
import type { BuildingDetail } from './types'

const id = 'w136330926'
export default {
  ...terraceShell,
  id,
  name: '17 Silver Street',
  view: [-104.039, 203.173, -101.901, 211.833, 4.69],
  eaves: 7.621,
  facade(k, face) {
    if (Math.cos(face.yaw) < -0.9) {
      streetWall(k, face, 17, 'brick:#d1987e', [-2.037, -0.101, 1.854])
      shop(k, face, id, 17, 'right')
      dormer(k, -0.133, face.h, true)
    } else yard(k, face, id, 17)
    return true
  },
} satisfies BuildingDetail
