import { terrain } from '../../kit'
import { mark, paintFittings } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { circle, fittings, yard } from './plans/graftonWest'

// Square at Fitzroy Street and the lanes behind the Grafton Centre. The plan names the photographs.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    // Rings of setts round a darker middle, flush with the slabs
    const {
      at: [x, z],
      r,
    } = circle
    terrain(k, () => {
      const rings: [number, number, string][] = [[0, 1.1, 'setts:#8d8780'], [1.1, 3.9, 'setts:#b4aba0'], [3.9, r, 'setts:#8d8780']] // prettier-ignore
      for (const [from, to, finish] of rings)
        for (let i = 0; i < 28; i++) {
          const at = (t: number, s: number): [number, number, number] => {
            const a = (t / 28) * Math.PI * 2
            return [x + Math.cos(a) * s, -0.003, z - Math.sin(a) * s]
          }
          if (from) k.tri(at(i, from), at(i, to), at(i + 1, to), finish)
          if (from) k.tri(at(i, from), at(i + 1, to), at(i + 1, from), finish)
          else k.tri([x, -0.003, z], at(i, to), at(i + 1, to), finish)
        }
    })
    yield
    yield* paintFittings(k, fittings)
    for (const z of [-395.1, -398, -400.9, -403.8, -406.7])
      mark(k, [[973.8, z], [978.6, z - 0.6]], { wide: 0.09, y: -0.018 }) // prettier-ignore
  },
} satisfies Place
