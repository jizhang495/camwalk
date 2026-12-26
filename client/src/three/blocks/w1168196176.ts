import { cornerHouse } from '../regional/leahCorners'
import { corners } from '../regional/leahPlan'
import type { BuildingDetail } from './types'

// 2 Leah Manning Close. leahCorners.ts draws both corner houses and names the sources.
export default {
  id: 'w1168196176',
  name: '2 Leah Manning Close',
  view: [1917.6, 235.6, 1908.6, 240.6, 4.3],
  mass: (k, b) => {
    cornerHouse(k, b, corners.two)
    return true
  },
} satisfies BuildingDetail
