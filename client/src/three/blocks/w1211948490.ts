import type { BuildingDetail } from './types'
import { marketFront } from './marketHillWizard'

export default {
  id: 'w1211948490',
  shopOpenings: [{ from: [137.22, -155.25], to: [138.28, -147.82], span: [0.078, 0.934], head: 2.52 }],
  name: 'Market Hill dormers',
  view: [132, -151.8, 137.75, -151.535, 4.81],
  wall: 'paintedStock:#f2eee3',
  roof: 'mossyClay:#7e705b',
  facade(k, face) {
    return marketFront(k, face, 4)
  },
} satisfies BuildingDetail
