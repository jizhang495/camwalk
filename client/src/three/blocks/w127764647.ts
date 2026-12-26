import { courtHouse } from '../regional/bellsCourt'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Right half of the gault front at the back of Bell's Court, with the red door.
export default {
  id: 'w127764647',
  name: '5 Bell’s Court',
  partOf: 'w192232959',
  view: [-294.6, -876.4, -302.9, -870.6, 3.6],
  mass: (k, b) => {
    onFront(k, b, 1, (s) => courtHouse(k, s, 'right'))
    return true
  },
} satisfies BuildingDetail
