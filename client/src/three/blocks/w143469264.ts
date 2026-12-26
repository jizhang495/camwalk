import { grantaPub } from '../regional/grantaPub'
import type { BuildingDetail } from './types'

// The Granta, public house of 1865 over the mill pit. Sources and dates of the views are in
// the helper.
const model: BuildingDetail = {
  id: 'w143469264',
  name: 'The Granta',
  aliases: ['The Granta pub', '14 Newnham Terrace', 'Granta Inn'],
  view: [-268.9, 491.4, -259.9, 481.6, 5.2],
  eaves: 8.3,
  roofRise: 3.1,
  mass(k, b) {
    grantaPub(k, b)
    return true
  },
}
export default model
