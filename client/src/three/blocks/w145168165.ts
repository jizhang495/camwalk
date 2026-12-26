import { victoriaHall } from '../regional/victoriaHall'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145168165',
  name: 'Victoria Hall',
  view: [688.3, -87.7, 680.9, -83.5, 4],
  mass: (k, site) => victoriaHall(k, site),
}
export default model
