import { vineryShop } from '../regional/vineryShop'
import type { BuildingDetail } from './types'

// Shop with a Post Office counter and a flat above. Sources and estimates are in regional/vineryShop.ts.
const site: BuildingDetail = {
  id: 'w133033449',
  name: 'Vinery Store',
  aliases: ['4 Vinery Way', 'Vinery Stores', 'Vinery Road Post Office'],
  tenantUnverified: true,
  view: [2443, 271.5, 2450.5, 281, 2.6],
  mass(k, b) {
    vineryShop(k, b)
    return true
  },
}
export default site
