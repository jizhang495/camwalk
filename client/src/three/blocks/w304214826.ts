import { comb } from '../regional/edenBackway'
import type { BuildingDetail } from './types'

// 1a, 1b and 1c Portland Place. See regional/edenBackway.ts for the sources.
const model: BuildingDetail = {
  id: 'w304214826',
  name: '1a–1c Portland Place',
  view: [803, -211.3, 819.4, -207.9, 3],
  wall: 'stock:#d9d0be',
  roof: 'slate:#7f8892',
  eaves: 5.3,
  mass(k, b) {
    comb(k, b)
    return true
  },
}
export default model
