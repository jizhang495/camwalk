import { millSpring } from '../regional/millSpring'
import type { BuildingDetail } from './types'

export default {
  id: 'w135032825',
  name: '64 Mill Road',
  view: [1265.16, 381.17, 1259.15, 388.6, 2.95],
  mass(k, site) {
    return millSpring(k, site, 64)
  },
} satisfies BuildingDetail
