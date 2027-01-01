import type { Vec2 } from '../../geo'
import { buff } from '../regional/wolfsonCourtEastParts'
import { cap, from, lead, metal, range, shell } from '../regional/wolfsonParts'
import { courtyard, courtReturn, eaves, field, fieldReturn, serviceSide } from '../regional/wolfsonWestCourt'
import type { BuildingDetail } from './types'

// West Court of Wolfson College, staircases C to L. Ferrey and Mennim of York, 1977.
// The 2026–27 accommodation guide shows the two sides that face West Court.
// Each staircase has its own pair of entrances. J has no step on either side.
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=14
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-information-students
// https://www.cambridge-colleges.co.uk/wolfson-college/
// Measured eaves 9.8 m, ridge 11.7 m. Environment Agency lidar, December 2019.
// Estimated western porches, service doors and private rooms behind the lower lights.
const model: BuildingDetail = {
  id: 'w137260110',
  name: 'West Court, Wolfson College',
  partOf: 'w24620505',
  view: [-1148.5, 598, -1163.5, 593, 5],
  wall: buff,
  roof: metal,
  eaves,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 30) return false
    from(k, site.points[22], site.points[23], () => {
      const ring: Vec2[] = [
        [0, 0],
        [42.3, 0],
        [42.3, 19],
        [54.55, 18.45],
        [54.5, -20.35],
        [42.2, -20.3],
        [42.3, -9.85],
        [0, -9.8],
      ]
      const end = (w: number) => range(k, w, 'w.w', { h: eaves })
      shell(k, ring, [-0.35, eaves], buff, [
        null,
        null,
        end,
        null,
        end,
        null,
        null,
        (w) => range(k, w, 'wnw', { h: eaves }),
      ])
      from(k, ring[0], ring[1], (w) => courtyard(k, w))
      from(k, ring[1], ring[2], (w) => courtReturn(k, w))
      from(k, ring[3], ring[4], (w) => serviceSide(k, w))
      from(k, ring[5], ring[6], (w) => fieldReturn(k, w))
      from(k, ring[6], ring[7], (w) => field(k, w))
      const roof = { eaves: eaves + 0.02, ridge: 11.7, finish: metal, wall: lead, over: 0.16, trim: lead }
      cap(k, [0, 48, -9.8, 0], 'x', { ...roof, hips: [4.5, 4.5] })
      cap(k, [42.3, 54.5, -20.3, 18.7], 'z', { ...roof, ridge: 11.9, hips: [5, 5] })
    })
    return true
  },
}
export default model
