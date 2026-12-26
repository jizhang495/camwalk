import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { roadHouse } from '../regional/chestertonRoadHouses'
import type { BuildingDetail } from './types'

// Sources and estimates are in chestertonRoadHouses.ts.
export default {
  id: 'w136605789',
  name: '9 Chesterton Road',
  view: [-8.0, -900.6, -11.2, -911.4, 2.4],
  mass: (k: Kit, b: Feature) => {
    roadHouse(k, b)
    return true
  },
} satisfies BuildingDetail
