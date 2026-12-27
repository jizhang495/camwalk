import { brooksPair, rise, tiles } from './brooksRoadPair'
import type { BuildingDetail } from './types'

// First pair on the west side. Face both bays from footway w941094395.
// 2011 City Council report §§1.4, 8.13 and 8.59 gives an 8 m ridge
// and the obscure lights facing the church drive.
// https://democracy.cambridge.gov.uk/documents/s8350/11-1200-FUL%20St%20Stephens%20Church.pdf
// https://commons.wikimedia.org/wiki/File:Ring_road_traffic_-_geograph.org.uk_-_8226514.jpg
const wall = 'stock:#fffde8'
const eaves = 5.255 // foundation 55 mm below the other half
export default {
  id: 'w132571533',
  name: 'Brooks Road interwar semis by the roundabout',
  view: [2716.8, 448.53, 2706.31, 441.34, 3.17],
  wall,
  eaves,
  roof: tiles,
  roofRise: rise,
  mass(k, site) {
    return brooksPair(k, site, 1, wall, eaves)
  },
} satisfies BuildingDetail
