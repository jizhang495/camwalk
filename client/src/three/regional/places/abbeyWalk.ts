import { terrain } from '../../kit'
import { coat } from '../homeFinish'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { gardenWall, pave, shrub } from '../placeParts'
import { rosaFront, rosaPoint } from '../yorkMarksPlan'
import { bed, bins, cars, grasses } from './plans/abbeyWalk'

// Cars nose to tail along the terrace, bins beside the doors and tall dry grasses behind a low
// brick wall at its south end: https://www.geograph.org.uk/photo/6353894 (John Sutton, 29
// December 2019). The number of cars and their colours are made up.
const [[x0, z0], [x1, z1]] = rosaFront,
  yaw = Math.atan2(z0 - z1, x1 - x0)

export default {
  *paint(k) {
    pave(
      k,
      [rosaPoint(34.95, -0.02), rosaPoint(37.45, -0.02), rosaPoint(37.45, -0.6), rosaPoint(34.95, -0.6)],
      0.07,
      'aggregate:#6f5d49'
    )
    gardenWall(k, bed, 0.5, coat('gault:#b3a478').tint, coat('gault:#a4946a').tint, 0.22)
    for (const [i, at] of grasses.entries())
      shrub(k, ...at, 0.75 + 0.1 * (i % 2), i % 2 ? '#b39a5f' : '#a08a52')
    yield
    for (const [[x, z], lid] of bins)
      terrain(k, () =>
        k.at(x, 0.06, z, yaw, () => {
          k.box(0, 0.5, 0, 0.54, 0.92, 0.52, '#24272b')
          k.box(0, 0.99, 0.01, 0.58, 0.07, 0.6, lid)
          k.box(0, 0.97, -0.31, 0.5, 0.05, 0.05, '#17191b')
          for (const s of [-1, 1]) k.box(s * 0.24, 0.09, -0.24, 0.05, 0.2, 0.2, '#17191b')
        })
      )
    yield
    for (const car of cars) parkedCar(k, car)
  },
} satisfies Place
