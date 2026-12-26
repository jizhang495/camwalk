import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { gallery } from '../regional/magdaleneCrippsCourt'
import type { BuildingDetail } from './types'

// Sources, measures and estimates are in magdaleneCrippsCourt.ts.
export default {
  id: 'w136605790',
  name: 'Gallery and auditorium, Cripps Court',
  partOf: 'w137975129',
  view: [-68.5, -911.5, -60.5, -919.5, 2.5],
  wall: 'gault:#c3a98d',
  roof: 'slate:#b57a68',
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 14) return false
    gallery(k, b)
    return true
  },
} satisfies BuildingDetail
