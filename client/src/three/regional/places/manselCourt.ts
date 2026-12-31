import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard, stripe } from '../yardParts'
import { at, garden } from './plans/manselCourt'

export default {
  *paint(k) {
    // The forecourt and the adjoining footway are almost flush.
    pave(
      k,
      [at(0.03, -0.23), at(35.896, -0.23), at(35.896, -3.318), at(0.03, -1.794)],
      -0.014,
      'asphalt:#bab2a3'
    )
    pave(
      k,
      [at(21.676, -1.834), at(26.046, -1.994), at(26.046, 1.929), at(21.676, 1.929)],
      -0.009,
      'flags:#ded5c0'
    )
    yield
    // Parking extends from w121179190. Keep the entrance end and a
    // wider transfer strip beside the first space clear.
    pave(
      k,
      [at(29.039, 10.539), at(36.38, 10.539), at(35.617, 28.883), at(29.039, 28.883)],
      -0.015,
      'asphalt:#b2aaa0'
    )
    for (const d of [10.646, 13.243, 14.438, 17.006, 19.557, 22.098, 24.673, 27.236])
      stripe(k, [at(29.479, d), at(34.007, d)], [0, 4.528], 0, { wide: 0.061 })
    for (let i = 0; i < 4; i++)
      stripe(k, [at(29.479 + i * 1.13, 13.243), at(30.609 + i * 1.13, 14.438)], [0, 1.645], 0, { wide: 0.057 })
    yield* paintYard(k, garden)
  },
} satisfies Place
