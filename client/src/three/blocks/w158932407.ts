import { crippsParts, eastGround } from '../regional/crippsBuilding'
import type { BuildingDetail } from './types'

// Cripps Building, St John's College, by Powell and Moya, 1964 to 1967. This is
// the eastern half of one long building: an arm to the Cam, a link and the range
// between the punt pool and Upper River Court. Its parts and its sources are in
// regional/crippsBays.ts, its measured plan in regional/crippsPlan.ts.
// https://britishlistedbuildings.co.uk/101393223-cripps-building-at-st-johns-college-cambridge-castle-ward
const model: BuildingDetail = {
  id: 'w158932407',
  name: 'Cripps Building',
  aliases: ['Cripps Building, St John’s College'],
  view: [-160, -558, -169, -596.5, 5.4],
  eaves: 11.6,
  roofRise: 0,
  wall: 'portland:#dcd6c8',
  mass(k) {
    crippsParts(k, 'w158932407')
    eastGround(k)
    return true
  },
}
export default model
