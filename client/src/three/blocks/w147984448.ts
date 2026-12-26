import { brick, masonsGarden, slates } from '../regional/masonsCourt'
import type { BuildingDetail } from './types'

// Low house between Haymarket Road and Mason's Court. regional/masonsCourt.ts lists the evidence.
const model: BuildingDetail = {
  id: 'w147984448',
  name: 'Mason’s Garden',
  view: [-387.23, -824.21, -382.89, -829.19, 2.2],
  wall: brick,
  roof: slates,
  eaves: 3.35,
  mass(k, site) {
    masonsGarden(k, site)
    return true
  },
}
export default model
