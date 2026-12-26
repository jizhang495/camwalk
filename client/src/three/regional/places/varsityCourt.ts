import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'

// Occupation Road, service entrance to w104337983. The three service
// ways in OSM at 774e0cc2a turn inside the passage and run into the
// return of the west wing. Meet Occupation Road 2.06 m farther north,
// use the axis of the through opening in streets/w336284491 and turn
// just outside the rear jambs. Pick up the survey at the next bend.
// Estimate the paving, drainage strips and width in the open yard.
const drive: Vec2[] = [
  [1442.049, -413.71],
  [1440.37, -413.338],
  [1428.85, -410.785],
  [1427.258, -410.433],
  [1426.116, -410.179],
  [1415.1, -415.4],
  [1412.6, -427],
]

export default {
  ribbon(k, f, i) {
    // Share the mitres between ways. Only the first court segment has
    // an extra station, 1.17 m clear of the face of the passage.
    const runs = f.id === 'w1044445943' ? [0] : f.id === 'w1044445941' ? [i + 1] : i ? [5] : [3, 4]
    for (const j of runs) {
      const s = roadSection({ ...f, points: drive }, j)
      const w = j < 4 ? 1.51 : 1.74
      const end = j < 3 ? 1.51 : 1.74
      strip(k, s, [-w + 0.12, -end + 0.12], [w - 0.12, end - 0.12], 'asphalt:#888681', -0.013)
      for (const side of [-1, 1])
        strip(k, s, [side * (w - 0.12), side * (end - 0.12)], [side * w, side * end], 'pavers:#aaa395', -0.013)
    }
  },
} satisfies Place
