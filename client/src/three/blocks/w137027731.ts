import { ten } from '../regional/dollsVillas'
import { villas } from '../regional/dollsVillasPlan'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027731',
  name: '10 Maids Causeway',
  view: [719.2, -415.4, 717, -402.9, 3.4],
  mass: (k, site) => ten(k, site, villas.ten),
}
export default model
