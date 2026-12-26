import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { roadHouse } from '../regional/chestertonRoadHouses'
import type { BuildingDetail } from './types'

// Sources and estimates are in chestertonRoadHouses.ts.
export default {
  id: 'w137878671',
  name: '7 Chesterton Road',
  view: [-12.6, -898.9, -16.0, -909.9, 2.4],
  mass: (k: Kit, b: Feature) => {
    roadHouse(k, b)
    return true
  },
} satisfies BuildingDetail
