import { iron, shelter } from './downingCycleSheds'
import type { BuildingDetail } from './types'

// Shorter and wider than the paired sheds up the lane. The west end
// abuts D039. Leave the narrow strip south of D029 clear.
const roof = 'pantile:#ac8167'
const eaves = 2.357

export default {
  id: 'w131625129',
  name: 'Tennis Court Road covered cycle stands',
  view: [270.08, 221.056, 262.801, 217.175, 1.809],
  wall: iron,
  roof,
  eaves,
  mass(k, site) {
    const [d, c, b, a] = site.points
    shelter(k, site, [a, b, c, d], eaves, 1.636, roof, 3)
    return true
  },
} satisfies BuildingDetail
