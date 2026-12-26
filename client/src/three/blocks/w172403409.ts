import { innerCorner } from '../regional/newParkCorner'
import type { BuildingDetail } from './types'

// Inner corner of 15 to 19 Portugal Street, under the vault that joins both wings. Its back towards
// the garage court has not been photographed and is an estimate.
const model: BuildingDetail = {
  id: 'w172403409',
  name: '17 Portugal Street, inner corner',
  partOf: 'w172403410',
  view: [112.4, -675.6, 108.6, -691.2, 5],
  mass: innerCorner,
}
export default model
