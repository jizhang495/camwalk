import { lowStore } from '../regional/newSquareSheds'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1059594632',
  name: 'Store behind New Square',
  partOf: 'w172305442',
  view: [713.5, -324.5, 712.5, -331.1, 2.2],
  mass: (k, site) => lowStore(k, site),
}
export default model
