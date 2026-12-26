import { lowStore } from '../regional/newSquareSheds'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1035235590',
  name: 'Substation in Elm Street',
  partOf: 'w1189978368',
  view: [717.3, -209.7, 718.9, -212.3, 1.4],
  mass: (k, site) => lowStore(k, site),
}
export default model
