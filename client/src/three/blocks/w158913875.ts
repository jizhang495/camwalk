import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  attic,
  clay,
  drain,
  hallAxis,
  hallEave,
  hallLight,
  hallRoof,
  lantern,
  lights,
  merlons,
  ochre,
  pale,
  red,
  worn,
} from './johnsOldCourts'
import type { BuildingDetail } from './types'

// St John's Hall from First Court, 28 July 2000. The original canted
// oriel and Scott's deeper one are both present in the mapped footprint.
// https://www.cambridge2000.com/cambridge2000/html/0007/P7281904.html
// Second Court has a third full-height window instead of the first oriel.
// https://www.cambridge2000.com/cambridge2000/html/0007/P7261872.html
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
function buttress(k: Kit, x: number) {
  k.box(x, 0.796, 0.079, 0.804, 1.969, 0.338, pale)
  k.box(x, 2.93, 0.072, 0.702, 2.661, 0.31, worn)
  k.box(x, 4.298, 0.146, 0.745, 0.177, 0.261, pale, 0.33)
  k.box(x, 5.902, 0.078, 0.591, 3.105, 0.278, pale)
  k.box(x, 7.679, 0.096, 0.66, 0.806, 0.336, worn, 0.299)
  k.box(x, 8.122, 0.038, 0.644, 0.147, 0.262, ochre)
}

function oriel(k: Kit, a: Vec2, b: Vec2, front: boolean) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1])
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    const w = length - 0.279,
      n = front ? 3 : length > 1.33 ? 2 : 1
    k.box(0, 4.829, 0.018, length + 0.014, 6.788, 0.146, worn)
    lights(k, 0, 1.931, w, 2.793, n, 'leaded:#363643')
    lights(k, 0, 4.994, w, 2.911, n, 'leaded:#343440')
    // Stone knuckles at the changes of angle, a continuous deep transom.
    k.box(-length / 2, 4.841, 0.073, 0.185, 6.832, 0.281, ochre, 0, 0.307)
    for (const y of [1.645, 4.848, 8.142, 8.876]) k.box(0, y, 0.101, length + 0.116, 0.146, 0.252, pale)
    merlons(k, length, hallEave, Math.max(1, Math.round(length / 1.306)))
  })
}

export default {
  id: 'w158913875',
  name: 'St John’s College dining hall, First Court',
  view: [8, -445, -14, -457, 5],
  wall: red,
  roof: clay,
  eaves: hallEave,
  roofRise: 0,
  facade: () => true,
  extra(k, { points: p }) {
    for (const start of [12, 18]) for (let i = 0; i < 5; i++) oriel(k, p[start - i], p[start - i - 1], i === 2)
    const [x, z, yaw] = hallAxis
    k.at(x, 0, z, yaw, () => {
      // Project the tiles 80 mm past the brick gable.
      hallRoof(k, -0.09, 30.719)
      k.tri([30.639, hallEave, -9.757], [30.639, hallEave, 0], [30.639, 13.86, -4.877], red, [
        [0, 0],
        [9.757, 0],
        [4.88, 4.06],
      ])
      for (const [a, b] of [
        [0, 10.91],
        [15.4, 21.13],
        [27.26, 30.577],
      ]) {
        k.at((a + b) / 2, 0, 0.021, 0, () => {
          for (const y of [1.27, 8.876]) k.box(0, y, 0.059, b - a, 0.134, 0.196, ochre)
          merlons(k, b - a, hallEave, Math.round((b - a) / 1.307))
        })
      }
      for (const u of [1.343, 5.994, 10.42, 15.874, 20.494]) buttress(k, u)
      for (const u of [3.679, 8.255, 18.194]) hallLight(k, u)
      for (const u of [0.772, 10.832, 15.459, 20.956, 27.587]) drain(k, u, 9.26)
      k.box(28.936, 3.942, 0.071, 1.031, 8.054, 0.255, worn)
      // The west pitch is partly hidden by the taller dormer screen.
      k.at(0, 0, -9.804, Math.PI, () => {
        k.box(-7.227, 10.062, -0.145, 14.438, 0.574, 0.354, red)
        for (const u of [-13.941, -9.22, -4.687, -0.207]) buttress(k, u)
        for (const u of [-11.625, -6.972, -2.44]) {
          hallLight(k, u)
          attic(k, u)
        }
        for (const u of [-9.561, -5.04]) drain(k, u)
        k.box(-7.247, 1.27, 0.053, 14.433, 0.132, 0.203, ochre)
      })
      // Hexagonal louvre of 1703 on the hall ridge.
      lantern(k, 6.96, -4.877, 14.288)
    })
  },
} satisfies BuildingDetail
