import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, walls, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'
import { clinicalDoor, cream, lights, louvres, pipe, point, rain, slate, wall } from './vetSchoolRanges'

// The L behind the south end of the Queen's Veterinary School Hospital.
// Edge 1 abuts its service wing. The 1 m profile turns through a right
// angle at the re-entrant corner, leaving a valley from that corner.
const eaves = 3.52,
  ridge = 6.14,
  brick = 'brick:#af7058'

function roof(k: Kit, p: Vec2[]) {
  const [a, b, c, d, e, f] = p.map((v) => point(v, eaves))
  const end: P3 = [-2018.3, ridge, -750.8]
  const turn: P3 = [-2013.28, ridge, -745.87]
  const hip: P3 = [-2026.52, ridge, -733.32]
  sheet(k, [a, b, turn, hip], slate)
  sheet(k, [b, c, end, turn], slate)
  sheet(k, [c, d, end], slate)
  sheet(k, [d, e, turn, end], slate)
  sheet(k, [e, f, hip, turn], slate)
  sheet(k, [f, a, hip], slate)
  k.rod(...hip, ...turn, 0.096, slate, 6)
  k.rod(...turn, ...end, 0.096, slate, 6)
  k.rod(...e, ...turn, 0.056, rain, 5)
}

export default {
  id: 'w164348256',
  name: 'Veterinary Hospital south-west range',
  partOf: 'w129857426',
  view: [-2039.376, -750.011, -2029.659, -739.656, 2.38],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 6) return false
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      wall(k, w, base, eaves, brick)
      if (i === 1) return
      k.box(0, eaves - 0.134, 0.052, w + 0.077, 0.22, 0.22, cream)
      k.box(0, eaves - 0.034, 0.154, w + 0.12, 0.12, 0.122, rain)
      k.box(0, 0.122, 0.004, w - 0.09, 0.235, 0.063, 'brick:#814f43')
      if (i !== 3) pipe(k, 0.27 - w / 2, base, eaves - 0.093)
      if (i === 0) {
        // Narrowing passage behind G Block. Keep leaves and thresholds inside
        // the gutter line and put the larger doors on the more open half.
        clinicalDoor(k, site, face, -9.33, 1.89)
        clinicalDoor(k, site, face, 9.96, 1.09)
        for (const x of [-13.18, -5.35, -1.75, 1.85, 5.45]) lights(k, x, 1.1, 2.18, 1.53, 3, 2, x > 0 ? 1 : 3)
        lights(k, 13.43, 1.61, 1.67, 1.015, 2, 2, 2)
        pipe(k, 7.59, base, eaves - 0.1)
      } else if (i === 2) {
        for (const x of [-4.49, -1.49, 1.49]) lights(k, x, 1.65, 1.82, 0.974, 2, 2, 4)
        louvres(k, 4.55, 2.22, 1.31, 0.817)
      } else if (i === 3) {
        clinicalDoor(k, site, face, 1.57, 1.13)
        lights(k, -1.29, 1.22, 2.33, 1.43, 3, 2, 0)
      } else if (i === 4) {
        clinicalDoor(k, site, face, -0.63, 1.95)
        k.box(-0.63, 2.416, 0.167, 2.49, 0.111, 0.48, rain)
        for (const x of [-6.62, -3.78, 3.17, 6.41]) lights(k, x, 0.986, 2.085, 1.7, 3, 3, x < 0 ? 1 : 2)
        pipe(k, 0.93, base, eaves - 0.1)
      } else {
        for (const x of [-4.9, -1.62, 1.62, 4.9])
          lights(k, x, 1.067, 1.951, 1.581, 3, 2, Math.abs(x) > 2 ? 2 : 0)
        louvres(k, 0, 2.74, 0.69, 0.49)
      }
    })
    roof(k, site.points)
    return true
  },
} satisfies BuildingDetail
