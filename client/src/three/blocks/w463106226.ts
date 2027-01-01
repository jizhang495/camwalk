import { classroom } from './perseClassrooms'
import type { BuildingDetail } from './types'

export default {
  id: 'w463106226',
  name: 'South Block',
  partOf: 'w648181527',
  view: [1547.562, 2653.128, 1522.16, 2656.67, 4.83],
  ...classroom(false),
} satisfies BuildingDetail
