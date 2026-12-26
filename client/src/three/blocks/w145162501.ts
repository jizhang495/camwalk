import { orchardRow } from '../regional/orchardRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145162501',
  name: '17 to 31 Orchard Street',
  aliases: ['17 Orchard Street'],
  view: [747.6, -166.3, 740.8, -161.8, 2.6],
  mass: (k, site) => orchardRow(k, site),
}
export default model
