import type { BuildingDetail } from './types'
import { marketFront } from './marketHillWizard'

export default {
  id: 'w1211948489',
  shopOpenings: [{ from: [138.28, -147.82], to: [139.07, -142.49], span: [0.078, 0.934], head: 2.52 }],
  name: 'Popeyes',
  aliases: ['3–4 Market Hill', '3 Market Hill', '4 Market Hill', 'Popeyes Louisiana Kitchen'],
  view: [134.1, -144.64, 138.57, -145.3, 2.317],
  wall: 'paintedStock:#eee9df',
  roof: 'slate:#79736b',
  facade(k, face) {
    return marketFront(k, face, 3)
  },
} satisfies BuildingDetail
