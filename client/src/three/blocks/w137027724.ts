import { sixteen } from '../regional/dollsVillas'
import { villas } from '../regional/dollsVillasPlan'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027724',
  name: '16 Maids Causeway',
  view: [760.4, -418.4, 759, -406, 3.4],
  mass: (k, site) => sixteen(k, site, villas.sixteen),
}
export default model
