import { steppedBlock } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// Carlow, a council block of about 1960 to 1970. The south end with its name plate, the buff
// brick, the dark metal edge of the roof and the white windows follow
// https://www.geograph.org.uk/photo/6396606 (23 February 2020), when scaffolding covered the
// street side. The parts that stand forward and the level roof at 5.4 m are in the 2019
// height survey. Doors, most windows and the west side are estimates.
export default {
  id: 'w3987104',
  name: 'Carlow',
  view: [1390.4, -140.8, 1376.2, -145.2, 2.9],
  wall: 'stock:#c2a468',
  mass(k, b) {
    steppedBlock(k, b, 'Carlow')
    return true
  },
} satisfies BuildingDetail
