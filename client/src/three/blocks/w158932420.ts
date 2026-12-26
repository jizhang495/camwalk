import { crippsParts, westGround } from '../regional/crippsBuilding'
import type { BuildingDetail } from './types'

// The western half of the Cripps Building (Powell and Moya, 1964 to 1967): one arm
// between Merton Court and the Bin Brook, open right through below its first
// floor, and one between the court and the Scholars' Garden.
// See regional/crippsPlan.ts and regional/crippsBays.ts for plan and sources.
const model: BuildingDetail = {
  id: 'w158932420',
  name: 'Cripps Building, Merton Court',
  partOf: 'w158932407',
  view: [-246, -632.6, -261.7, -595.8, 5],
  eaves: 11.5,
  roofRise: 0,
  wall: 'portland:#dcd6c8',
  mass(k) {
    crippsParts(k, 'w158932420')
    westGround(k)
    return true
  },
}
export default model
