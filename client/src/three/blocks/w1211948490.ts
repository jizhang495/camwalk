import type { BuildingDetail } from './types'
import { marketFront } from './marketHillWizard'

export default {
  id: 'w1211948490',
  name: 'Market Hill dormers',
  view: [132, -151.8, 137.75, -151.535, 4.81],
  wall: 'paintedStock:#f2eee3',
  roof: 'mossyClay:#7e705b',
  facade(k, face) {
    return marketFront(k, face, 4)
  },
} satisfies BuildingDetail
