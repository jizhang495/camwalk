import { southCourt } from '../regional/churchillCourtPlan'
import { residence } from '../regional/churchillCollegeCourts'
import { brick, felt } from '../regional/churchillCollegeParts'
import type { BuildingDetail } from './types'

// South Court, Churchill College, by Richard Sheppard, Robson and Partners, 1959 to 1968.
// South front in the distance: Geograph 3109000, 26 August 2012. West end and the link
// to West Court: "4 Linked Residential Courts Due South West Of Central Buildings",
// undated, Wikimedia Commons.
// Heights, stair heads and the low links: Environment Agency 1 m lidar, December 2019.
// Estimated: which study has which window, the ways between the courts and the inner walls.
const model: BuildingDetail = {
  id: 'r1999562',
  name: 'South Court, Churchill College',
  view: [-1060, -853, -1055, -871, 4],
  wall: brick,
  roof: felt,
  eaves: 8.9,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== southCourt.corners) return false
    residence(k, site, {
      ...southCourt,
      seed: 3,
      heads: [
        [2.5, -33.6, 5.1, -31],
        [31.5, -33.1, 34.1, -30.5],
        [54, -35.2, 57.6, -31.4],
        [84.5, -14.6, 87.1, -12],
        [56, -14.6, 58.6, -12],
      ],
    })
    return true
  },
}
export default model
