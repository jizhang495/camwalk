import { rigid, type Kit } from '../../kit'
import { pavementLift } from '../../pavementHeight'
import { dashes, noWaiting, twenty } from '../laidPavement'
import { edge } from '../laidStreet'
import { parked, plate } from '../parkerFurniture'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { lightBicycle } from '../stEdmundsCycles'
import { cars, cycles, north, parkingSign, south, street } from './plans/mertonStreet'

const { at } = street

// The brick table, three triangles and reinstated strip are visible
// from the Grantchester Street mouth. N Chadwick, Geograph 6017269.
function table(k: Kit) {
  pave(k, [at(98.1, -4.08), at(103.2, -4.06), at(103.2, 0.96), at(98.1, 0.75)], -0.002, 'setts:#ab9b88')
  for (const r of [-3.08, -1.58, -0.08])
    pave(k, [at(98.16, r - 0.24), at(98.16, r + 0.24), at(98.84, r)], 0.003, 'marking:#dcd8cb')
}

export default {
  *paint(k) {
    table(k)
    // Bends in the double yellows leave both side streets open.
    for (const [a, b] of [
      [2, 13.8],
      [23, 60.9],
      [70.05, 102.5],
    ])
      noWaiting(k, edge(street, north, a, b))
    for (const [a, b] of [
      [32.8, 1.6],
      [102.5, 92.3],
    ])
      noWaiting(k, edge(street, south, a, b))
    dashes(k, [at(33.1, -1.44), at(92.1, -1.44)], 0.56, 0.84, 0.064, 'marking:#a5a298')
    yield
    for (const dir of [-1, 1]) twenty(k, (x, y) => at(46.8 + dir * y, -2.68 - dir * 0.65 + x * dir * 0.73))
    plate(k, parkingSign, street.yaw(94.48) - Math.PI / 2)
    yield
    for (let i = 0; i < cars.length; i += 3) {
      parked(k, cars.slice(i, i + 3))
      yield
    }
    for (const {
      at: [x, z],
      yaw,
      kind,
    } of cycles) {
      rigid(k, k.ground(x, z) + pavementLift(x, z), () => k.at(x, 0, z, yaw, () => lightBicycle(k, kind)))
      yield
    }
  },
} satisfies Place
