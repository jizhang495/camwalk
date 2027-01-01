import { clareMansard } from '../regional/clareMansard'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1023982437',
  name: 'Clare Court, Newnham Road',
  view: [-292.35, 577.21, -290.71, 559.48, 3.69],
  eaves: 5.85,
  roofRise: 2.93,
  mass(k, b) {
    clareMansard(k, b)
    return true
  },
}
export default model
