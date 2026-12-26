import type { BuildingDetail } from './types'
import { buttress, light, masonry, opening, stone } from '../regional/barnabasChurch'
import { yawOf } from '../streetPlan'

// The east range meets Queen’s Wing. The Tower stands beyond the
// Great Hall on the west range, w148113994.
const brick = 'brick:#a55c49'
const model: BuildingDetail = {
  id: 'w148113981',
  name: 'Homerton College Cavendish Building',
  partOf: 'w148113995',
  view: [1315.4, 2013.8, 1309.6, 2002.1, 6.65],
  extra(k, { points }) {
    // The mapped steps on w148114015 line up with this southern gable.
    const p = points[5],
      q = points[6]
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () => {
      const door = { x: 0, sill: 0.09, spring: 2.41, w: 2.09, splay: 0.2, door: 'matte:#63402a' }
      k.at(0, 0, 0.36, 0, () => {
        masonry(
          k,
          [
            [-1.74, 0],
            [1.74, 0],
            [1.74, 4.96],
            [-1.74, 4.96],
          ],
          [opening(door)],
          brick
        )
        light(k, door)
        k.box(0, 4.91, -0.15, 3.78, 0.21, 0.58, stone)
        k.box(0, 1.12, -0.205, 0.046, 2.14, 0.1, 'metal:#2c2926')
        for (const s of [-1, 1]) {
          buttress(k, 1.58 * s, 0.51, 0.19, 1.73, 4.13, brick)
          k.box(1.59 * s, 2.38, -0.21, 0.31, 4.97, 0.42, brick)
          k.box(0.15 * s, 1.18, -0.15, 0.071, 0.29, 0.09, 'metal:#b39152')
        }
      })
    })
  },
}
export default model
