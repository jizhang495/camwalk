import type { Vec2 } from '../../../geo'
import { rigid, terrain } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import { kerbside } from '../kerbside'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { palings, stripe } from '../yardParts'
import {
  axis,
  bays,
  boards,
  cars,
  fence,
  hedge,
  ivy,
  lines,
  north,
  on,
  sign,
  south,
  stone,
  stub,
  wall,
} from './plans/vicarageTerrace'

// The street of Vicarage Terrace. West end, wall, hedge, bare soil, boards, the tree full of ivy and
// the marks on the road: https://www.geograph.org.uk/photo/7075561 (John Sutton, 20 January 2022).
// Setts in the gutter and the boards at the east end: https://www.geograph.org.uk/photo/6084091
// (John Sutton, 10 March 2019). Estimated: where the lines and the setts begin and end, the plants on
// the soil, and the boards on the reach between number 1 and the end house.
const way = 'w3987025'
const mouth: Vec2[] = [
  [0, 6.5],
  [138.6, 144.9],
]
const edges = { [-1]: north, 1: south },
  left = kerbOf(north, mouth, []),
  right = kerbOf(south, mouth, [])
const buff = coat('gault:#a8955f').tint,
  cap = coat('gault:#988658').tint
const soil = 'aggregate:#5f5040'

export default {
  ribbon(k, f, index, section) {
    if (f.id !== way) return
    kerbside(k, f, index, section, -1, left)
    kerbside(k, f, index, section, 1, right)
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, way, edges, lines, bays, { [-1]: left, 1: right })
    // Granite setts along the north kerb, from the end of the hedge to Sturton Street.
    stripe(k, axis, [104, 128], -1.42, { wide: 0.5, finish: 'setts:#a9a59c', y: -0.004 })
    yield
    // Bare soil before the fence, as far as the day centre.
    pave(k, [on(49, 4.36).at, on(60.9, 4.44).at, [1445.6, -144.6], [1433.3, -144.6]], 0.012, soil)
    yield
    // The wall follows the ground in short lengths under a rounded coping.
    const [corner, start, bend, end] = wall.line
    along(k, [corner, start, bend], 3, (size) => {
      k.box(0, wall.high / 2 - 0.2, 0, size + 0.01, wall.high + 0.28, 0.23, buff)
      k.box(0, wall.high - 0.06, 0, size + 0.01, 0.07, 0.29, cap)
      k.box(0, wall.high + 0.01, 0, size + 0.01, 0.08, 0.2, cap)
    })
    let step = 0
    const drop = 0.9
    along(k, [bend, end], drop, (size) => {
      const high = wall.high - ((wall.high - wall.low) * ++step) / 5
      k.box(0, high / 2 - 0.2, 0, size + 0.01, high + 0.28, 0.23, buff)
      k.box(0, high - 0.06, 0, size + 0.01, 0.07, 0.29, cap)
      k.box(0, high + 0.01, 0, size + 0.01, 0.08, 0.2, cap)
    })
    yield
    thicket(k, hedge.line, hedge.deep, hedge.high, { sprays: 6 })
    yield
    palings(k, fence.line, fence.high, '#857a66')
    palings(k, boards.line, boards.high, '#8d7c61')
    yield
    // Ivy up the stem, weeds at its foot and along the wall.
    const [x, z] = ivy.at
    rigid(k, k.ground(x, z), () => {
      for (const [u, y, v, wide, high, seed] of [
        [0, -0.05, 0, ivy.wide, 3.1, 3],
        [0.12, 2.2, -0.1, 1.55, 2.7, 6],
        [-0.15, 4, 0.05, 1.3, 2.4, 1],
      ])
        leafyShrub(k, [x + u, y, z + v], wide, high, foliage('#59733f'), { seed, size: 0.32, cards: 130 })
    })
    for (const [u, v, size] of [
      [1442.1, -144.95, 0.6],
      [1440.2, -145.1, 0.45],
      [1437.4, -145, 0.55],
      [1435, -145.2, 0.4],
      [1444.6, -145.1, 0.5],
      // Weeds between the wall and the kerb.
      ...[14, 19.5, 23, 28.5, 31, 36.5, 41, 43.5, 47, 50.5, 54].map((s, i) => [
        ...on(s, -1.99).at,
        0.24 + (i % 3) * 0.07,
      ]),
    ])
      rigid(k, k.ground(u, v), () =>
        leafyShrub(k, [u, -0.05, v], 0.9 * size + 0.2, size, foliage('#6f8f4a'), {
          seed: u % 6,
          size: 0.22,
          cards: size < 0.4 ? 12 : 26,
        })
      )
    yield
    terrain(k, () => {
      const post = (p: Vec2, paint: () => void) => k.at(p[0], 0, p[1], 0, paint)
      post(sign, () => {
        k.cyl(0, 1.15, 0, 0.032, 0.032, 2.35, '#8b8e8f', 8)
        k.box(-0.045, 2.12, 0, 0.012, 0.42, 0.24, '#e8e6df')
        k.box(-0.053, 2.02, 0, 0.006, 0.16, 0.2, '#2f4f94')
      })
      post(stone, () => {
        k.cyl(0, 0.17, 0, 0.1, 0.12, 0.38, 'stone:#c2b79a', 8)
        k.cyl(0, 0.37, 0, 0.05, 0.1, 0.05, 'stone:#c2b79a', 8)
      })
      post(stub, () => k.box(0, 0.3, 0, 0.16, 0.66, 0.14, 'matte:#6b5f4e', 0.06, 0.3))
    })
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
  },
} satisfies Place
