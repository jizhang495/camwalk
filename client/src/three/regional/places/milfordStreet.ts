import { rigid, terrain } from '../../kit'
import { kerbside } from '../kerbside'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { shrub } from '../placeParts'
import { sapling } from '../ruralParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { bays, bollard, cars, kerbs, lines, magnolia, mouths, on, way } from './plans/milfordStreet'

// Surface of Milford Street. Tarmac pavements, yellow lines on the south side and at the corner of
// 21, a row of cars on the north side, the black post, the magnolia in flower and the full gardens of
// 16 to 20: https://www.geograph.org.uk/photo/6096438 (John Sutton, 24 March 2019). Estimated: the
// west half, where lines and bays begin and end, and the kerb round the public house.
const sides = { [-1]: kerbOf(kerbs[-1], mouths[-1], []), 1: kerbOf(kerbs[1], mouths[1], []) }

export default {
  ribbon(k, f, index, section) {
    if (f.id !== way) return
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, way, kerbs, lines, bays, sides)
    yield
    rigid(k, k.ground(...bollard), () => {
      const [x, z] = bollard
      k.cyl(x, 0.4, z, 0.065, 0.085, 0.96, 'enamel:#1f2224', 10)
      k.cyl(x, 0.9, z, 0.085, 0.07, 0.07, 'enamel:#1f2224', 10)
      k.cyl(x, 0.965, z, 0.03, 0.08, 0.06, 'enamel:#1f2224', 10)
    })
    sapling(k, ...magnolia, 3.5, 2.6, ['#d9a3b5', '#e6bcc8', '#cf8fa6', '#ecd0d6'])
    // Along the garden walls. Clear of the paths to the doors.
    for (const [s, r, size, tint] of [
      [8.2, 6.3, 0.8, '#4f7040'],
      [12.4, 5.5, 0.75, '#6f8a45'],
      [16.9, 5.6, 0.9, '#587a40'],
      [18.4, 6.2, 0.6, '#8a8f4d'],
      [23.4, 5.4, 0.7, '#5d7f45'],
      [29.6, 5.5, 0.85, '#4f7040'],
      [34.6, 5.6, 0.7, '#7a8c48'],
      [40.3, 5.6, 0.75, '#587a40'],
    ] as const)
      shrub(k, ...on(s, r).at, size, tint)
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
  },
} satisfies Place
