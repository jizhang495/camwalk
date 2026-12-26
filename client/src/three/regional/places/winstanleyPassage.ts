import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'

// From Cromwell Road to the railway-side court. The December 2026 OSM
// service drive runs down the party wall. Ease the bend clear of the
// flats and join the walk through w132630030 in streets/w3959565.ts.
// Stations 2 and 3 are 1.2 m outside its jambs. Return to the mapped
// asphalt drive at the western junction. Widths and edging are estimates.
const drive: Vec2[] = [
  [2052.2, 9.6],
  [2025.1, -1.64],
  [1987.631, -16.726],
  [1975.347, -22.081],
  [1968.9, -27.03],
  [1966.1, -28.2],
]
const half = [1.8, 1.8, 1.75, 1.75, 1.8, 1.8]

export default {
  ribbon(k, f, i) {
    // Share the mitres at the changes of surface. The block draws its
    // own asphalt between the jambs at +12 mm above the ground.
    const runs = f.id === 'w3959565' ? [i] : f.id === 'w1007077612' ? [2] : [3, 4]
    for (const j of runs) {
      const s = roadSection({ ...f, points: drive }, j)
      const a = half[j]
      const b = half[j + 1]
      const finish = j < 2 ? 'pavers:#ab9c8c' : 'asphalt:#a5a19a'
      strip(k, s, [0.12 - a, 0.12 - b], [a - 0.12, b - 0.12], finish, -0.013)
      for (const side of [-1, 1])
        strip(k, s, [side * (a - 0.12), side * (b - 0.12)], [side * a, side * b], 'pavers:#86837c', -0.013)
    }
  },
} satisfies Place
