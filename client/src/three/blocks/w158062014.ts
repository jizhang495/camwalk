import { denmoreLodge } from '../regional/denmoreLodge'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w158062014',
  name: 'Denmore Lodge',
  view: [845.8, -461.5, 853.8, -467.4, 3.4],
  mass: (k, site) => denmoreLodge(k, site),
}
export default model
