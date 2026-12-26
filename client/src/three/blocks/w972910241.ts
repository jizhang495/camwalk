import { thirty } from '../regional/maidsCorner'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w972910241',
  name: '30 Maids Causeway',
  view: [832, -422.3, 827, -413.6, 5],
  mass: (k, site) => thirty(k, site),
}
export default model
