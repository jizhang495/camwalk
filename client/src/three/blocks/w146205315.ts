import { brick, eaves, mission, tiles } from '../regional/castleEndMission'
import { poundGround } from '../regional/poundGround'
import type { BuildingDetail } from './types'

// Castle End Mission and Working Men's Institute, 5 Pound Hill, opened in 1884. The Cambridge
// Chinese Christian Church has used it since 2018.
// https://www.geograph.org.uk/photo/3982369 (16 May 2014), cut corner and long side
// https://www.geograph.org.uk/photo/4434904 (18 April 2015), long side
// https://www.geograph.org.uk/photo/4341185 (9 February 2015), corner door from the front
// https://www.geograph.org.uk/photo/8138619 (25 August 2025), gable to the north-west
// https://www.patrickcomerford.com/2024/07/how-castle-end-mission-in-cambridge.html
//   (July 2024), church board, lettering of the door and foundation stone
//
// Widths come from the map and heights from the Environment Agency 1 m survey. Openings
// were read to about 0.1 m. The two back walls were not seen and are plain.
const model: BuildingDetail = {
  id: 'w146205315',
  name: 'Cambridge Chinese Christian Church, former Castle End Mission',
  aliases: ['Castle End Mission', 'Cambridge Chinese Christian Church', '5 Pound Hill'],
  view: [-324.6, -845.8, -335.9, -847.3, 3.2],
  wall: brick,
  roof: tiles,
  eaves,
  mass(k, site) {
    mission(k, site)
    poundGround(k, 'mission')
    return true
  },
}
export default model
