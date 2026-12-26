import { clarendonSouth } from '../regional/clarendonArms'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w170821091',
  name: 'The Clarendon Arms and Park Cottage',
  aliases: ['35 to 40 Clarendon Street'],
  view: [694.6, -52.4, 692.2, -68.2, 3],
  mass: (k, site) => clarendonSouth(k, site),
}
export default model
