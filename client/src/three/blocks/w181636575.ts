import { door, light, pairedBay, stack } from './chestertonEastJoinery'
import { gables, hawthornWall, outerDoor } from './hawthornCourt'
import type { BuildingDetail } from './types'

// Continue the two courses and ridge of w166372165. Its foundation
// is 36 mm higher. Keep the paired sashes clear of the walkway.
const h = 6.036,
  ridge = 8.536,
  brick = 'stock:#fff9e2',
  roof = 'slate:#e5e7ef'
const red = 'brick:#dfb8a7',
  iron = 'metal:#414040'
export default {
  id: 'w181636575',
  name: 'Banded brickwork on Chesterton Road near Hawthorn Way',
  partOf: 'w166372171',
  view: [1090.115, -1338.524, 1087.782, -1345.757, 3.17],
  eaves: h,
  roofRise: ridge - h,
  wall: brick,
  roof,
  mass(k, site) {
    const p = site.points
    gables(k, p[0], p[1], p[2], p[3], h, ridge, brick, roof)
    p.forEach((a, i) =>
      hawthornWall(k, site, a, p[(i + 1) % 4], h, brick, (w, grade) => {
        if (i === 3) return
        k.box(0, 0.101, 0.017, w - 0.03, 0.527, 0.076, 'stock:#a28b71')
        if (i === 1) {
          light(k, 1.86, 4.21, 0.87, 1.05)
          light(k, 3.66, 1.87, 0.78, 0.902)
          return
        }
        k.box(0, h - 0.157, 0.069, w, 0.164, 0.215, '#e9e4d9')
        k.box(0, h - 0.056, 0.173, w + 0.02, 0.118, 0.156, iron)
        k.box(w / 2 - 0.146, 2.936, 0.132, 0.097, 6.05, 0.134, iron)
        if (i === 0) {
          stack(k, 2.78, -5.69, 9.11, brick)
          for (const y of [3.16, 3.76]) k.box(0, y, 0.011, w, 0.149, 0.059, red)
          for (let j = 0; j < 15; j++) k.box((j - 7) * 0.436, 5.809, 0.035, 0.253, 0.135, 0.143, red)
          door(k, -1.87, grade(-1.87), 'enamel:#673737', true)
          light(k, -1.87, 4.637, 1.029, 1.586)
          k.box(1.249, 2.86, 0.044, 2.856, 5.575, 0.139, 'stone:#e6d8bb')
          for (const y of [1.674, 4.59]) pairedBay(k, 1.249, y, 2.837, 1.702)
          for (const x of [0.648, 1.85]) {
            k.box(x, 3.128, 0.129, 1.149, 0.579, 0.073, 'stone:#b8aa94')
            k.box(x, 3.128, 0.156, 1.027, 0.474, 0.07, 'stone:#e4d8bc')
          }
          k.box(1.249, 5.779, 0.135, 3.047, 0.137, 0.32, 'metal:#66655e')
        } else {
          outerDoor(k, 1.598, grade(1.598), 'enamel:#5b6565')
          light(k, -1.195, 1.629, 1.407, 1.499)
          light(k, -1.195, 4.603, 1.168, 1.544)
          light(k, 1.598, 4.51, 0.965, 1.36)
        }
      })
    )
    return true
  },
} satisfies BuildingDetail
