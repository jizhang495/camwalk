import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { clockRange } from '../regional/magdaleneCrippsCourt'
import type { BuildingDetail } from './types'

// Sources, measures and estimates are in magdaleneCrippsCourt.ts.
export default {
  id: 'w137975133',
  name: 'Clock range, Cripps Court',
  partOf: 'w137975129',
  view: [-61.5, -906.5, -77, -919, 4.5],
  wall: 'gault:#c3a98d',
  roof: 'slate:#b57a68',
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 4) return false
    clockRange(k, b)
    return true
  },
} satisfies BuildingDetail
