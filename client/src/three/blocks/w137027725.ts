import { coachHouse } from '../regional/causewayHouse'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027725',
  name: 'Coach house behind Maids Causeway',
  partOf: 'w137027724',
  view: [749.4, -379.9, 756, -381.5, 1.7],
  mass: (k, site) => coachHouse(k, site),
}
export default model
