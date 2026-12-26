import { fourteen } from '../regional/dollsVillas'
import { villas } from '../regional/dollsVillasPlan'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027735',
  name: '14 Maids Causeway',
  view: [746.2, -417.4, 745, -404.6, 3.4],
  mass: (k, site) => fourteen(k, site, villas.fourteen),
}
export default model
