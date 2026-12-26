import { cornerHouse } from '../regional/leahCorners'
import { corners } from '../regional/leahPlan'
import type { BuildingDetail } from './types'

// 1 Leah Manning Close. leahCorners.ts draws both corner houses and names the sources.
export default {
  id: 'w860620826',
  name: '1 Leah Manning Close',
  view: [1911.4, 237.3, 1919.3, 246.2, 4.3],
  mass: (k, b) => {
    cornerHouse(k, b, corners.one)
    return true
  },
} satisfies BuildingDetail
