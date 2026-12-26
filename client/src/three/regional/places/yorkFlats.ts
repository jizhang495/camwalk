import { terrain, type Kit } from '../../kit'
import { coat } from '../homeFinish'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { gardenWall, hedge, pave, shrub } from '../placeParts'
import { border, cars, hedges, lamps, paving, planter, shrubs, west } from './plans/yorkFlats'

// Car park of the flats at 46 to 88 York Terrace: brown block paving, clipped shrubs before the
// ground floor, black lamps with a round head, and a birch by the drive.
//
// Seen in listing pictures, looked at only: https://www.rightmove.co.uk/properties/166905551
// (2025), .../147560693 (2024) and .../171835562 (2026).
// Estimated: the west and north edges with their tall hedge, the ground behind the building,
// the exact place of each lamp, and which bays are taken.
const blocks = 'herringbone:#dcd8c6',
  black = '#1f2123'

/** Black column with a drum on top. */
function lamp(k: Kit) {
  k.cyl(0, 0.5, 0, 0.065, 0.075, 1.1, black, 10)
  k.cyl(0, 2.2, 0, 0.04, 0.05, 3.4, black, 8)
  k.cyl(0, 3.98, 0, 0.13, 0.1, 0.2, black, 12)
  k.cyl(0, 4.12, 0, 0.15, 0.15, 0.1, 'glass:#d5d2c4', 12)
  k.cyl(0, 4.2, 0, 0.2, 0.2, 0.06, black, 12)
}

export default {
  ribbon() {},
  *paint(k) {
    pave(k, paving, -0.012, blocks)
    yield
    pave(k, [west(-1.4, 5.1), west(15.4, 5.1), west(15.4, 0.02), west(-1.4, 0.02)], -0.02, 'aggregate:#6f5d49')
    yield
    for (const line of hedges) hedge(k, line, 1, 0.75, '#7d9660')
    hedge(k, border, 1.9, 0.85, '#5e8249')
    yield
    gardenWall(k, planter, 0.9, coat('gault:#ecca90').tint, coat('gault:#dcb87c').tint, 0.22)
    for (const [x, z] of lamps) terrain(k, () => k.at(x, 0, z, 0, () => lamp(k)))
    for (const [at, size, tint] of shrubs) shrub(k, ...at, size, tint)
    yield
    for (const car of cars) parkedCar(k, car)
  },
} satisfies Place
