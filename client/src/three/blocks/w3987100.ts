import { councilBlock } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// Enfield, one of the council blocks of about 1960 to 1970 west of St Matthew's Street, in the
// second row behind Carlow, Farran and Inveran. The 2019 height survey gives the same level
// roof 5.3 to 5.6 m high. The name is on the map. The brick, the plate and the white frames
// repeat those of Carlow in https://www.geograph.org.uk/photo/6396606 (23 February 2020).
// No near view was found, so the bays, doors and dark boards are estimates.
export default {
  id: 'w3987100',
  name: 'Enfield',
  view: [1347.8, -188, 1339, -193.4, 2.9],
  wall: 'stock:#c2a468',
  mass(k, b) {
    councilBlock(k, b, 'Enfield', 10)
    return true
  },
} satisfies BuildingDetail
