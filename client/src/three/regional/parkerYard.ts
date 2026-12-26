import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { brick, gault, onFront, pipe } from './parkerParts'
import { opening, type Opening } from '../blocks/botolphMasonry'
import { slope } from './wesleyCourt'

const felt = 'matte:#75777a'

// Low row across the yards behind 1 to 6 Parker Street. The 2022 survey gives
// 2.6 m and an almost flat roof. No photograph shows it, so its use, the
// boarded doors and the brick are estimates.
export function parkerYard(k: Kit, site: Feature) {
  onFront(k, site, 3, (w, base, grade) => {
    const back = 5.59,
      front = 2.62,
      rear = 2.4,
      n = 8,
      foot = Math.max(grade(1, 0.4), grade(w - 1, 0.4)) + 0.04
    // One pair of boarded leaves, or a single narrow one.
    const boarded = (o: Opening) => {
      const leaves = o.w > 1.5 ? 8 : 5,
        y = (o.sill + o.head) / 2,
        h = o.head - o.sill
      k.box(o.x, y, -0.12, o.w, h, 0.06, '#4d5a55')
      for (let i = 1; i < leaves; i++)
        k.box(
          o.x + (i / leaves - 0.5) * o.w,
          y,
          -0.088,
          i === 4 && leaves > 5 ? 0.03 : 0.014,
          h,
          0.008,
          '#2f3834'
        )
    }
    const holes = Array.from({ length: n }, (_, i) => opening(((i + 0.5) / n) * w, 2.1, foot, 2.12, 0.14))
    brick(k, [0, 0], [w, 0], base, front, gault, holes, boarded)
    brick(k, [w, 0], [w, -back], base, rear, gault)
    brick(
      k,
      [w, -back],
      [0, -back],
      base,
      rear,
      gault,
      [opening(w / 2, 0.95, grade(w / 2, -back - 0.4) + 0.05, 2.05, 0.12)],
      boarded
    )
    brick(k, [0, -back], [0, 0], base, rear, gault)
    k.box(w / 2, front - 0.11, -0.1, w, 0.26, 0.24, gault)
    for (const x of [0.1, w - 0.1]) k.box(x, rear, -back / 2, 0.24, 0.24, back, gault)
    slope(
      k,
      felt,
      [-0.05, front + 0.03, 0.1],
      [w + 0.05, front + 0.03, 0.1],
      [w + 0.05, rear + 0.13, -back - 0.12],
      [-0.05, rear + 0.13, -back - 0.12]
    )
    k.box(w / 2, front, 0.1, w + 0.1, 0.09, 0.05, felt)
    k.box(w / 2, rear + 0.08, -back - 0.12, w + 0.1, 0.1, 0.1, pipe)
  })
  return true
}
