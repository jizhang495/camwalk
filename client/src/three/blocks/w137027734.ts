import { pair } from '../regional/dollsVillas'
import { villas } from '../regional/dollsVillasPlan'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027734',
  name: '4 and 6 Maids Causeway',
  view: [690.6, -413.2, 688.8, -401.2, 4.6],
  mass: (k, site) => pair(k, site, villas.four),
}
export default model
