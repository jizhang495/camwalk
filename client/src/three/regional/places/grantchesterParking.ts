import type { Kit } from '../../kit'
import { bay, dashes, mark, noWaiting } from '../laidPavement'
import { edge } from '../laidStreet'
import { parked, plate } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { cars, east, sign, street, west } from './plans/grantchesterParking'

// Pairs of white triangles on the approach to the Co-op. The
// dashed parking bay follows the west kerb.
// https://www.geograph.org.uk/photo/7191671
function approach(k: Kit) {
  const { at } = street
  for (const dir of [-1, 1]) {
    for (const r of dir > 0 ? [-2.398, -1.411] : [-0.274, 0.68]) {
      const s = 36.72 - dir * 1.622
      pave(k, [at(s, r - 0.284), at(s, r + 0.284), at(s + dir * 0.822, r)], 0.003, 'marking:#dad8ca')
    }
  }
  mark(k, [at(32.48, -0.629), at(34.115, -0.868), at(35.844, -0.926), at(38.73, -0.778)])
  dashes(k, [at(29.72, -0.348), at(32.21, -0.591)], 1.22, 1.06)
  bay(k, edge(street, west, 44.418, 30.468), 1.808)
}

export default {
  *paint(k) {
    approach(k)
    plate(k, sign, street.yaw(37.95) + Math.PI)
    // The yellow lines on the east kerb break at the Lammas Field entrance.
    noWaiting(k, edge(street, east, 28.841, 82.814))
    noWaiting(k, edge(street, east, 89.414, 138.306))
    yield
    for (let i = 0; i < cars.length; i += 3) {
      parked(k, cars.slice(i, i + 3))
      yield
    }
  },
} satisfies Place
