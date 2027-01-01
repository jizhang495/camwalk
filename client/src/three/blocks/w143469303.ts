import { millCornerFlats } from '../regional/millCorner'
import type { BuildingDetail } from './types'

// 31 Newnham Road, flats of 2020-23 by MCW Architects on the outline of India House. Sources
// and dates of the views are in the helper.
const model: BuildingDetail = {
  id: 'w143469303',
  name: '31 Newnham Road',
  aliases: ['Bean Theory', 'Bean Theory Newnham'],
  view: [-265.2, 520.5, -255.6, 528.6, 5.4],
  eaves: 7.98,
  roofRise: 2.6,
  mass(k, b) {
    millCornerFlats(k, b)
    return true
  },
}
export default model
