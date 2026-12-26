import { coachHouse } from '../regional/brunswickYards'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171900561',
  name: 'Building behind Maids Causeway',
  view: [911, -481, 928.6, -487.6, 2.4],
  mass: (k, site) => coachHouse(k, site),
}
export default model
