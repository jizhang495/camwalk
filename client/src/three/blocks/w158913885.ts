import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  attic,
  clay,
  drain,
  gate,
  hallAxis,
  hallEave,
  hallLight,
  hallRoof,
  iron,
  lantern,
  lights,
  merlons,
  ochre,
  pale,
  red,
  shrine,
  sides,
  slip,
  turret,
  worn,
} from './johnsOldCourts'
import type { BuildingDetail } from './types'

// The Hall screens are one bay into this footprint. The path w172393493
// marks the door on First Court, w158914060 the end in Second Court.
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_first_court_01.JPG
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_first_court_02.JPG
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_second_court_02.JPG
function screens(k: Kit, level: number) {
  const x = -1.225
  gate(k, x, k.scope === 'district' ? k.ground(x, 0.227) - level : 0, 1.823, 3.231)
  shrine(k, x, 7.928)
  // The broken pediment over the Foundress and the small traceried
  // panels and finials at the head of the Tudor doorway.
  for (const s of sides) {
    k.box(x + s * 0.638, 10.394, 0.131, 0.886, 0.133, 0.312, worn, 0, 0, -s * 0.45)
    k.box(x + s * 1.016, 3.544, 0.128, 0.117, 1.438, 0.206, pale)
    k.box(x + s * 0.613, 3.66, 0.098, 0.537, 0.608, 0.149, ochre)
    for (const dx of [-0.139, 0, 0.139]) slip(k, x + s * 0.613 + dx, 3.658, 0.191, 0.069, 0.451, worn)
    k.box(x + s * 0.518, 3.354, 0.166, 0.069, 1.407, 0.102, pale, 0, 0, s * 0.79)
    k.box(x + s * 1.388, 3.059, 0.123, 0.117, 0.512, 0.131, iron)
    k.box(x + s * 1.388, 3.284, 0.188, 0.143, 0.215, 0.109, '#ead6a7')
  }
  k.cyl(x, 4.211, 0.17, 0.037, 0.143, 0.698, pale, 6)
}

export default {
  id: 'w158913885',
  name: 'St John’s College Hall screens and old kitchen range',
  view: [-7.766, -425.375, -25.623, -434.688, 5.085],
  wall: red,
  roof: clay,
  eaves: hallEave + 0.064,
  roofRise: 0,
  facade: () => true,
  extra(k, b) {
    const [x, z, yaw] = hallAxis
    // Bring the two survey foundations to a common ridge and string.
    const level = foundationLevel(b) + 0.064
    k.at(x, 0.064, z, yaw, () => {
      // Project the tiles 80 mm past the brick gable.
      hallRoof(k, -21.505, -0.09)
      k.tri([-21.425, hallEave, 0], [-21.425, hallEave, -9.757], [-21.425, 13.86, -4.877], red, [
        [0, 0],
        [9.757, 0],
        [4.88, 4.06],
      ])
      k.at(-10.747, 0, 0.047, 0, () => {
        merlons(k, 21.487, hallEave, 16)
        k.box(-1.114, 8.876, 0.059, 19.159, 0.134, 0.196, ochre)
      })
      k.at(0, 0, 0.047, 0, () => {
        screens(k, level)
        for (const u of [-5.206, -9.039, -12.021, -15.708, -19.418]) {
          if (u === -12.021) gate(k, u, k.scope === 'district' ? k.ground(u, 0.216) - level : 0, 1.706, 2.94)
          else lights(k, u, 1.715, 1.528, 1.784, 2)
          lights(k, u, 5.432, 1.491, 1.945, 2)
        }
        for (const u of [-5.206, -9.039]) lights(k, u, 0.339, 1.952, 0.812)
        for (const u of [-3.812, -10.633, -18.024]) drain(k, u, 9.245)
      })
      for (let i = 0; i < 7; i++) {
        k.at(-4.341 - i * 2.603, 0, -0.897, 0, () => {
          k.box(0, 10.865, -0.949, 1.596, 1.268, 1.931, iron)
          lights(k, 0, 10.414, 1.259, 0.961, 2)
          k.box(0, 11.546, -0.862, 1.798, 0.103, 2.062, iron, 0.04)
        })
      }
      k.at(-0.103, 0, -9.823, Math.PI + 0.008, () => {
        k.box(9.278, 10.062, -0.145, 18.657, 0.574, 0.354, red)
        for (const u of [1.103, 5.473, 10.277, 15.311]) attic(k, u)
        gate(k, 1.103, k.scope === 'district' ? k.ground(1.103, 0.19) - level : 0, 1.836, 2.988)
        hallLight(k, 1.103, 3.637, 2.29)
        for (const u of [5.473, 10.277, 15.311]) {
          lights(k, u, 1.499, 1.981, 1.803)
          lights(k, u, 5.183, 1.992, 1.884)
        }
        for (const u of [3.268, 7.86, 12.776, 17.895]) drain(k, u)
        k.box(10.409, 1.27, 0.045, 15.966, 0.124, 0.208, ochre)
        lights(k, 3.985, 0.145, 0.871, 0.921, 1)
      })
      lantern(k, -1.208, -7.27, 13.186, true)
      k.at(-20.311, 0, -10.518, Math.PI * 0.5, () => {
        turret(k, 1.462, 14.982, true)
        k.at(0, 0, 1.497, 0, () => gate(k, 0, -0.046, 1.016, 2.574))
      })
    })
  },
} satisfies BuildingDetail
