import type { Place } from '../placePainters'
import { along, hedge, pave } from '../placeParts'
import { at, bed, direction, fence, planting, posts } from './plans/perseReception'

// The paved apron joins the curved private drive w4235911 to the
// covered threshold. The private footway w1513929127 remains clear.
export default {
  *paint(k) {
    pave(
      k,
      [
        at(-0.15, 0),
        at(45.6, 0),
        at(45.6, 4.09),
        at(56.27, 4.09),
        at(56.27, 0.04),
        at(61.32, 0.04),
        at(61.32, 5.76),
        at(40.49, 5.54),
        at(25.63, 3.58),
        at(-0.15, 3.18),
      ],
      -0.021,
      'flags:#bdb5a9'
    )
    pave(
      k,
      [
        at(-3.68, 3.23),
        at(-0.15, 3.18),
        at(25.63, 3.58),
        at(40.49, 5.54),
        at(57.44, 5.72),
        at(56.11, 10.42),
        at(49.92, 19.52),
        at(48.96, 27.77),
        at(39.73, 27.77),
        at(39.3, 20.34),
        at(35.55, 12.81),
        at(32.16, 9.16),
        at(-3.68, 8.29),
      ],
      -0.023,
      'aggregate:#868585'
    )
    // The entrance flares out to meet the posts along the grass verge.
    const shoulder = [
      [at(39.73, 27.77), at(48.96, 27.77)],
      [at(38.78, 39), at(46.46, 39)],
      [at(34.825, 56.5), at(42.51, 56.5)],
      [at(38.27, 60.8), at(40.21, 60.8)],
    ]
    for (let i = 1; i < shoulder.length; i++) {
      const [left, right] = shoulder[i]
      pave(k, [...shoulder[i - 1], right, left], -0.023, 'aggregate:#868585')
    }
    hedge(k, planting, 1.513, 1.126, '#63783c')
    yield
    for (const [x, z] of posts) {
      k.box(x, k.ground(x, z) + 0.332, z, 0.175, 0.891, 0.175, 'weatheredOak:#c0b59b', 0, direction)
    }
    // Garden side. Leave the crossing to the offices uninterrupted.
    hedge(k, bed, 0.79, 0.97, '#708146')
    pave(
      k,
      [at(31.54, -28.16), at(50.74, -28.21), at(50.74, -29.61), at(31.54, -29.54)],
      -0.021,
      'flags:#c8c1b5'
    )
    along(k, fence, 2.0, (w) => {
      const white = 'matte:#d6dbd1'
      const n = Math.round(w / 0.19)
      for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n - w / 2, 0.473, 0, 0.125, 0.988, 0.046, white)
      for (const y of [0.32, 0.783]) k.box(0, y, -0.033, w, 0.095, 0.042, white)
    })
  },
} satisfies Place
