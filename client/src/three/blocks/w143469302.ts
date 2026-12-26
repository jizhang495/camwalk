import { number35 } from '../regional/millCornerHouses'
import type { BuildingDetail } from './types'

// Corner of the restaurant at 35 Newnham Road, with its tiled pyramid roof.
const model: BuildingDetail = {
  id: 'w143469302',
  name: '35 Newnham Road',
  view: [-267.8, 531, -259.9, 535, 2.8],
  eaves: 2.85,
  roofRise: 2.2,
  mass(k, b) {
    number35(k, b)
    return true
  },
}
export default model
