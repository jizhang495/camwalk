import { yawOf } from '../roadPlan'
import { panel } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { door, gutter, hip, light, pitch } from './westRoadVillas'

// The 2013 college plan shows two roofs end to end. The taller and
// wider one stops at the Queen's Road boundary, just behind the hedge.
// https://www.cai.cam.ac.uk/sites/default/files/harvey-court-map.pdf
// https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/19/172700/262307
const gault = 'stock:#c6b699'

export default {
  id: 'w137040734',
  name: 'Iain Macpherson Building by the hedge',
  view: [-358.115, 178.949, -364.944, 180.186, 2.465],
  wall: gault,
  roof: pitch,
  eaves: 4.7,
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    k.box(0, 0.101, 0.003, w, 0.619, 0.077, 'stock:#9d8f78')
    k.box(0, h - 0.168, 0.026, w + 0.041, 0.103, 0.148, gault)
    if (x > -366) {
      // Short east end facing the road. High transoms above the hedge.
      light(k, 0, 2.086, 3.838, 2.274, 3, 3, 2)
      k.box(0, 3.972, 0.041, 2.535, 0.17, 0.107, 'stock:#b7a582')
      for (const u of [-2.3, 2.3]) panel(k, u, 1.481, 0.021, 0.354, 0.112, 'grate:#50473c')
    } else if (z < 179) {
      for (const u of [-2.822, -0.103, 2.698]) {
        light(k, u, 1.784, 3.677, 1.446, 2, 3, 2)
        k.box(u, 3.782, 0.042, 1.74, 0.135, 0.094, 'stock:#ad9e8b')
      }
      k.box(w / 2 - 0.15, 2.277, 0.07, 0.102, 4.69, 0.11, gutter)
    } else if (z > 183.5) {
      for (const u of [-1.429, 1.429]) light(k, u, 1.141, 3.687, 1.779, 3, 4, 3)
      k.box(w / 2 - 0.128, 2.285, 0.065, 0.112, 4.752, 0.112, gutter)
    } else if (w < 3) {
      door(k, 0, 0.052, 1.112, '#3e514d')
      light(k, 0, 2.371, 2.93, 1.249, 3, 1, 0)
      k.box(0, 3.064, 0.162, 1.738, 0.104, 0.456, 'metal:#737871', 0.136)
    } else {
      // Leave the narrow passage between the two footprints clear.
      for (const u of [-1.104, 1.104]) panel(k, u, 3.398, 0.029, 0.636, 0.312, 'grate:#49483d')
    }
    return true
  },
  extra(k, b, h) {
    const a = b.points[3]
    k.at(a[0], 0, a[1], yawOf(a, b.points[4]), () => {
      hip(k, -2.742, -6.457, 6.332, 0.171, h + 0.03, 5.7)
      k.box(-1.274, 4.611, -0.676, 2.64, 0.116, 1.379, '#d0c5ad')
    })
  },
} satisfies BuildingDetail
