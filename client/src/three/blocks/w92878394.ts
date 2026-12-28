import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { chancel } from '../regional/roundChurchEast'
import { aisle, drum, finial, portal } from '../regional/roundChurchWest'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// The Round Church, or Church of the Holy Sepulchre: the circular nave and its
// aisle are of the first half of the 12th century, and the chancel with its two
// aisles is of the 15th. Anthony Salvin gave it the conical roofs in 1841.
// https://historicengland.org.uk/listing/the-list/list-entry/1126260
// https://commons.wikimedia.org/wiki/File:Round_Church,_Cambridge,_2026.jpg (west front, 6 July 2026)
// https://commons.wikimedia.org/wiki/File:Church_of_the_Holy_Sepulchre,_Bridge_Street,_Cambridge_(NHLE_Code_1126260)_(October_2025)_(1).jpg (and 2 to 4: west front and turret, 10 October 2025)
// https://commons.wikimedia.org/wiki/File:Church_of_the_Holy_Sepulchre,_Bridge_Street,_Cambridge_(NHLE_Code_1126260)_(October_2025)_(Doorway).jpg (10 October 2025)
// https://commons.wikimedia.org/wiki/File:Round_Church_St,_Cambridge_-_geograph.org.uk_-_5906336.jpg (north side, 25 August 2018)
// https://www.geograph.org.uk/photo/3472379 (south-west buttress and pier, 23 May 2013)
// https://www.geograph.org.uk/photo/4421177 (three east gables, date not given)
// https://www.geograph.org.uk/photo/5145450 (cones and north-west stonework,
// N Chadwick, 10 April 2016). Slate overlap and stone colours are estimates in backlight.
//
// The centre of the circle lies at 96.38, -493.58, and the axis of the church
// runs 25.9 degrees north of east. Heights start from the sill of the west door.
const centre = [96.38, -493.58],
  yaw = Math.atan2(0.437, 0.8995),
  door = [89.1, -490.05]

const church: BuildingDetail = {
  id: 'w92878394',
  name: 'Round Church',
  aliases: ['Church of the Holy Sepulchre', 'Round Church Visitor Centre'],
  view: [79.6, -484.4, 90.4, -490.7, 5.2],
  mass(k, site) {
    const sill = k.scope === 'building' ? 0 : walkHeight(door[0], door[1]) - foundationLevel(site)
    k.at(centre[0], sill, centre[1], yaw, () => nave(k))
    return true
  },
}
function nave(k: Kit) {
  aisle(k)
  portal(k)
  drum(k)
  finial(k)
  chancel(k)
}
export default church
