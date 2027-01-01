import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../homeFinish'
import { buff } from '../orchardAsterParts'
import { door, gardenRails, light, pipe } from '../orchardFacades'
import { bentRoof } from '../orchardSweetpeaBends'
import { chalk, slate, trim } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, rails } from './plans/orchardIceniPairs'

function truss(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    const wood = 'enamel:#f5efe2'
    for (const s of [-1, 1]) {
      k.box(0.927 * s, 2.398, 0.617, 0.123, 0.108, 1.48, wood)
      k.box(s * 0.534, 2.964, 0.587, 1.552, 0.124, 1.534, slate, 0, 0, -s * 0.733)
      k.box(s * 0.49, 2.838, 1.296, 1.422, 0.101, 0.109, wood, 0, 0, -s * 0.764)
      k.box(s * 0.253, 2.607, 1.291, 0.688, 0.084, 0.088, wood, 0, 0, s * 0.779)
      k.box(s * 0.884, 2.109, 0.443, 0.074, 0.09, 1.097, wood, -0.53)
    }
    k.box(0, 2.381, 1.287, 1.953, 0.11, 0.126, wood)
    k.box(0, 2.868, 1.288, 0.086, 0.898, 0.098, wood)
  })
}
function pair(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const timber = site.id === 'w192671135' || site.id === 'w262289385'
  const first = site.id === 'w262289385' || site.id === 'w192671079'
  const last = site.id === 'w192671135' || site.id === 'w868757918'
  const front = timber ? 0 : 2
  const h = timber ? 5.436 : 5.343,
    top = timber ? 8.495 : 8.365
  const colour = first || last ? buff : chalk
  bentRoof(
    k,
    timber ? [a, b, c, d] : [c, d, a, b],
    h,
    top,
    colour.tint,
    slate,
    first ? 'left' : last ? 'right' : undefined
  )
  walls(k, site, h, ({ w }, base, i) => {
    if (
      i !== front &&
      i !== (front + 2) % 4 &&
      !((first && i === (front + 3) % 4) || (last && i === (front + 1) % 4))
    )
      return
    panel(k, -w / 2, w / 2, base, h, 0, colour)
    const side = (last && timber) || (!first && !last) ? -1 : 1
    if (i === front) {
      const x = side * (w / 2 - (timber ? 1.721 : 1.16))
      const main = -side * (w / 2 - 1.624)
      const finish = timber ? (first ? '#56304a' : '#184f3e') : first ? '#8d2626' : last ? '#ddd9c9' : '#244339'
      door(k, x, 'enamel:' + finish, 'long', false)
      k.box(0, h, 0.1, w, 0.109, 0.216, 'metal:#4b4644')
      for (const y of [1.513, 4.331]) {
        const width = timber && y > 3 ? 1.621 : 1.177
        light(k, main, y, width, 1.091, timber && y > 3 ? 3 : 2)
        if (!timber) k.box(main, y - 0.616, 0.093, width + 0.102, 0.141, 0.204, trim)
      }
      light(k, x, 4.364, 0.583, 1.075, 1)
      if (first || last) pipe(k, (first ? -1 : 1) * (w / 2 - 0.217), h)
      if (timber) truss(k, x)
      else {
        k.box(x, 2.336, 0.401, 1.838, 0.172, 0.944, 'enamel:#ede8da')
        k.box(x, 2.453, 0.396, 1.946, 0.083, 1.062, 'metal:#666663')
      }
    } else if (i === (front + 2) % 4) {
      light(k, 1.177 * side, 1.461)
      light(k, 0.991 * side, 4.301, 1.344, 1.181)
      light(k, -1.138 * side, 4.301, 0.624, 1.079, 1)
      door(k, -1.235 * side, 'enamel:#ebe4d6', 'single', false)
    }
  })
}

export default {
  homes: { w192671079: pair, w192671135: pair, w262289385: pair, w868757918: pair, w868757919: pair },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
  },
} satisfies Place
