import { dormer } from './silverRoofs'
import { shop, streetWall, terraceShell, yard } from './silverShops'
import type { BuildingDetail } from './types'

const id = 'w136330930'
export default {
  ...terraceShell,
  id,
  name: '19 Silver Street',
  view: [-89.906, 199.675, -87.529, 208.273, 4.81],
  eaves: 7.599,
  facade(k, face) {
    if (Math.cos(face.yaw) < -0.9) {
      streetWall(k, face, 19, 'brick:#cf977d', [-2.335, -0.271, 1.829])
      shop(k, face, id, 19, 'right')
      dormer(k, -0.24, face.h, true)
      // Entry bell and small brass plate on the left jamb of No.19.
      const x = face.w / 2 - 1.823
      k.box(x, 1.613, 0.199, 0.201, 0.294, 0.043, 'metal:#b49a70')
      k.cyl(x, 1.556, 0.228, 0.031, 0.031, 0.027, '#484640', 8, Math.PI / 2)
    } else yard(k, face, id, 19)
    return true
  },
} satisfies BuildingDetail
