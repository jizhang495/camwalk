import type { Vec2 } from '../../../geo'
import { rigid } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { closeBoards } from '../closeBoards'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { bed, boards, cars, yard } from './plans/ainsworthCourt'

// Ainsworth Court has no photograph. The mapped surface is asphalt. The Environment Agency
// 1 m height survey of 11 December 2019 shows open level ground from wall to wall, a low
// bed on the north side of the way in, two cars and a fence behind the south-west corner.
// Estimated: the edges of the tarmac, the plants, the boards and the places of the cars.
const tarmac = 'asphalt:#b9b4ab',
  setts = 'setts:#a59c90'
const leaf = ['#5c7a40', '#6d8747', '#4c6a3c']

export default {
  ribbon(k, f, index, { point, half, d }) {
    streetParking(k, f.id, index)
    const band = (t: number, u: number, y: number, finish: string) => {
      const a = point(t, -half, y),
        b = point(u, half, y)
      k.tri(a, point(t, half, y), b, finish)
      k.tri(a, b, point(u, -half, y), finish)
    }
    const n = Math.max(1, Math.ceil(d / 6))
    for (let i = 0; i < n; i++) band(i / n, (i + 1) / n, -0.009, tarmac)
    // Two rows of setts where the yard begins, behind the pavement of the street
    band(4.9 / d, 5.3 / d, -0.004, setts)
  },
  *paint(k) {
    pave(k, yard, -0.013, tarmac)
    pave(k, bed, 0.01, 'soil:#5b4a3c')
    along(k, [...bed, bed[0]], 2, (size) => k.box(0, 0, 0, size + 0.04, 0.12, 0.1, 'stone:#a9a49a'))
    yield
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) / 8
      const at: Vec2 = [1669.7 + 9.1 * t, 135.95 + 1.1 * t]
      const size = 0.8 + ((i * 5) % 4) * 0.12
      rigid(k, k.ground(...at), () =>
        leafyShrub(k, [at[0], -0.04, at[1]], 1.2 * size, 0.85 * size, foliage(leaf[i % 3]), {
          seed: i * 2.1,
          cards: 70,
          size: 0.3,
        })
      )
    }
    yield
    closeBoards(k, boards, 1.7, ['#857460', '#92806a', '#7b6b58'])
    yield
    for (const car of cars) {
      parkedCar(k, car)
      yield
    }
  },
} satisfies Place
