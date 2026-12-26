import { brunswickTerrace } from '../regional/brunswickTerrace'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w158062633',
  name: '12 to 24 Brunswick Terrace',
  view: [896.2, -536.5, 900.4, -537, 3.2],
  mass: (k, site) => brunswickTerrace(k, site),
}
export default model
