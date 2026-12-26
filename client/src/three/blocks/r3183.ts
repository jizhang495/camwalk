import { eastCourt } from '../regional/churchillCourtPlan'
import { residence } from '../regional/churchillCollegeCourts'
import { brick, felt } from '../regional/churchillCollegeParts'
import type { BuildingDetail } from './types'

// East Court, Churchill College, by Richard Sheppard, Robson and Partners, 1959 to 1968.
// Brick panels on concrete lips, copper hoods, timber lights and the stair tower on
// Storey's Way: "Churchill College from Madingley Road", 16 October 2021, Wikimedia
// Commons, and Geograph 5631397, 19 December 2017.
// Open walk below the ranges: Geograph 5273955 of North Court, 2 February 2017.
// Heights, stair heads and the low link: Environment Agency 1 m lidar, December 2019.
// Estimated: which study has which window, the ways into the small court and all inner walls.
const model: BuildingDetail = {
  id: 'r3183',
  name: 'East Court, Churchill College',
  view: [-938, -868, -957, -886, 4],
  wall: brick,
  roof: felt,
  eaves: 9.1,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== eastCourt.corners) return false
    residence(k, site, {
      ...eastCourt,
      seed: 1,
      heads: [
        [35, -87.6, 37.6, -85],
        [31.7, -56.6, 34.3, -54],
        [29, -34.6, 31.6, -32],
        [10.7, -57.6, 13.1, -55],
        [3.5, -4.6, 6.1, -2],
      ],
    })
    return true
  },
}
export default model
