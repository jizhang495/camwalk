import { rigid, type Kit } from '../../kit'
import { fronds } from '../cordyline'
import type { Place } from '../placePainters'
import { shrub } from '../placeParts'
import { paintYard } from '../yardParts'
import { at, yard } from './plans/miltonGuest'

function palms(k: Kit) {
  k.box(0, 0.282, 0, 0.584, 0.661, 0.584, 'matte:#896544')
  for (const y of [0.091, 0.23, 0.372, 0.512, 0.602]) k.box(0, y, 0, 0.61, 0.046, 0.61, 'matte:#a37b54')
  for (const [x, h, scale] of [
    [0.073, 2.766, 1.219],
    [-0.153, 1.995, 1.144],
    [-0.561, 1.306, 0.968],
  ]) {
    k.cyl(x, (h + 0.113) / 2, 0, 0.043, 0.081, h - 0.103, 'matte:#705437', 7)
    fronds(k, x, h, 0, scale)
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    const [x, z] = at(2.22, -0.984)
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, Math.atan2(4.4, 5.3), () => palms(k)))
    yield
    const urn = at(3.69, -1.219)
    rigid(k, k.ground(...urn), () => {
      k.cyl(urn[0], 0.193, urn[1], 0.301, 0.143, 0.543, 'matte:#262528', 10)
      k.cyl(urn[0], 0.531, urn[1], 0.242, 0.302, 0.147, 'matte:#343337', 10)
      k.cyl(urn[0], 0.619, urn[1], 0.266, 0.266, 0.053, 'matte:#1e2224', 10)
    })
    k.at(0, 0.566, 0, 0, () => shrub(k, ...urn, 0.555, '#446222'))
  },
} satisfies Place
