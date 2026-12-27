import type { Kit } from '../kit'
import { door, light, pairedBay, slates, stack } from './chestertonEastJoinery'
import { along, gables, hawthornWall, outerDoor, type RoofPoint } from './hawthornCourt'
import type { BuildingDetail } from './types'

const brick = 'stock:#f3e2c6',
  red = 'brick:#deab98',
  h = 5.44
// The surface rises locally on the left of the street elevation.
// Intersect this smaller saddle with the pitch behind it.
function crossGable(k: Kit, x: number) {
  k.at(x, h, 0, 0, () => {
    const apex: RoofPoint = [0, 1.83, 0]
    k.tri([-1.779, 0, 0], [1.779, 0, 0], apex, brick)
    for (const s of [-1, 1]) {
      const e: RoofPoint = [s * 1.779, 0, 0],
        join: RoofPoint = [0, 1.83, -3.61]
      const uv: [number, number][] = [
        [0, 0],
        [0, 2.553],
        [3.61, 2.553],
      ]
      if (s < 0) k.tri(e, apex, join, slates, uv)
      else k.tri(e, join, apex, slates, [uv[0], uv[2], uv[1]])
      k.rod(...e, ...apex, 0.101, red, 4)
    }
    k.box(0, 0.402, 0.048, 0.563, 0.389, 0.115, '#644b3e')
    for (const y of [0.284, 0.41, 0.526]) k.box(0, y, 0.126, 0.525, 0.052, 0.119, '#927966', 0.233)
  })
}

export default {
  id: 'w166372171',
  name: 'Chesterton Road villas by the Elizabeth Way roundabout',
  view: [1092.8, -1328.6, 1095.7, -1347.34, 3.34],
  wall: brick,
  roof: slates,
  eaves: h,
  roofRise: 2.51,
  mass(k, site) {
    const p = site.points,
      elbow = along(p[1], p[2], 0.734)
    gables(k, p[0], p[1], elbow, p[5], h, 7.95, brick, slates)
    gables(k, elbow, p[2], p[3], p[4], h, 6.73, brick, slates)
    p.forEach((a, i) =>
      hawthornWall(k, site, a, p[(i + 1) % p.length], h, brick, (w, grade) => {
        k.box(0, 0.106, 0.015, w - 0.031, 0.5, 0.056, 'brick:#91624e')
        if (i === 0) {
          crossGable(k, -2.354)
          stack(k, 3.694, -4.58, 8.578, brick)
          k.box(0, 2.875, 0.026, w, 0.113, 0.078, red)
          k.box(1.89, 5.335, 0.067, 4.969, 0.176, 0.226, 'metal:#464447')
          k.box(4.144, 2.56, 0.12, 0.106, 5.43, 0.132, 'metal:#484546')
          pairedBay(k, -2.354, 1.551, 2.74, 1.497)
          pairedBay(k, -2.354, 4.122, 2.586, 1.473)
          k.box(-2.354, 2.83, 0.055, 2.669, 0.674, 0.159, 'stone:#dfccb1')
          door(k, 0.221, grade(0.221), 'enamel:#284946', false)
          light(k, 0.221, 4.106, 0.823, 1.267, red)
          light(k, 2.696, 1.617, 1.588, 1.468, red)
          light(k, 2.696, 4.097, 1.21, 1.411, red)
        } else if (i === 1) {
          light(k, 0.92, 3.393, 0.963, 1.588)
          light(k, 4.65, 4.008, 1.043, 1.403)
          light(k, 4.65, 1.71, 1.043, 1.164)
          k.box(4.576, 5.34, 0.06, 3.316, 0.169, 0.247, 'metal:#5e5550')
        } else if (i === 2 || i === 4) {
          if (i === 2) {
            outerDoor(k, 1.117, grade(1.117), 'enamel:#5b605d')
            light(k, -0.794, 1.599, 1.08, 1.374)
          } else {
            light(k, 0.137, 1.558, 1.89, 1.422)
            k.box(0, 5.347, 0.052, w, 0.154, 0.236, 'metal:#4d4845')
          }
          light(k, -0.138, 4.151, 1.357, 1.39)
          k.box(0.191 - w / 2, 2.578, 0.087, 0.099, 5.48, 0.153, 'metal:#433f40')
        } else if (i === 3) {
          k.box(0, 5.34, 0.058, w, 0.18, 0.234, 'metal:#4d4845')
          light(k, 0.118, 1.862, 0.897, 0.833)
        } else light(k, -2.098, 3.99, 0.683, 1.057)
      })
    )
    return true
  },
} satisfies BuildingDetail
