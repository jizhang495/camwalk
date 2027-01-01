import { classroom } from './perseClassrooms'
import type { BuildingDetail } from './types'

export default {
  id: 'w172265144',
  name: 'North Block',
  partOf: 'w648181527',
  view: [1522.702, 2636.325, 1511.71, 2627.36, 6.84],
  ...classroom(true),
} satisfies BuildingDetail
