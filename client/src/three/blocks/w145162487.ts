import { orchardCottages } from '../regional/orchardCottages'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145162487',
  name: '1 to 13A Orchard Street',
  aliases: ['Orchard Street cottages'],
  view: [718.6, -181.7, 721.5, -186, 2.6],
  mass: (k, site) => orchardCottages(k, site),
}
export default model
