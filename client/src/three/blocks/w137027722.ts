import { eighteen } from '../regional/dollsVillas'
import { villas } from '../regional/dollsVillasPlan'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027722',
  name: '18 and 20 Maids Causeway',
  view: [775.2, -419.4, 774, -406.8, 3.4],
  mass: (k, site) => eighteen(k, site, villas.eighteen),
}
export default model
