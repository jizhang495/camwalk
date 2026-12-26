import { cornerPier, diningHall, link } from '../regional/cloughDining'
import { cloughGrounds } from '../regional/cloughGrounds'
import { kitchens } from '../regional/cloughKitchen'
import { eastWing, ranges, westWing } from '../regional/cloughRanges'
import { inFrame, red, tile } from '../regional/newnhamLibrary'
import type { BuildingDetail } from './types'

// Clough Hall, Newnham College. Basil Champneys, opened in 1888, Grade II*.
// One outline holds the garden range with its three gabled bays, two wings,
// the dining hall, and the kitchens that R H Partnership added in 2005-06.
// The garden front follows the views of 9 April 2011 and 18 June 2000 on
// Cambridge 2000 and the college's garden pages. The avenue side follows
// Geograph views of 28 May 2014, 20 May 2017 and 16 October 2018. Ridges,
// eaves and flats follow the 1 m surface model, fitted to the outline.
// https://britishlistedbuildings.co.uk/101186757-newnham-college-clough-hall-cambridge-newnham-ward
// https://cambridge2000.com/cambridge2000/html/2011/P40949477e.html
// https://cambridge2000.com/cambridge2000/html/0006/P6181386.html
// https://newn.cam.ac.uk/about/gardens/tour-gardens
// https://www.geograph.org.uk/photo/4055397
// https://www.geograph.org.uk/photo/5525355
// https://www.geograph.org.uk/photo/5525358
// https://www.geograph.org.uk/photo/6433908
// https://www.geograph.org.uk/photo/6433909
const model: BuildingDetail = {
  id: 'w125079761',
  name: 'Clough Hall',
  partOf: 'w628604790',
  view: [-712, 452, -716.3, 432.8, 6],
  wall: red,
  roof: tile,
  eaves: 7.2,
  roofRise: 5,
  mass(k, site) {
    inFrame(k, site, 10, 19, (p, base) => {
      ranges(k, p, base)
      westWing(k, p, base)
      eastWing(k, p, base)
      link(k, p, base, -4.1)
      cornerPier(k, p, base)
      diningHall(k, p, base)
      kitchens(k, p, base)
    })
    cloughGrounds(k)
    return true
  },
}
export default model
