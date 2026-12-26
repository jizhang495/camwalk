import { terraceHouse } from '../regional/castleStreetPair'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Upper house of the pair with no. 37. The map calls it no. 39, the list entry
// gives that number to the end of Bell's Court, so none is shown.
export default {
  id: 'w127764624',
  name: 'House beside 37 Castle Street',
  partOf: 'w192232960',
  view: [-265.4, -872.2, -277.8, -865, 5],
  mass: (k, b) => {
    onFront(k, b, 1, (s) => terraceHouse(k, s, false))
    return true
  },
} satisfies BuildingDetail
