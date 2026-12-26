import { yawOf } from '../roadPlan'
import { panel, trim } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { door, gutter, hip, light, pitch } from './westRoadVillas'

// West end of the Iain Macpherson range. The two surveyed solids are
// separate. The site plans show the smaller hip meeting the longer roof
// above them, with the door at the west end facing the cycle parking.
// https://www.cai.cam.ac.uk/sites/default/files/harvey-court-map.pdf
// https://www.cai.cam.ac.uk/sites/default/files/Caius_Meetings_Brochure_2026-27.pdf#page=15
const buff = 'stock:#c6b699',
  stone = 'stone:#c5b99e'

export default {
  id: 'w137040730',
  name: 'Macpherson west entrance',
  view: [-384.756, 183.304, -379.226, 182.304, 2.231],
  wall: buff,
  roof: pitch,
  eaves: 4.32,
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    k.box(0, 0.082, 0.017, w, 0.626, 0.064, 'stock:#9d8f78')
    k.box(0, h - 0.14, 0.051, w + 0.076, 0.119, 0.174, buff)
    if (x < -378) {
      door(k, 0, 0.096, 1.247, '#3e514d')
      light(k, 0, 2.429, 3.093, 1.384, 3, 1, 0)
      for (const side of [-1, 1]) {
        k.box(0.792 * side, 1.573, 0.064, 0.132, 3.03, 0.166, trim)
        k.box(side * 0.793, 3.082, 0.134, 0.196, 0.185, 0.351, stone)
      }
      k.box(0, 3.247, 0.217, 2.043, 0.169, 0.611, stone)
      k.box(0, 3.368, 0.204, 2.154, 0.076, 0.712, 'metal:#737871', 0.057)
      k.box(-1.842, 2.017, 0.068, 0.099, 4.349, 0.104, gutter)
    } else if (z > 183) {
      for (const u of [-0.883, 0.883]) {
        light(k, u, 1.371, 3.359, 1.29, 2, 3, 2)
        k.box(u, 3.466, 0.052, 1.489, 0.142, 0.122, 'stock:#ad9e8b')
      }
      k.box(w / 2 - 0.179, 2.017, 0.068, 0.096, 4.343, 0.102, gutter)
    } else if (z < 181) {
      light(k, 0.164, 2.381, 3.453, 2.219, 3, 2, 1)
      k.box(0.164, 3.575, 0.031, 2.411, 0.151, 0.111, 'stock:#b6a386')
    } else {
      // The passage is only 1.25 m wide. Its facing wall is blind.
      panel(k, 0, 3.259, 0.027, 0.679, 0.31, 'grate:#49483d')
    }
    return true
  },
  extra(k, b, h) {
    const a = b.points[2]
    k.at(a[0], 0, a[1], yawOf(a, b.points[1]), () => {
      hip(k, -0.176, -4.383, 6.821, 0.157, h + 0.022, 5.183)
    })
  },
} satisfies BuildingDetail
