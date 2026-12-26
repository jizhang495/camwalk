import { tenJesusTerrace } from '../regional/jesusTerraceHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465019',
  name: '10 Jesus Terrace',
  view: [761.2, -180.5, 758.4, -188.1, 3],
  mass: (k, site) => tenJesusTerrace(k, site),
}
export default model
