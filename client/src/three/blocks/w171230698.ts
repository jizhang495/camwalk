import { glassWorks } from '../regional/edenWorks'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171230698',
  name: '74 Eden Street',
  view: [826.4, -131, 830.9, -128.4, 2.6],
  mass: (k, site) => glassWorks(k, site),
}
export default model
