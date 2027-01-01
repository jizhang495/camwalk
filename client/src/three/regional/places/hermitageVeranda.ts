import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { at } from './plans/hermitageVeranda'

// Open paving around the parlour bow, Geograph 3953156. The photographed
// flags meet the mapped edge of the lawn. Keep both college walks clear.
export default {
  paint(k) {
    pave(
      k,
      [
        at(-0.36, 1.43),
        at(6.39, 1.43),
        at(6.39, 0),
        [-269.2, 377.6],
        [-268.3, 378.2],
        [-265.9, 378.5],
        [-263.9, 377.5],
        [-263.1, 376.5],
        [-262.8, 375.3],
        [-261.9, 376.9],
        [-263.6, 379.2],
        [-266.9, 380.4],
        [-270.6, 382.2],
        at(-0.36, 1.58),
      ],
      0.015,
      'flags:#d5c6ae'
    )
    // The listing records coloured tiles. The border and colours are estimates.
    pave(k, [at(-0.36, 0), at(6.39, 0), at(6.39, 1.43), at(-0.36, 1.43)], 0.016, 'flags:#90503a')
    pave(k, [at(-0.22, 0.08), at(6.25, 0.08), at(6.25, 1.12), at(-0.22, 1.12)], 0.022, 'flags:#ccb997')
    for (let i = 0; i < 16; i++) {
      const x = -0.028 + 0.405 * i
      pave(
        k,
        [at(x - 0.17, 0.6), at(x, 0.77), at(x + 0.17, 0.6), at(x, 0.43)],
        0.028,
        i % 2 ? '#7b4239' : '#43494a'
      )
    }
  },
} satisfies Place
