import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { edwards } from '../regional/magdaleneCrippsCourt'
import type { BuildingDetail } from './types'

// Sources, measures and estimates are in magdaleneCrippsCourt.ts.
export default {
  id: 'w175419991',
  name: "Edward's Court, Magdalene College",
  view: [-11, -958.5, -19.5, -949, 4],
  wall: 'gault:#c3a98d',
  roof: 'slate:#b57a68',
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 15) return false
    edwards(k, b)
    return true
  },
} satisfies BuildingDetail
