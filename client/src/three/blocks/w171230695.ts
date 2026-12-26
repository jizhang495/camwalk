import { prospectTerrace } from '../regional/prospectRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171230695',
  name: '1 to 6 Prospect Row',
  view: [838, -103, 846, -107.5, 3.5],
  mass: (k, site) => prospectTerrace(k, site),
}
export default model
