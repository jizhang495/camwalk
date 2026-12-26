import { churchRateCottages } from '../regional/churchRateWalk'
import type { BuildingDetail } from './types'

// Yellow brick cottages in Church Rate Walk, with the south part of the white house beside them.
const model: BuildingDetail = {
  id: 'w161911279',
  name: 'Church Rate Walk cottages',
  aliases: ['2 Church Rate Walk'],
  view: [-389.4, 527, -393.6, 531.6, 2.6],
  eaves: 5.6,
  roofRise: 2,
  mass(k, b) {
    churchRateCottages(k, b)
    return true
  },
}
export default model
