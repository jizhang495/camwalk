import { jesusTerrace } from '../regional/jesusTerraceHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465020',
  name: '1 to 9 Jesus Terrace',
  view: [778.6, -222.9, 780.2, -214.4, 3],
  mass: (k, site) => jesusTerrace(k, site),
}
export default model
