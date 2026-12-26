import { store } from '../regional/cloughStores'
import type { BuildingDetail } from './types'

// Bin store in the court of Clough Hall, open towards the court. Date and
// architect are not known. The number of bins is an estimate.
const model: BuildingDetail = {
  id: 'w160958915',
  name: 'Clough Hall bin store',
  partOf: 'w628604790',
  view: [-737, 407, -743.4, 408, 1.3],
  wall: 'matte:#5f5b54',
  roof: 'enamel:#7a7f80',
  eaves: 2.8,
  roofRise: 0,
  mass(k, site) {
    store(k, site, true)
    return true
  },
}
export default model
