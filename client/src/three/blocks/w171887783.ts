import { courtSouth } from '../regional/aucklandNew'
import type { BuildingDetail } from './types'

export default {
  id: 'w171887783',
  name: 'Auckland Court, south block',
  partOf: 'w171887758',
  view: [1078.8, -561.9, 1088.7, -567.1, 4],
  mass: (k) => {
    courtSouth(k)
    return true
  },
} satisfies BuildingDetail
