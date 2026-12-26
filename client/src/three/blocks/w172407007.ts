import { beaufortGarden } from '../regional/beaufortGarden'
import { middle } from '../regional/beaufortPlace'
import { plot } from '../regional/beaufortPlan'
import type { BuildingDetail } from './types'

// Beaufort Place, flats 5 to 16, between Richmond Terrace and the river. Dixon Del Pozzo, 1986, says
// the Historic Core Appraisal of 2016:
// https://www.greatercambridgeplanning.org/media/ytng1op0/thompson-s-lane.pdf
// River front: https://cambridge2000.com/cambridge2000/html/0004/P4060545.html (6 April 2000)
// Lane front: https://www.geograph.org.uk/photo/767906 and /767908 (14 April 2008)
// The site record says which parts are estimates.
const model: BuildingDetail = {
  id: 'w172407007',
  name: 'Beaufort Place',
  aliases: ['Beaufort Place 5–16'],
  view: [-2.4, -779, 19, -764.6, 6.2],
  mass(k, site) {
    middle(k, site)
    beaufortGarden(k, 20, 57.6, {
      grass: [plot(36.4, 57.4, 10.35, 12.2)],
      paving: [plot(19.8, 36.4, 3.7, 11)],
      beds: [plot(29.7, 33.2, 4.9, 8.1), plot(36.5, 57.3, 4.1, 5.7)],
    })
    return true
  },
}
export default model
