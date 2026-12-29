import type { Kit } from '../kit'
import { cycle } from './madingleyFurniture'
import type { roadSection } from './roadSection'
import { strip } from './ruralParts'

// Histon Road, stored northwards. David Howard, 24 October 2021, at the
// filling station https://www.geograph.org.uk/photo/7000149 and Stephen
// Craven, 27 April 2024, at Fast Fit https://www.geograph.org.uk/photo/7796845
// Estimate advisory widths inside the mapped kerbs. Preserve the centre
// dashes, raised walk profiles and full-width dropped vehicle entrances.
export function histonRoad(
  k: Kit,
  section: ReturnType<typeof roadSection>,
  index: number,
  start: number,
  finish: string
) {
  const { d, half, point } = section
  const road = -0.009,
    ink = -0.002,
    white = 'marking:#e3dfd6'
  // From crossing w989234803 to the Canterbury Street turn. Further north
  // the second reach follows the workshop and pumps across vertex 4.
  const workshop = index === 1
  const from = workshop ? 1.7 : index === 3 ? 86 : 0
  const to = workshop ? 53.7 : d
  if (from) strip(k, section, -half, half, finish, road, 0, from / d)
  if (to < d) strip(k, section, -half, half, finish, road, to / d)
  const edge = half - 1.2
  strip(k, section, -edge, edge, finish, road, from / d, to / d)
  for (const side of [-1, 1]) {
    const r = side * edge
    strip(k, section, r, side * half, 'asphalt:#ac706b', road, from / d, to / d)
    // Keep the same phase across the kink at the southern pump entrance.
    const pitch = 4.5
    for (let a = Math.floor((start + from) / pitch) * pitch - start; a < to; a += pitch) {
      const s = Math.max(from, a),
        t = Math.min(to, a + 3)
      if (t > s) strip(k, section, r - 0.05, r + 0.05, white, ink, s / d, t / d)
    }
    if (workshop) continue

    // End the pairs before the supermarket w29207814, the two arms of
    // w991563242 and the opposite drive w28621673. Only the eastern pair
    // passes the join between segments without a break.
    function yellow(a: number, b: number) {
      for (const gap of [0.14, 0.25]) {
        const y = side * (half - gap)
        strip(k, section, y - 0.025, y + 0.025, 'marking:#d6b352', ink, a / d, b / d)
      }
    }
    if (index === 3) {
      if (side < 0) {
        yellow(from, 90.4)
        yellow(96, d - 2.6)
      } else yellow(from, d)
      const [x, , z] = point((side < 0 ? 96.8 : 103.9) / d, side * (half - 0.66), 0)
      const a = point(0, 0, 0),
        b = point(1, 0, 0)
      cycle(k, x, z, Math.atan2(a[0] - b[0], a[2] - b[2]) + (side > 0 ? Math.PI : 0))
    } else if (side < 0) {
      yellow(2.6, 20.2)
      yellow(25.7, d)
    } else {
      yellow(0, 14.9)
      yellow(20.7, d)
    }
  }
}
