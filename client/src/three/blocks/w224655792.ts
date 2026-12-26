import { commonToilets } from '../regional/commonToilets'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w224655792',
  name: 'Toilets on Midsummer Common',
  view: [669.5, -529.5, 678, -536, 2.6],
  mass: (k, site) => commonToilets(k, site),
}
export default model
