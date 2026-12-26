import { councilBlock } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// Inveran, one of the council blocks of about 1960 to 1970 west of St Matthew's Street: two
// storeys of buff brick under a level roof 5.4 m high in the 2019 height survey. The brick,
// the plate with the name and the white frames repeat those of Carlow in
// https://www.geograph.org.uk/photo/6396606 (23 February 2020). No near view of this block was
// found, so its eight bays, the doors and the dark boards between the upper windows are estimates.
export default {
  id: 'w3987098',
  name: 'Inveran',
  view: [1368.8, -240.5, 1357.9, -246.8, 2.9],
  wall: 'stock:#c2a468',
  mass(k, b) {
    councilBlock(k, b, 'Inveran', 8)
    return true
  },
} satisfies BuildingDetail
