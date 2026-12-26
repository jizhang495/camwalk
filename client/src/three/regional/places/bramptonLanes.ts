import type { Place } from '../placePainters'
import { strip } from '../ruralParts'

// Two pale wheel tracks on trodden earth, with grass down the middle and along both sides.
const earth = 'aggregate:#a79678',
  worn = 'aggregate:#b9aa8c',
  grass = 'grass:#8f9a66'

const place: Place = {
  ribbon(k, f, i, s) {
    const last = f.points.length - 2
    // Where a lane leaves the street the tracks have worn the whole width.
    const from = (i === 0 ? 5 : 0) / s.d,
      to = 1 - (i === last ? 5 : 0) / s.d
    strip(k, s, -1.75, 1.75, earth, -0.02)
    if (to <= from) return
    for (const side of [-1, 1]) {
      strip(k, s, side * 0.42, side * 1.06, worn, -0.014, from, to)
      strip(k, s, side * 1.42, side * 1.85, grass, -0.012, from, to)
    }
    strip(k, s, -0.2, 0.2, grass, -0.012, from, to)
  },
}
export default place
