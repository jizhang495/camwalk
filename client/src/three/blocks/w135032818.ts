import { millSpring } from '../regional/millSpring'
import type { BuildingDetail } from './types'

export default {
  id: 'w135032818',
  name: '68 Mill Road',
  view: [1272.44, 385.81, 1266.45, 393.45, 2.95],
  mass(k, site) {
    return millSpring(k, site, 68)
  },
} satisfies BuildingDetail
