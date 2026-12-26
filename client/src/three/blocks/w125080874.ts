import { avenueRange, house } from '../regional/kennedyRange'
import { kennedyBorder, moundGarden } from '../regional/moundGarden'
import { inFrame, red, tile } from '../regional/newnhamLibrary'
import type { BuildingDetail } from './types'

// The Kennedy Building, Newnham College. Basil Champneys, 1905-06, Grade II*,
// named after Dr Kennedy and his daughters. The garden front follows the view
// of 17 June 2000 on Cambridge 2000 and two pages of the college's own site.
// The avenue side follows Geograph views of 28 May 2014, 1 May 2016, 20 May
// 2017, 26 October 2018 and 15 December 2026. Stacks, ridges and the bend of
// the roof follow the 1 m surface model, fitted to the outline.
// https://britishlistedbuildings.co.uk/101125508
// https://cambridge2000.com/cambridge2000/html/0006/P6171347.html
// https://newn.cam.ac.uk/about/architecture/the-champneys-buildings
// https://newn.cam.ac.uk/about/gardens/tour-gardens
// https://www.geograph.org.uk/photo/4055402
// https://www.geograph.org.uk/photo/5011653
// https://www.geograph.org.uk/photo/5525353
// https://www.geograph.org.uk/photo/6433917
// https://www.geograph.org.uk/photo/8467381
const model: BuildingDetail = {
  id: 'w125080874',
  name: 'Kennedy Building',
  partOf: 'w628604790',
  view: [-780, 396.6, -791, 402.8, 4],
  wall: red,
  roof: tile,
  eaves: 7.4,
  roofRise: 5.6,
  mass(k, site) {
    inFrame(k, site, 13, 4, (p, base) => {
      house(k, p, base)
      avenueRange(k, p, base)
    })
    kennedyBorder(k)
    moundGarden(k)
    return true
  },
}
export default model
