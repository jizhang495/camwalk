import { pickets, shrubs } from '../bramptonGarden'
import type { Place } from '../placePainters'
import { along, boardFence, gravelUV, hedge, pave } from '../placeParts'
import { at, boundary, gate, gault, margin, pales, border } from './plans/sedleyNrap'

export default {
  *paint(k) {
    const apron = [
      at(-0.43, 8.08),
      at(12.52, 7.86),
      at(12.52, -2.26),
      at(8.19, -2.26),
      at(8.19, 0.03),
      at(-0.43, 0.03),
    ]
    pave(k, apron, -0.027, 'gravel:#c5ac86', gravelUV)
    pave(k, [at(1.23, -0.02), at(2.61, -0.02), at(2.61, 7.43), at(1.23, 7.43)], -0.013, 'flags:#c9c4b4')
    pave(k, [at(2.76, 1.58), at(8.17, 1.58), at(8.17, -0.04), at(2.76, -0.04)], -0.012, 'aggregate:#715742')
    boardFence(k, boundary, 1.43, '#8a6f50')
    yield
    along(k, gate, 2.21, (length) => {
      k.box(0, 1.01, 0, length - 0.025, 2.32, 0.099, '#4a2619')
      for (let i = 0; i < 12; i++)
        k.box(
          ((i + 0.5) / 12 - 0.5) * length,
          1.02,
          0.056,
          length / 12 - 0.021,
          2.33,
          0.041,
          'weatheredOak:#613925'
        )
    })
    yield
    pave(
      k,
      [gault(-1.74, 0.02), gault(19.61, 0.02), gault(19.61, 9.53), gault(-1.74, 9.44)],
      -0.027,
      'gravel:#d3b68a',
      gravelUV
    )
    // Back of the bed meets the pickets. The arc leaves a little over
    // three metres between the bed and the planting at the house.
    const island = Array.from({ length: 17 }, (_, i) => {
      const angle = (i * Math.PI) / 16
      return gault(9.19 - 5.47 * Math.cos(angle), 8.32 - 2.63 * Math.sin(angle))
    })
    pave(k, island, -0.012, 'aggregate:#715433')
    for (const [a, b] of [
      [-1.63, 5.43],
      [7.66, 10.37],
      [13.73, 19.36],
    ]) {
      pave(
        k,
        [
          gault(a, 0.01),
          gault(b, 0.01),
          gault(b, 1.38),
          gault(b - 0.47, 1.84),
          gault(a + 0.46, 1.84),
          gault(a, 1.4),
        ],
        -0.012,
        'aggregate:#715433'
      )
    }
    hedge(k, margin, 1.35, 0.56, '#547134')
    yield
    yield* pickets(k, pales)
    yield* shrubs(k, border, 31)
  },
} satisfies Place
