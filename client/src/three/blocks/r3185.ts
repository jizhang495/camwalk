import { northCourt } from '../regional/churchillCourtPlan'
import { residence } from '../regional/churchillCollegeCourts'
import { brick, felt } from '../regional/churchillCollegeParts'
import type { BuildingDetail } from './types'

// North Court, Churchill College, by Richard Sheppard, Robson and Partners, 1959 to 1968.
// Small paved court, open walk, brick panels, copper hoods and timber lights:
// Geograph 5273955, 2 February 2017. South front and its towers: "3 Linked Residential
// Courts Due West Of Central Buildings", undated, Wikimedia Commons.
// Heights, stair heads and the low link: Environment Agency 1 m lidar, December 2019.
// Estimated: which study has which window, the ways between the courts and the north side.
const model: BuildingDetail = {
  id: 'r3185',
  name: 'North Court, Churchill College',
  view: [-1051, -1010, -1052, -1026.5, 4],
  wall: brick,
  roof: felt,
  eaves: 8.85,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== northCourt.corners) return false
    residence(k, site, {
      ...northCourt,
      seed: 2,
      heads: [
        [-5.6, -34.4, -1.8, -30.4],
        [16.6, -34.8, 19.2, -31.8],
        [47.7, -38.7, 50.3, -36],
        [18.5, -13.7, 21.1, -11],
        [-34.5, -7.6, -31.9, -5],
      ],
    })
    return true
  },
}
export default model
