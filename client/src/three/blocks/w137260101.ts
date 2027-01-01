import { buff, elevation, top } from '../regional/wolfsonCourtEastParts'
import { cap, from, lead, metal, range, rect, shell } from '../regional/wolfsonParts'
import type { BuildingDetail } from './types'

// East Court of Wolfson College. Staircases M to P by Ferrey and Mennim, 1977.
// Two entrances per staircase, closed on both sides. Lee Court is the east
// front in the 2026–27 accommodation guide, section 3.1. The garden photograph
// of Bredon House shows the other side at M, including the stair light.
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=11
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3774-1024x683.jpg
// https://www.wolfson.cam.ac.uk/about/our-history
// Eaves 8.5 m, ridge 9.9 m, porches 2.8 m. Environment Agency lidar, December 2019.
// Estimated ends and the repeat of the western entrance across the range.
const model: BuildingDetail = {
  id: 'w137260101',
  name: 'East Court, Wolfson College',
  partOf: 'w24620505',
  view: [-1069.5, 617.4, -1081.7, 615, 4.5],
  wall: buff,
  roof: metal,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 23) return false
    from(k, site.points[0], site.points[18], (w) => {
      const ring = rect(0, w, -9.89, 0)
      elevation(k, w, true)
      from(k, ring[2], ring[3], (d) => elevation(k, d, false))
      // The middle of the northern end meets the Bredon House link.
      shell(k, ring, [-0.35, top], buff, [
        null,
        (d) => range(k, d, 'w..', { h: top, storey: 2.63 }),
        null,
        (d) => range(k, d, 'ww', { h: top, storey: 2.63 }),
      ])
      cap(k, [0, w, -9.89, 0], 'x', {
        eaves: top + 0.02,
        ridge: 9.95,
        finish: metal,
        wall: lead,
        hips: [4, 4],
        over: 0.14,
        trim: lead,
      })
      for (const at of [11.05, 30.05]) {
        cap(k, [at - 1.6, at + 1.6, -6.45, -3.45], 'x', {
          eaves: 9.95,
          ridge: 10.5,
          finish: 'glass:#5b666c',
          wall: lead,
          over: 0.05,
          verge: 0.03,
          trim: lead,
        })
        k.box(at, 9.7, -4.95, 3.2, 0.5, 3, lead)
      }
    })
    return true
  },
}
export default model
