import type { Kit } from '../../kit'
import type { Point } from '../magdaleneRiver'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { grounds, yucca } from './plans/chestertonGardens'

// The small blue-green rosette in front of the dark leaves at No. 24.
// Its long folded blades bend outwards at the base of the crown.
// https://www.rightmove.co.uk/house-prices/details/7f47219f-fc8f-4fa2-a949-e5ccebda5795
function blades(k: Kit) {
  const stem = 0.306
  k.cyl(0, stem / 2, 0, 0.056, 0.074, stem, 'bark:#6a573a', 6)
  const colours = ['#6a8e75', '#486c62', '#829272', '#7b9183']
  for (let i = 0; i < 29; i++) {
    const pitch = (i + 0.5) / 29
    const reach = 0.29 + pitch * 0.492
    const rise = 0.921 - pitch * 0.703
    const width = 0.048 - 0.014 * pitch
    k.at(0, stem, 0, i * 2.39996, () => {
      const a: Point = [0, 0, 0],
        tip: Point = [0, rise, reach]
      const l: Point = [-width, rise * 0.743 + 0.132, reach * 0.456]
      const r: Point = [width, l[1], l[2]]
      const spine: Point = [0, l[1] + 0.027, l[2] - 0.012]
      for (const [v, w] of [
        [a, l],
        [l, tip],
        [tip, r],
        [r, a],
      ]) {
        k.tri(v, w, spine, colours[i % 4])
        k.tri(w, v, spine, '#4a675d')
      }
    })
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, grounds)
    stand(k, yucca, 0, () => blades(k))
  },
} satisfies Place
