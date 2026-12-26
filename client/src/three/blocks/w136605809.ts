import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { roadHouse } from '../regional/chestertonRoadHouses'
import type { BuildingDetail } from './types'

// Sources and estimates are in chestertonRoadHouses.ts.
export default {
  id: 'w136605809',
  name: '11 Chesterton Road',
  view: [-0.8, -901.8, -4.4, -913.3, 4],
  mass: (k: Kit, b: Feature) => {
    roadHouse(k, b)
    return true
  },
} satisfies BuildingDetail
