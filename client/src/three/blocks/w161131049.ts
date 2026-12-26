import { parkerGable } from '../regional/eastCourt'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w161131049',
  name: 'Blind gable beside East Court',
  partOf: 'w161131047',
  view: [641, -36, 636, -32.5, 3.6],
  mass: (k, site) => parkerGable(k, site),
}
export default model
