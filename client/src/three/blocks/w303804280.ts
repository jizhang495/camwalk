import type { BuildingDetail } from './types'
import { sheet, walls, type P3 } from '../regional/placeParts'
import { clinicalDoor, lights, louvres, pipe, point, rain, wall } from './vetSchoolRanges'

// G Block occupies the narrow strip between the two branches of the service
// road. The EA cross-sections show a shallow ridge along the long axis.
const eaves = 2.97,
  ridge = 3.82,
  cladding = 'plaster:#ded8c8',
  frame = 'metal:#edeeeb',
  roof = 'metal:#727a7c'

export default {
  id: 'w303804280',
  name: 'Veterinary School G Block',
  partOf: 'w129857426',
  view: [-1991.405, -719.167, -2006.349, -729.484, 1.77],
  eaves,
  roofRise: ridge - eaves,
  wall: cladding,
  roof,
  mass(k, site) {
    if (site.points.length !== 4) return false
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      wall(k, w, base, eaves, cladding)
      k.box(0, 0.071, 0.007, w - 0.03, 0.211, 0.086, 'brick:#8b5c4c')
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.055), 1.618, 0.029, 0.118, 2.858, 0.116, frame)
      if (i === 1 || i === 3) {
        if (i === 1) {
          lights(k, -1.13, 1.26, 1.459, 1.105, 2, 2, 0)
          louvres(k, 1.41, 1.993, 1.03, 0.65)
        } else {
          clinicalDoor(k, site, face, 0.82, 1.02, 'enamel:#36596b')
          lights(k, -1.095, 1.293, 1.14, 1.115, 2, 2, 1)
        }
        return
      }
      k.box(0, eaves - 0.068, 0.042, w + 0.123, 0.187, 0.235, frame)
      k.box(0, eaves - 0.042, 0.163, w + 0.18, 0.105, 0.133, rain)
      pipe(k, i === 0 ? -w / 2 + 0.302 : w / 2 - 0.316, base, eaves - 0.1)
      const bay = w / 8
      for (let n = 1; n < 8; n++) k.box(bay * (n - 4), 1.529, 0.022, 0.071, 2.726, 0.056, 'metal:#b5b8ae')
      if (i === 0) {
        clinicalDoor(k, site, face, -1.51, 1.13, 'enamel:#36596b')
        k.box(-1.51, 2.438, 0.213, 1.79, 0.109, 0.51, rain)
        for (const x of [-10.26, -7.38, -4.31, 1.46, 4.43, 7.39, 10.31])
          lights(k, x, 1.137, 1.946, 1.232, 3, 2, x > 6 ? 3 : 1, frame)
      } else {
        for (const x of [-10.29, -7.32, 1.56, 4.49, 10.33])
          lights(k, x, 1.457, 1.635, 0.928, 2, 2, x < 1 ? 1 : 2, frame)
        louvres(k, -1.52, 1.974, 1.211, 0.716)
      }
    })
    const [a, b, c, d] = site.points.map((p) => point(p, eaves))
    const l: P3 = [(a[0] + d[0]) / 2, ridge, (a[2] + d[2]) / 2],
      r: P3 = [(b[0] + c[0]) / 2, ridge, (b[2] + c[2]) / 2]
    sheet(k, [a, b, r, l], roof)
    sheet(k, [c, d, l, r], roof)
    sheet(k, [b, c, r], cladding)
    sheet(k, [d, a, l], cladding)
    k.rod(...l, ...r, 0.082, rain, 6)
    for (const [from, to] of [
      [d, l],
      [l, a],
      [b, r],
      [r, c],
    ])
      k.rod(...from, ...to, 0.079, frame, 5)
    return true
  },
} satisfies BuildingDetail
