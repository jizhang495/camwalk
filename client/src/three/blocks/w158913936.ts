import { cloisterFloor } from '../regional/crippsGround'
import { lodge } from '../regional/crippsLodge'
import type { BuildingDetail } from './types'

// Low stone range between the Cripps Building and the forecourt of St John's, with
// covered steps up to the cloister. The list entry puts a glazed porters' lodge on
// the north side, which makes this the likely one. Its age and evidence are in
// regional/crippsLodgePlan.ts and regional/crippsLodge.ts.
// https://britishlistedbuildings.co.uk/101393223-cripps-building-at-st-johns-college-cambridge-castle-ward
const model: BuildingDetail = {
  id: 'w158913936',
  name: 'Cripps porters’ lodge',
  partOf: 'w158932407',
  view: [-229.7, -634.4, -221.6, -622.9, 1.6],
  eaves: 5,
  roofRise: 0,
  wall: 'stone:#f2e4ca',
  mass(k) {
    cloisterFloor(k, 'w158913936')
    lodge(k)
    return true
  },
}
export default model
