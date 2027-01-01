import { diningGable } from '../regional/newnhamDining'
import type { BuildingDetail } from './types'

// Upper dining room over the glazed frontage at 35 Newnham Road.
const model: BuildingDetail = {
  id: 'w143469318',
  name: '35 Newnham Road, timbered gable',
  partOf: 'w143469302',
  view: [-269.65, 533.2, -262.3, 540.4, 3.1],
  eaves: 5.08,
  roofRise: 2.62,
  mass(k, b) {
    diningGable(k, b)
    return true
  },
}
export default model
