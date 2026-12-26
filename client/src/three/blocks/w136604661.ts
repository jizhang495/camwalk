import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { wentworth } from '../regional/chestertonRoadHouses'
import type { BuildingDetail } from './types'

// Sources, measures and estimates are in chestertonRoadHouses.ts.
export default {
  id: 'w136604661',
  name: 'Wentworth House',
  aliases: ['2 Chesterton Road'],
  view: [-20.4, -893.4, -16.3, -880.1, 3.6],
  wall: 'render:#cbb78e',
  roof: 'slate:#645a48',
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 8) return false
    wentworth(k, b)
    return true
  },
} satisfies BuildingDetail
