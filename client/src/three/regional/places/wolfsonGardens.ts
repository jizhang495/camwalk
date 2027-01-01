import { rigid } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { bench } from '../wychfieldParts'
import { gardenHouse } from '../wolfsonGardensParts'
import { barton, bed, norton, seat, seatWidth, toda, yews } from './plans/wolfsonGardens'

// Wolfson Accommodation Guide 2026–27, p. 8. Narrow evergreens and
// mixed low planting flank the seat. At Barton the middle window is
// mostly behind a tall shrub, with a looser spread towards the south.
const shrubs = [
  [norton.at(-6.83, 2.08), 1.04],
  [norton.at(-5.23, 1.83), 1.43],
  [norton.at(-2.58, 1.92), 1.31],
  [norton.at(-1.57, 2.11), 1.85],
  [norton.at(0.44, 1.34), 0.82],
  [norton.at(1.37, 1.1), 0.69],
  [norton.at(2.59, 0.98), 1.38],
  [norton.at(3.64, 0.84), 2.27],
  [norton.at(4.67, 0.85), 1.84],
  [norton.at(5.78, 0.6), 1.22],
  [norton.at(2.22, 6.58), 1.21],
  [norton.at(3.87, 7.64), 1.65],
  [norton.at(3.06, 8.92), 1.17],
  [norton.at(3.48, 10.14), 0.87],
  [barton.at(4.18, 1.34), 2.65],
  [barton.at(5.04, 1.14), 1.1],
  [barton.at(6.38, 1.27), 1.61],
  [barton.at(7.28, 1.94), 1.78],
  [barton.at(0.62, 0.76), 1.08],
  [barton.at(10.0, 0.57), 0.74],
  [barton.at(10.95, 3.51), 1.26],
  [barton.at(11.3, 4.52), 1.37],
  [barton.at(11.44, 5.82), 1.75],
  [barton.at(11.2, 6.89), 1.01],
  [barton.at(11.42, 7.74), 1.19],
  [barton.at(11.22, 9.46), 1.66],
  [barton.at(10.97, 10.68), 0.89],
  [barton.at(10.84, 11.61), 1.07],
] as const

export default {
  homes: {
    w117302487: gardenHouse,
    w137260113: gardenHouse,
    w24620650: gardenHouse,
    w24620676: gardenHouse,
  },
  *paint(k) {
    const n = norton.at
    pave(
      k,
      [
        n(-6.03, 2.43),
        n(-1.14, 2.43),
        n(-0.16, 3.93),
        n(1.79, 6.11),
        n(2.19, 8.21),
        n(2.12, 10.53),
        n(1.51, 12.88),
        n(-6.06, 12.88),
        n(-6.44, 8.77),
        n(-6.15, 5.71),
      ],
      -0.023,
      'flags:#c2b6aa'
    )
    // The flags turn around a darker area laid in small blocks.
    pave(
      k,
      [
        n(-6.07, 7.6),
        n(-1.17, 7.33),
        n(0.08, 7.89),
        n(0.91, 9.03),
        n(1.2, 10.68),
        n(0.77, 12.88),
        n(-6.06, 12.88),
      ],
      -0.016,
      'herringbone:#ac9181'
    )
    rigid(k, k.ground(...seat), () =>
      k.at(seat[0], 0, seat[1], norton.yaw(0), () => bench(k, seatWidth, '#654f37'))
    )
    const b = barton.at
    pave(
      k,
      [b(10.56, 2.84), b(11.93, 2.85), b(12.21, 8.72), b(11.36, 12.24), b(10.31, 12.16), b(10.66, 7.35)],
      -0.021,
      'soil:#5b4a3c'
    )
    yield

    const t = toda.at
    pave(k, [t(-0.38, 0), t(3.01, 0), t(3.23, 5.49), t(-0.5, 5.49)], -0.023, 'flags:#c9bfb0')
    rigid(k, k.ground(...bed), () =>
      k.at(bed[0], 0, bed[1], toda.yaw(0), () => {
        k.box(0, 0.13, 0, 0.83, 0.48, 3.36, 'paintedStock:#af957c')
        k.box(0, 0.38, 0, 0.89, 0.074, 3.42, 'portland:#c9b799')
        k.box(0, 0.42, 0, 0.72, 0.028, 3.24, '#594435')
        for (let i = 0; i < 5; i++)
          leafyShrub(
            k,
            [0, 0.4, (i - 2) * 0.62],
            0.8,
            i === 4 ? 1.2 : 0.49,
            foliage(i % 2 ? '#547441' : '#375936'),
            { seed: i }
          )
      })
    )
    yield
    for (const [[x, z], h, w] of yews) {
      rigid(k, k.ground(x, z), () => {
        k.cyl(x, h * 0.43, z, w * 0.34, w * 0.43, h * 0.92, 'foliage:#465e38', 9)
        leafyShrub(k, [x, -0.06, z], w * 1.14, h, foliage('#455e36'), { cards: 118, size: 0.33, sides: 8 })
      })
      yield
    }
    const tints = ['#5c6733', '#455b35', '#72854c', '#385334', '#688452']
    for (const [i, [[x, z], size]] of shrubs.entries()) {
      shrub(k, x, z, size, tints[i % 5])
      if (i % 4 === 3) yield
    }
  },
} satisfies Place
