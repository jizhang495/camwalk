import { shapedGable } from './silverRoofs'
import { shop, streetWall, terraceShell, yard } from './silverShops'
import type { BuildingDetail } from './types'

const id = 'w136330932',
  red = 'brick:#ca8e73'
export default {
  ...terraceShell,
  id,
  name: '21 Silver Street',
  view: [-76.35, 194.865, -73.669, 204.748, 4.976],
  eaves: 7.447,
  facade(k, face) {
    const { w, h, yaw } = face
    if (Math.cos(yaw) < -0.9) {
      streetWall(k, face, 21, red, [-1.856, -0.021, 1.832])
      shop(k, face, id, 21, 'pair')
      shapedGable(k, 0.056, h, 5.287, red)
      // Cylindrical wall light beside the first dark laboratory oriel.
      const x = -w / 2 + 0.556
      k.box(x, h - 2.061, 0.14, 0.117, 1.865, 0.191, 'metal:#423936')
      k.cyl(x, h - 2.064, 0.303, 0.193, 0.193, 1.517, '#ece3cf')
      for (const y of [h - 2.863, h - 1.264]) k.cyl(x, y, 0.303, 0.223, 0.223, 0.085, 'metal:#443932')
    } else if (Math.sin(yaw) < -0.9) {
      // No.20 stops part way along this wall. Glaze the exposed return only.
      k.at(w / 2 - 1.363, 0, 0, 0, () => yard(k, { ...face, w: 2.726 }, id, 21))
    } else yard(k, face, id, 21)
    return true
  },
} satisfies BuildingDetail
