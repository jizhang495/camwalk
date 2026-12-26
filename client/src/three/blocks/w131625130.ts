import { iron, shelter } from './downingCycleSheds'
import type { BuildingDetail } from './types'

// Across the lane, under the paired windows of Genetics.
const roof = 'pantile:#a18170'
const eaves = 2.244

export default {
  id: 'w131625130',
  name: 'Genetics east cycle shelter',
  view: [309.44, 174.51, 317.915, 179.27, 1.801],
  wall: iron,
  roof,
  eaves,
  mass(k, site) {
    const [d, a, b, c] = site.points
    shelter(k, site, [a, b, c, d], eaves, 1.502, roof, 5)
    // Long diagonal visible across the west end.
    k.rod(311.706, 2.086, 182.044, 313.393, 0.708, 185.474, 0.031, iron)
    return true
  },
} satisfies BuildingDetail
