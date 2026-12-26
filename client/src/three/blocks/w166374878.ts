import { nelsonCourt, nelsonGate } from '../regional/nelsonCourt'
import { dark, nelsonShops, slates } from '../regional/nelsonShops'
import { onFront } from '../regional/trafalgarParts'
import type { BuildingDetail } from './types'

// Nelson Court: the old shops on Chesterton Road, their wing on Trafalgar Road
// and two blocks of flats round a courtyard behind them.
const model: BuildingDetail = {
  id: 'w166374878',
  name: 'Nelson Court',
  tenantUnverified: true,
  view: [665.5, -1192.5, 664.2, -1177.4, 3.9],
  wall: dark.brick.tint,
  roof: slates.tint,
  eaves: 5.4,
  mass(k) {
    onFront(k, 'parade', () => {
      nelsonShops(k)
      nelsonGate(k)
    })
    onFront(k, 'court', () => nelsonCourt(k))
    return true
  },
}
export default model
