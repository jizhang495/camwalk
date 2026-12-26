import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { entrance, kingsley, villa } from '../regional/magdaleneCrippsStreet'
import type { BuildingDetail } from './types'

// Street range of Cripps Court. Sources, measures and estimates are in magdaleneCrippsStreet.ts.
export default {
  id: 'w137975129',
  name: 'Cripps Court, Magdalene College',
  aliases: [
    '1 Chesterton Road',
    '3 Chesterton Road',
    'Kingsley House',
    'Cripps Court entrance, Chesterton Road',
  ],
  view: [-32.6, -886.6, -38.8, -899.4, 5.6],
  wall: '#c3a98d',
  roof: 'slate:#575c66',
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 18) return false
    villa(k, b)
    entrance(k, b)
    kingsley(k, b)
    return true
  },
} satisfies BuildingDetail
