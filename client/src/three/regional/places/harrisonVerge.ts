import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { raisedFootway } from '../footways'
import type { Place } from '../placePainters'
import { alongParts, lampColumn, type P3 } from '../placeParts'
import { roadSection } from '../roadSection'
import { quad } from '../wychfieldParts'
import { column, disc, rails, verge, yaw } from './plans/harrisonVerge'

// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7172071.
// The black garden lantern sits behind the rail, separate from the
// taller single-arm street lamp. Heights and stations are estimates.
const iron = 'enamel:#222925'

function lantern(k: Kit) {
  terrain(k, () =>
    k.at(disc[0], 0, disc[1], 0, () => {
      k.cyl(0, 1.38, 0, 0.046, 0.073, 2.93, iron, 8)
      k.cyl(0, 2.87, 0, 0.14, 0.072, 0.14, iron, 10)
      k.cyl(0, 3.06, 0, 0.16, 0.11, 0.24, 'glass:#d0d1bc', 10)
      k.cyl(0, 3.19, 0, 0.4, 0.38, 0.04, iron, 14)
      k.cyl(0, 3.265, 0, 0.074, 0.4, 0.11, iron, 14)
    })
  )
}

// The walk reaches the fence near the bend, then a grass strip opens
// out before the drive. Join the rear edge painted in harrisonBend,
// including its falls. Leave the existing path through the gate.
function apron(k: Kit) {
  const way = region.roads.find((f) => f.id === 'w4235898')!
  const station = ([x, , z]: P3) => (x - 1055.5) * Math.cos(yaw) - (z - 2032.8) * Math.sin(yaw)
  const rail = (u: number): P3 => {
    const [x, z] = verge(u, 5.7)
    return [x, -0.013, z]
  }
  raisedFootway(way, 10, -1, roadSection(way, 10), undefined, (_, a, b) => {
    const east = station(a),
      west = station(b)
    const back = (u: number): P3 => {
      const t = (u - west) / (east - west)
      return [b[0] + t * (a[0] - b[0]), b[1] + 0.007 + t * (a[1] - b[1]), b[2] + t * (a[2] - b[2])]
    }
    for (const [start, end] of [
      [0, 5.82],
      [9.17, 15.65],
    ]) {
      const l = Math.max(west, start),
        r = Math.min(east, end)
      if (r - l < 0.001) continue
      const p = back(l),
        q = rail(l),
        s = rail(r)
      k.tri(p, q, s, 'asphalt:#bea28c')
      k.tri(p, s, back(r), 'asphalt:#bea28c')
    }
  })
}

export default {
  *paint(k) {
    terrain(k, () => apron(k))
    lampColumn(k, ...column, yaw + Math.PI, 5.93, 'metal:#a7afb2')
    lantern(k)
    yield
    for (const line of rails)
      yield* alongParts(k, line, 2.46, (size, i, last) => {
        const half = size / 2
        for (const x of last ? [-half, half] : [-half]) k.box(x, 0.97, 0, 0.082, 2.1, 0.082, iron)
        for (const y of [0.15, 1.85]) k.box(0, y, 0, size, 0.043, 0.045, iron)
        // Fold the narrow blades like the court rails farther east.
        // The depth closes the gaps in a grazing view along the street.
        const n = Math.round(size / 0.128)
        for (let j = 1; j < n; j++) {
          const x = (size * j) / n - half
          quad(k, x - 0.011, x + 0.011, 0.04, 1.99, 0.025, iron)
          k.at(x, 0, 0, Math.PI / 2, () => quad(k, -0.025, 0.033, 0.04, 1.99, 0, iron))
        }
        // A pale notice on the middle run. No legible text in the view.
        if (line === rails[1] && i === 6) k.box(0, 1.62, 0.033, 0.59, 0.42, 0.013, 'enamel:#e4decd')
      })
  },
} satisfies Place
