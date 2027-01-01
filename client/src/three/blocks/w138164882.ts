import { newnhamTerrace } from '../regional/newnhamTerrace'
import type { BuildingDetail } from './types'

// Newnham Terrace, nos. 1 to 4 and 9 to 12, Newnham Road. Eight town houses of about 1851, now rooms
// of Darwin College. Sources and dates of the views are in the helper.
const model: BuildingDetail = {
  id: 'w138164882',
  name: 'Newnham Terrace',
  aliases: ['1 Newnham Terrace', '9 Newnham Terrace', '12 Newnham Terrace', 'Newnham Terrace Darwin College'],
  view: [-299.3, 414.3, -281.4, 411.6, 5.4],
  eaves: 10.6,
  roofRise: 2,
  mass(k, b) {
    newnhamTerrace(k, b)
    return true
  },
}
export default model
