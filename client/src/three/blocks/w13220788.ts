import type { Kit } from '../kit'
import {
  ashlar,
  chimney,
  corners,
  course,
  pale,
  pierced,
  range,
  slates,
  slate,
  warm,
} from '../regional/downingNorth'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { frontage } from './downingBaker'
import type { BuildingDetail } from './types'

// West of Downing College Chapel. J (Baker) is recessed behind K (Scott).
// The stone steps in the court follow mapped entrance nodes 4 and 1, so
// the photographic bay groups have to compress on opposite sides of them.
// https://www.ifm.eng.cam.ac.uk/uploads/Research/CIP/downing_plan.pdf
// https://dow.cam.ac.uk/about/downing-college-history/downing-college-timeline
// https://commons.wikimedia.org/wiki/File:Downing_College_Chapel.jpg
const j = [1.16, 2.93, 4.94, 6.68, 12.06, 14.26, 17.11, 19.36]
const kDoor = 12.08
const chapel = [2.85, 7.47, kDoor, 15.36, 18.61]

/** Rusticated corner where the chapel wing advances into the court. */
function quoins(k: Kit, x: number, side: number) {
  for (let i = 0; i < 23; i++) {
    const width = i % 2 ? 0.38 : 0.62
    k.box(x + side * (width / 2 - 0.03), 1.05 + 0.343 * i, 0.02, width, 0.315, 0.085, i % 3 ? ashlar : warm)
  }
}

const model: BuildingDetail = {
  id: 'w13220788',
  name: 'J and K Staircases, Downing College',
  view: [390.6, 348.5, 378.93, 329.2, 5],
  wall: ashlar,
  roof: slate,
  eaves: 10.04,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 10) return false
    const ring = [p[5], p[3], p[2], p[0], p[9], p[8], p[7], p[6]]
    // 5.84 m above the river, as at the chapel cross range.
    const lift = k.scope === 'building' ? 0 : 0.095
    k.at(0, lift, 0, 0, () => {
      walls(
        k,
        site,
        10.04,
        (face, foot, i) => {
          const { w } = face
          const base = foot - lift,
            ends = corners(ring, i)
          const wall = { w, base, ends, seed: 71 + i }
          const sill = (u: number) => threshold(k, site, face, u - w / 2) + 0.27 - lift
          if (i === 0) {
            frontage(k, { ...wall, bays: j, door: [8.88, sill(8.88)], pipes: [3.94, 15.69, 21.47] })
          } else if (i === 1) {
            range(k, wall)
            quoins(k, w / 2, -1)
          } else if (i === 2) {
            frontage(k, {
              ...wall,
              chapel: true,
              bays: chapel,
              door: [kDoor, sill(kDoor)],
              pipes: [5.16, 16.98],
            })
            quoins(k, -w / 2, 1)
          } else if (i === 3) {
            // The shared edge is slightly oblique to the chapel's own roof.
            pierced(k, [-w / 2, w / 2], [base, 9.97], ashlar)
          } else if (i === 4) {
            frontage(k, {
              ...wall,
              rear: true,
              chapel: true,
              bays: [1.73, 5.52, 9.53, 13.62, 17.6],
              pipes: [3.63, 15.6],
            })
          } else if (i === 5) range(k, wall)
          else if (i === 6) {
            frontage(k, {
              ...wall,
              rear: true,
              bays: [1.69, 4.78, 8.1, 11.66, 15.19, 17.69, 20.14],
              pipes: [6.4, 16.4],
            })
          } else {
            // Side of the covered path to I. Keep the full width clear.
            pierced(k, [-w / 2, w / 2], [base, 9.43], ashlar, [], { blocks: 9 })
            course(k, w, [base, 0.48], 0.035, pale)
          }
        },
        ring
      )

      // Gutters beneath the hips. Follow the exact splay on the drive side.
      for (const indices of [
        [5, 3, 7, 6],
        [2, 0, 9, 8],
      ]) {
        sheet(
          k,
          indices.map((i): P3 => [p[i][0], indices[0] === 5 ? 9.31 : 9.91, p[i][1]]),
          'metal:#827d72'
        )
      }
      // Use the chapel's own frame, pitching up to the same ridge at x = -5.4.
      k.at(403.25, 0, 319.9, 0.526, () => {
        slates(k, [-25.42, -5.39], [-15.05, -3.1], [9.95, 12], [5.94, 0])
        slates(k, [-53.54, -20.9], [-13.51, -5.59], [9.32, 11.5], [0, 3.86])
        chimney(k, -42.32, -9.8, 10.6, 12.44, 1.26, 0.88, 0)
        chimney(k, -30.39, -9.43, 10.6, 12.56, 1.26, 0.88, 0)
        chimney(k, -17.6, -9.1, 11.23, 12.58, 1.24, 0.82, 0)
      })
    })
    return true
  },
}
export default model
