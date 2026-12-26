import { comb } from '../regional/edenBackway'
import type { BuildingDetail } from './types'

// 1 to 9 Eden Street Backway, the odd numbers. See regional/edenBackway.ts for the sources.
const model: BuildingDetail = {
  id: 'w304214827',
  name: '1–9 Eden Street Backway',
  view: [852.3, -237.6, 843.4, -233.6, 2.6],
  wall: 'stock:#d9d0be',
  roof: 'slate:#7f8892',
  eaves: 5.3,
  mass(k, b) {
    comb(k, b)
    return true
  },
}
export default model
