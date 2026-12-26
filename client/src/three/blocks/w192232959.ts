import { courtHouse } from '../regional/bellsCourt'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Left half of the gault front at the back of Bell's Court, with the yellow door.
export default {
  id: 'w192232959',
  name: '4 Bell’s Court',
  view: [-294.6, -874.4, -300.9, -866.8, 3.6],
  mass: (k, b) => {
    onFront(k, b, 1, (s) => courtHouse(k, s, 'left'))
    return true
  },
} satisfies BuildingDetail
