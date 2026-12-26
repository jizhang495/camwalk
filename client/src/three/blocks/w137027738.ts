import { eight } from '../regional/dollsVillas'
import { villas } from '../regional/dollsVillasPlan'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027738',
  name: '8 Maids Causeway',
  view: [704.8, -414.4, 703.2, -401.8, 3.4],
  mass: (k, site) => eight(k, site, villas.eight),
}
export default model
