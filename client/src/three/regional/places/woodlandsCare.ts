import { rigid, type Kit } from '../../kit'
import { bench } from '../girtonGarden'
import { fronds } from '../cordyline'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { arrival, at, front, palms, seats, yard } from './plans/woodlandsCare'

// The two tapered dark pots flank the glazed door. Below them are a
// pair of small garden pots. The middle of the path stays clear.
function pot(k: Kit, small: boolean) {
  const tint = small ? 'matte:#754533' : 'matte:#292722'
  const h = small ? 0.203 : 0.776,
    r = small ? 0.135 : 0.302
  k.cyl(0, h / 2 - 0.043, 0, r, 0.707 * r, h + 0.081, tint, 10)
  k.cyl(0, h, 0, r + 0.01, r + 0.01, 0.041, tint, 10)
  k.cyl(0, h + 0.026, 0, r - 0.023, r - 0.023, 0.024, 'matte:#342b25', 10)
  if (small) {
    for (const x of [-0.05, 0.05])
      k.cyl(x, 0.279, 0.054, 0.062, 0.044, 0.108, x > 0 ? 'matte:#516928' : 'matte:#d9b339', 6)
    return
  }
  k.cyl(0, 0.964, 0, 0.052, 0.068, 0.416, 'matte:#755536', 7)
  fronds(k, 0.094, 1.324, 0.04, 0.764)
  fronds(k, -0.129, 1.126, -0.081, 0.558)
  fronds(k, 0.067, 0.989, -0.11, 0.607)
  fronds(k, -0.14, 1.229, 0.101, 0.696)
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    // Run the joints parallel to the reception wall.
    const [[x0, z0], [x1, z1]] = front
    const a = Math.atan2(z1 - z0, x1 - x0)
    const c = Math.cos(a),
      s = Math.sin(a)
    pave(k, arrival, -0.016, 'flags:#efc374', ([x, z]) => [
      c * (x - x0) + s * (z - z0),
      c * (z - z0) - s * (x - x0),
    ])
    const [u, v] = at(4.941, -0.581)
    rigid(k, k.ground(u, v), () => fronds(k, u, 0.58, v, 0.834))
    yield
    for (const { point, yaw } of seats) {
      rigid(k, k.ground(...point), () => k.at(point[0], 0, point[1], yaw, () => bench(k, 'matte:#a06e42')))
      yield
    }
    for (const point of [...palms, at(8.051, -0.313), at(10.441, -0.35)]) {
      const [x, z] = point
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, 0, () => pot(k, !palms.includes(point))))
      yield
    }
  },
} satisfies Place
