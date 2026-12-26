import { coveredWalk } from '../regional/kennedyWalk'
import { inFrame, red, tile } from '../regional/newnhamLibrary'
import type { BuildingDetail } from './types'

// Covered walk from Clough Hall to the Kennedy Building. Blank brick under a
// mossy tiled roof towards the avenue, white arched lights towards the garden.
// https://www.geograph.org.uk/photo/4055402 (28 May 2014)
// https://www.geograph.org.uk/photo/5011653 (1 May 2016)
// https://newn.cam.ac.uk/about/gardens/tour-gardens (garden side, right edge)
const model: BuildingDetail = {
  id: 'w176038889',
  name: 'Kennedy covered walk',
  partOf: 'w628604790',
  view: [-771.5, 420, -771.5, 406.8, 1.6],
  wall: red,
  roof: tile,
  eaves: 2.36,
  roofRise: 0.95,
  mass(k, site) {
    inFrame(k, site, 1, 2, (p, base) => coveredWalk(k, p, base))
    return true
  },
}
export default model
