import { westShopTrim } from '../trinityWest'
import type { BuildingDetail } from './types'

// One measured elevation spans the three shops and their upper storeys.
// Keep it with the shell in both the district and individual exports.
export default {
  id: 'w1288738592',
  name: '35–37 Trinity Street',
  view: [51.28, -265.52, 44.9, -267.34, 3.025],
  wall: 'brick:#ad7354',
  extra: westShopTrim,
  facade(_k, { x, yaw }) {
    return Math.sin(yaw) > 0.8 && x > 40
  },
} satisfies BuildingDetail
