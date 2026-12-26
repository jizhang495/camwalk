import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { kerbside } from '../kerbside'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { shrub } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { bays, bollard, cars, kerbs, lines, magnolia, mouths, on, way } from './plans/milfordStreet'

// Surface of Milford Street. Tarmac pavements, yellow lines on the south side and at the corner of
// 21, a row of cars on the north side, the black post, the magnolia in flower and the full gardens of
// 16 to 20: https://www.geograph.org.uk/photo/6096438 (John Sutton, 24 March 2019). Estimated: the
// west half, where lines and bays begin and end, and the kerb round the public house.
const sides = { [-1]: kerbOf(kerbs[-1], mouths[-1], []), 1: kerbOf(kerbs[1], mouths[1], []) }

const pink = foliage('#dba6b8')
/** Magnolia in flower: low forks, and a round crown which hangs over the pavement above head height. */
function blossom(k: Kit, x: number, z: number) {
  const bark = '#6d6258'
  rigid(k, k.ground(x, z), () => {
    k.rod(x, -0.1, z, x + 0.05, 1.2, z, 0.075, bark, 8)
    for (const [u, y, v] of [
      [-1.3, 2.7, -0.5],
      [1.2, 2.9, 0.5],
      [0.2, 3.3, -0.9],
      [-0.3, 3, 1.1],
      [0.1, 3.7, 0.1],
    ])
      k.rod(x + 0.05, 1.1, z, x + u, y, z + v, 0.035, bark, 6)
    for (const [u, y, v, wide, high, seed] of [
      [-1.35, 2.15, -0.4, 2.3, 1.7, 1],
      [1.25, 2.2, 0.4, 2.2, 1.7, 4],
      [0.1, 2.25, 1.2, 2.1, 1.6, 2],
      [0.2, 2.3, -1.2, 2.1, 1.7, 5],
      [0, 2.9, 0, 2.6, 1.9, 3],
    ])
      leafyShrub(k, [x + u, y, z + v], wide, high, pink, { seed, size: 0.3, cards: 170 })
  })
}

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
    blossom(k, ...magnolia)
    // Along the garden walls. Clear of the paths to the doors.
    for (const [s, r, size, tint] of [
      [8.7, 5.35, 1.05, '#46653a'],
      [11.2, 5.5, 0.75, '#6f8a45'],
      [18, 5.6, 0.9, '#587a40'],
      [20.2, 6.2, 0.6, '#8a8f4d'],
      [22.6, 5.4, 0.7, '#5d7f45'],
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
