import { store } from '../regional/cloughStores'
import type { BuildingDetail } from './types'

// Closed slatted store in the court of Clough Hall, taken for a cycle store.
// Its doors and date are estimates.
const model: BuildingDetail = {
  id: 'w160958917',
  name: 'Clough Hall cycle store',
  partOf: 'w628604790',
  view: [-727, 408.5, -720.6, 409.5, 1.4],
  wall: 'matte:#5f5b54',
  roof: 'enamel:#7a7f80',
  eaves: 2.8,
  roofRise: 0,
  mass(k, site) {
    store(k, site, false)
    return true
  },
}
export default model
