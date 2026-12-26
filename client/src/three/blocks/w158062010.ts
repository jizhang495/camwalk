import { denmoreCarport } from '../regional/denmoreCarport'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w158062010',
  name: 'Carport of Denmore Lodge',
  view: [838.5, -485, 848.6, -476.6, 1.6],
  mass: (k, site) => denmoreCarport(k, site),
}
export default model
