import { anLacGate, anLacHouse } from '../regional/anLacParts'
import type { BuildingDetail } from './types'

// An Lac House and the gate over its drive. Sources and estimates are in regional/anLacParts.ts.
const site: BuildingDetail = {
  id: 'w133058848',
  name: 'An Lac House',
  aliases: ['280 Coldham’s Lane', 'An Lac House gate'],
  view: [2516.5, 268.5, 2512.3, 280.2, 1.9],
  mass(k, b) {
    anLacHouse(k, b)
    anLacGate(k, b)
    return true
  },
}
export default site
