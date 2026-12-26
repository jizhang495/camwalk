import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { roadHouse } from '../regional/chestertonRoadHouses'
import type { BuildingDetail } from './types'

// Sources and estimates are in chestertonRoadHouses.ts.
export default {
  id: 'w136605807',
  name: '5 Chesterton Road',
  view: [-17.6, -897.5, -20.6, -908.5, 2.4],
  mass: (k: Kit, b: Feature) => {
    roadHouse(k, b)
    return true
  },
} satisfies BuildingDetail
