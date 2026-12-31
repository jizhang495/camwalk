import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { at, garden } from './plans/goodShepherd'

// The council's photograph faces the hall from the accessible bays.
// The row is at an angle to the wall. The strip beside the doors and
// the approach down the middle of the court stay clear.
// https://www.cambridge.gov.uk/media/udedrovj/good-shepherd-church-hall-01-720.jpg
const paint = 'marking:#d8bb77'
function parking(k: Kit) {
  const bay = (u: number, v: number) => at(-3.64 + 0.974 * u + 0.226 * v, -9.82 - 0.226 * u + 0.974 * v)
  for (const y of [0, 4.67]) stripe(k, [bay(0, y), bay(11.15, y)], 0, 0.073, paint)
  for (const x of [0, 2.87, 4.01, 6.82, 7.967, 11.15]) stripe(k, [bay(x, 0), bay(x, 4.67)], 0, 0.069, paint)
  for (const x of [2.87, 6.82]) {
    for (let i = 0; i < 4; i++) stripe(k, [bay(x, i * 1.165), bay(x + 1.14, (i + 1) * 1.165)], 0, 0.071, paint)
  }
  for (const x of [1.401, 5.382, 9.375]) {
    const arc = (a: number): Vec2 => bay(x - 0.061 + 0.315 * Math.cos(a), 3.703 + 0.335 * Math.sin(a))
    const worn = 'marking:#8e7959'
    stripe(
      k,
      Array.from({ length: 10 }, (_, i) => arc(1.826 + i * 0.471)),
      0,
      0.074,
      worn
    )
    stripe(
      k,
      [bay(x - 0.113, 4.211), bay(x - 0.045, 3.784), bay(x + 0.259, 3.784), bay(x + 0.332, 3.51)],
      0,
      0.071,
      worn
    )
    const [u, v] = bay(x - 0.122, 4.327)
    k.cyl(u, 0.001, v, 0.09, 0.09, 0.007, worn, 8)
  }
  for (const d of [-3.252, -3.103]) stripe(k, [at(-0.845, d + 0.384), at(16.84, d - 0.13)], 0, 0.053, paint)
}

export default {
  *paint(k) {
    pave(
      k,
      [
        at(-5.164, -9.434),
        at(-4.239, -11.925),
        at(16.57, -13.149),
        at(17.441, -2.509),
        at(17.327, 0.222),
        at(12.045, 0.035),
        at(11.113, -0.747),
        at(2.467, -0.748),
        at(-0.051, 0.031),
        at(-2.022, 0.051),
        at(-1.876, 3.456),
        at(-4.948, 3.344),
      ],
      -0.013,
      'asphalt:#cab9ac'
    )
    pave(
      k,
      [
        at(-0.257, -2.948),
        at(17.348, -3.474),
        at(17.269, 0.391),
        at(12.044, 0.059),
        at(11.12, -0.728),
        at(2.532, -0.741),
        at(-0.251, -1.214),
      ],
      -0.008,
      'flags:#d7c4ac'
    )
    pave(
      k,
      [at(-17.817, 11.57), at(-0.862, 10.188), at(-0.854, 11.56), at(-17.792, 12.832)],
      -0.016,
      'flags:#e3d2b4'
    )
    yield
    terrain(k, () => parking(k))
    yield* paintYard(k, garden)
  },
} satisfies Place
