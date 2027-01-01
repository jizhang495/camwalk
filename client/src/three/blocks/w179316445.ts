import { pitched } from '../regional/placeParts'
import { opening } from './botolphMasonry'
import { entrance, lime, run } from './grantchesterCottages'
import { face, pipe } from './grantchesterSchool'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// Only the end above the beech is clear in the January 2022 photograph.
// Keep the surveyed roof levels and the closed door at the right end.
// https://www.geograph.org.uk/photo/7077248 and /7565274.
const roof = 'concreteTile:#545653'
const eaves = 5.6,
  ridge = 7.5

export default {
  id: 'w179316445',
  name: '24 High Street, Grantchester',
  view: [-1567.861, 2664.941, -1573.098, 2673.152, 4.12],
  wall: lime,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    const [rear, left, right] = b.points
    const d = Math.hypot(rear[0] - left[0], rear[1] - left[1])
    run(k, left, right, (w) => {
      for (const front of [true, false]) {
        k.at(front ? 0 : w, 0, front ? 0 : -d, front ? 0 : Math.PI, () => {
          const lights = [1.298, 3.932, 6.324].flatMap((x) =>
            [0.873, 3.684].map((y) => opening(x, 1.216, y, y + 1.227, 0.114))
          )
          const door = opening(8.074, 1.075, 0.087, 2.198, 0.109)
          face(k, w, eaves, front ? [...lights, door] : lights, lime)
          for (const { x, w, sill, head, depth } of lights) {
            plainSash(k, x, (sill + head) / 2, -depth, w, head - sill)
            k.box(x, sill - 0.027, 0.013, w + 0.122, 0.057, 0.248, '#d8d6ca')
          }
          if (front) k.at(door.x, door.sill, -door.depth, 0, () => entrance(k, 0, 0, 'enamel:#254343'))
          pipe(k, w - 0.167, eaves - 0.119)
        })
      }
      for (const side of [-1, 1])
        k.at(side < 0 ? 0 : w, 0, side < 0 ? -d : 0, (side * Math.PI) / 2, () => face(k, d, eaves, [], lime))
      k.at(w / 2, 0, -d / 2, 0, () =>
        pitched(k, {
          w: w / 2,
          d: d / 2,
          eaves,
          ridge,
          finish: roof,
          wall: lime,
          trim: '#e2e2d9',
          over: 0.196,
          verge: 0.148,
        })
      )
    })
    return true
  },
} satisfies BuildingDetail
