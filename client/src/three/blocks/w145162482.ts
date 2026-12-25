import { earlStreetRaised } from '../regional/earlStreetSouth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145162482',
  name: '13 to 23 Earl Street',
  view: [656.6, -164.5, 658.1, -153.3, 4],
  mass: (k, site) => earlStreetRaised(k, site),
}
export default model
