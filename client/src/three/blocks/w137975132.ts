import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { cornerRange } from '../regional/magdaleneCrippsCourt'
import type { BuildingDetail } from './types'

// Sources, measures and estimates are in magdaleneCrippsCourt.ts.
export default {
  id: 'w137975132',
  name: 'South-west range, Cripps Court',
  partOf: 'w137975129',
  view: [-62.5, -908.5, -74.5, -902, 3],
  wall: 'gault:#c3a98d',
  roof: 'slate:#b57a68',
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 8) return false
    cornerRange(k, b)
    return true
  },
} satisfies BuildingDetail
