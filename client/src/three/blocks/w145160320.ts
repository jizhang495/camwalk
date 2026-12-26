import { elmTree } from '../regional/elmTree'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145160320',
  name: 'The Elm Tree',
  view: [826.5, -113.5, 819.5, -121.5, 3],
  mass: (k, site) => elmTree(k, site),
}
export default model
