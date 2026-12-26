import { courtNorth } from '../regional/aucklandNew'
import type { BuildingDetail } from './types'

export default {
  id: 'w877670338',
  name: 'Auckland Court, north block',
  partOf: 'w171887758',
  view: [1079.1, -576.1, 1085.3, -581.7, 5],
  mass: (k) => {
    courtNorth(k)
    return true
  },
} satisfies BuildingDetail
