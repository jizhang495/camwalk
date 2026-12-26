import { aucklandCourt } from '../regional/aucklandCourt'
import type { BuildingDetail } from './types'

export default {
  id: 'w171887758',
  name: 'Auckland Court',
  view: [1085.1, -627.9, 1091.0, -609.9, 5],
  mass: (k) => {
    aucklandCourt(k)
    return true
  },
} satisfies BuildingDetail
