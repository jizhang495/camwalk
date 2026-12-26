import { stack, walls, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'
import { clinicalDoor, cream, hip, lights, pipe, rain, slate, wall } from './vetSchoolRanges'

// Square building opposite the hospital's southern hip. The council places
// Veterinary Cottages here. No house number, resident or separate stop.
const eaves = 4.92,
  ridge = 6.83,
  brick = 'brick:#af6950'

export default {
  id: 'w164348338',
  name: 'Veterinary School cottage range',
  partOf: 'w129857426',
  view: [-1971.121, -725.323, -1981.259, -726.758, 2.59],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 4) return false
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      wall(k, w, base, eaves, brick)
      k.box(0, eaves - 0.108, 0.065, w + 0.15, 0.169, 0.194, cream)
      k.box(0, eaves - 0.013, 0.119, w + 0.271, 0.112, 0.19, rain)
      k.box(0, 0.121, 0.004, w + 0.031, 0.288, 0.077, 'brick:#754e45')
      if (i % 2) for (const s of [-1, 1]) pipe(k, s * (w / 2 - 0.287), base, eaves - 0.083)
      if (i === 1) {
        clinicalDoor(k, site, face, -0.716, 0.972)
        k.box(-0.716, 2.423, 0.248, 1.631, 0.155, 0.643, 'stone:#d4cabc')
        lights(k, -3.454, 0.812, 1.943, 1.359, 3, 3, 0)
        lights(k, 2.843, 0.811, 2.18, 1.36, 4, 3, 1)
        for (const x of [-3.451, 0.03, 3.39])
          lights(k, x, 3.116, x === 0.03 ? 1.047 : 1.761, 1.286, x === 0.03 ? 2 : 3, 3, 1)
      } else if (i === 3) {
        clinicalDoor(k, site, face, 3.801, 0.984, 'enamel:#687770')
        lights(k, -3.06, 0.783, 2.144, 1.382, 4, 3, 2)
        lights(k, 0.995, 1.232, 1.542, 0.938, 2, 2, 3)
        for (const x of [-3.358, 0.913, 3.662]) lights(k, x, 3.117, 1.63, 1.286, 3, 3, 1)
      } else {
        const s = i === 0 ? 1 : -1
        for (const x of [-3.21, 2.916]) {
          lights(k, s * x, 0.797, x < 0 ? 2.069 : 1.669, 1.386, 3, 3, i)
          lights(k, s * x, 3.122, 1.754, 1.274, 3, 3, i + 1)
        }
        lights(k, -s * 0.235, 1.86, 0.873, 1.237, 2, 3, 3)
      }
    })
    const l: P3 = [-1986.77, ridge, -726.61],
      r: P3 = [-1986.5, ridge, -728.51]
    hip(k, site.points, eaves, l, r)
    k.at(-1986.05, 0, -727.63, 1.43, () => stack(k, 0, 0, 6.07, 8.12, brick, 3))
    return true
  },
} satisfies BuildingDetail
