import { shapedGable } from './silverRoofs'
import { shop, streetWall, terraceShell, yard } from './silverShops'
import type { BuildingDetail } from './types'

const id = 'w136330927',
  red = 'brick:#d4997e'
export default {
  ...terraceShell,
  id,
  name: '18 Silver Street',
  view: [-96.838, 201.448, -94.826, 210.138, 4.944],
  eaves: 7.743,
  facade(k, face) {
    if (Math.cos(face.yaw) < -0.9) {
      streetWall(k, face, 18, red, [-1.709, 0.146, 1.996])
      shop(k, face, id, 18, 'left')
      shapedGable(k, 0.127, face.h, 5.417, red)
    } else yard(k, face, id, 18)
    return true
  },
} satisfies BuildingDetail
