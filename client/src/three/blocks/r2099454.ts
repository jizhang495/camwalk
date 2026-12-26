import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { glazed, pitched, threshold, walls } from '../regional/placeParts'
import { yawOf } from '../streetPlan'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail } from './types'

// The school directs visitors to the rear of the college car park.
// https://www.ridgefieldprimary.org/contact-details/
// https://www.get-information-schools.service.gov.uk/Establishments/Establishment/Details/133311
// Purple follows https://www.ridgefieldprimary.org/uniform-information/.
// Its use at the door, the entrance bay, glazing and roof ranges are estimates.
const brick = 'brick:#c18c6b'
const plinth = 'brick:#8a5141'
const trim = '#e8e5da'
const purple = '#543c6c'
const coping = 'metal:#454d50'

function ranges(k: Kit, site: Feature) {
  // A continuous deck at the surveyed eaves closes the short projecting
  // bays and gutters between ranges. Preserve the eight-sided open court.
  const rings = [site.points, ...(site.holes ?? [])].map((r) => r.map((p) => new Vector2(...p)))
  const faces = ShapeUtils.triangulateShape(rings[0], rings.slice(1))
  const all = rings.flat().map(({ x, y }): [number, number, number] => [x, 3.5, y])
  for (const [a, b, c] of faces) k.tri(all[a], all[c], all[b], '#646464')

  // Local metres along the south wall from point 1, then inwards.
  const [x, z] = site.points[1]
  k.at(x, 0, z, yawOf(site.points[1], site.points[2]), () => {
    function wing(u: number, v: number, w: number, d: number, ridge: number, across = false) {
      const hip = Math.min(w * 0.65, d * 0.86)
      k.at(u, 0, -v, across ? Math.PI / 2 : 0, () =>
        pitched(k, {
          w,
          d,
          eaves: 3.51,
          ridge,
          hips: [hip, hip],
          over: 0.06,
          finish: 'slate:#706b68',
          wall: brick,
          trim: coping,
        })
      )
    }
    wing(5.53, 23.75, 23.27, 5.03, 5.72, true)
    wing(29.67, 33.34, 13.68, 6.24, 5.99, true)
    wing(32.46, 9.87, 9.37, 9.09, 6.9, true)
    wing(16.99, 43, 6.05, 4.11, 5.36)
    wing(16.99, 6.32, 6.05, 5.93, 5.64)
  })
}

function reception(k: Kit, step: number) {
  k.at(0, step, 0, 0, () => glazedEntrance(k, 1.96, 2.32 - step, purple, true))
  for (const s of [-1, 1]) {
    glazed(k, s * 1.37, 0.33, 0.71, 2.04, { frame: purple, lights: 1, transom: 0.74 })
    glazed(k, s * 3.86, 0.82, 2.82, 1.6, { frame: trim, lights: 3, transom: 0.73 })
    // Cantilevered brackets keep the approach clear of freestanding posts.
    k.rod(s * 1.93, 2.07, 0.06, s * 1.93, 2.58, 1.13, 0.045, coping, 6)
  }
  k.box(0, 2.61, 0.66, 4.67, 0.14, 1.39, coping)
  k.box(0, 2.78, 1.32, 4.66, 0.45, 0.13, purple)
  k.sign(0, 2.78, 1.394, 4.58, 0.41, 'RIDGEFIELD PRIMARY SCHOOL', purple, '#fcfaf1', 0, { weight: 600 })
}

const model: BuildingDetail = {
  id: 'r2099454',
  name: 'Ridgefield Primary School',
  view: [2448.18, 1237.08, 2453.7, 1224.1, 2.7],
  eaves: 3.5,
  roofRise: 3.4,
  mass(k, site) {
    if (site.points.length !== 42 || site.holes?.length !== 1) return false
    ranges(k, site)
    for (const ring of [site.points, ...site.holes]) {
      const court = ring !== site.points
      walls(
        k,
        site,
        3.5,
        (face, base, i) => {
          const { w, h } = face
          k.box(0, (h + base) / 2, -0.11, w + 0.016, h - base, 0.22, brick)
          k.box(0, 3.42, 0.027, w + 0.04, 0.18, 0.094, coping)
          if (w < 2.45) return
          k.box(0, (0.29 + base) / 2, 0.005, w, 0.29 - base, 0.018, plinth)
          const step = (x: number) => threshold(k, site, face, x) + 0.045
          if (!court && i === 11) return reception(k, step(0))
          const hall = !court && i === 12
          const high = !court && [0, 14, 16, 20, 34].includes(i)
          const exit = court ? [0, 6].includes(i) : [23, 36, 40].includes(i)
          const count = Math.max(1, Math.round(w / (hall ? 4.4 : court ? 3.69 : 3.43)))
          const bay = w / count
          for (let j = 0; j < count; j++) {
            const x = (j - (count - 1) / 2) * bay
            if (exit && j === 0) {
              const floor = step(x)
              k.at(x, floor, 0, 0, () => glazedEntrance(k, 1.76, 2.3 - floor, purple, true))
            } else {
              const width = Math.max(1.22, bay - (hall ? 0.95 : 0.75))
              glazed(k, x, hall ? 1.16 : high ? 1.69 : 0.78, width, hall ? 1.85 : high ? 0.83 : 1.75, {
                frame: hall ? '#565f63' : trim,
                lights: width > 2.4 ? 3 : 2,
                transom: high ? 0 : 0.74,
                sill: 'stone:#bfb6aa',
              })
            }
          }
          if (w > 8.5) k.cyl(w / 2 - 0.16, 1.65, 0.06, 0.058, 0.058, 3.37, coping, 6)
        },
        ring
      )
    }
    return true
  },
}
export default model
