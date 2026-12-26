import { twelve } from '../regional/dollsVillas'
import { villas } from '../regional/dollsVillasPlan'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027730',
  name: '12 Maids Causeway',
  view: [731.8, -416.4, 731, -403.2, 3.4],
  mass: (k, site) => twelve(k, site, villas.twelve),
}
export default model
