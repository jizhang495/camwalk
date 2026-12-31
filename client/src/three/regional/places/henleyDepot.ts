import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import { alongParts, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard, stripe } from '../yardParts'
import { at, bins, flood, gate, guardsByDoors, wicket } from './plans/henleyDepot'

// Visitor spaces by the offices. Behind the gate, two facing banks
// of bays approach the larger shutter on w171931881.
function yard(k: Kit) {
  pave(
    k,
    [
      at(-41.78, -4.95),
      at(-0.07, -4.253),
      at(0, 0),
      at(14.02, 0),
      at(14.16, -3.88),
      at(15.57, -3.83),
      at(16.324, -19.8),
      at(23.68, -19.638),
      at(34.631, 7.232),
      at(34.411, 16.833),
      at(18.429, 20.465),
      at(13.12, 20.58),
      at(-1.1, 22),
      at(-3.62, 31.721),
      at(-38.73, 32.019),
      at(-40.91, 18.533),
    ],
    -0.033,
    'asphalt:#7d7a78'
  )
  const mark = (a: Vec2, b: Vec2) =>
    stripe(k, [a, b], [0, Math.hypot(a[0] - b[0], a[1] - b[1])], 0, {
      wide: 0.077,
      finish: 'marking:#cfcabc',
      y: -0.013,
    })
  for (let i = 0; i < 6; i++) {
    const z = -18.718 + 2.548 * i
    mark(at(18.782, z), at(23.654, z))
  }
  mark(at(23.654, -18.718), at(23.654, -5.978))
  for (let i = 0; i < 9; i++) {
    const x = -24.916 + 2.533 * i
    mark(at(x, 9.982), at(x, 14.961))
    mark(at(x, 22.036), at(x, 26.962))
  }
  mark(at(-24.916, 9.982), at(-4.652, 9.982))
  mark(at(-24.916, 26.962), at(-4.652, 26.962))
}

function* gates(k: Kit, line: Vec2[], wide: boolean) {
  const blue = 'metal:#34354a'
  yield* alongParts(k, line, 2.249, (w, _i, last) => {
    k.box(-w / 2, 1.286, 0, 0.134, 2.88, 0.182, blue)
    if (last) k.box(w / 2, 1.286, 0, 0.134, 2.88, 0.182, blue)
    const n = Math.round(w / 0.157)
    for (let j = 1; j < n; j++) k.box(w * (j / n - 0.5), 1.361, 0, 0.053, 2.491, 0.055, blue)
    for (const y of [0.127, 1.143, 2.644]) k.box(0, y, 0, w, 0.084, 0.109, blue)
    if (wide) k.box(0, 0.364, 0, w, 0.443, 0.074, blue)
    else for (let i = 0; i < 9; i++) k.box(0, 0.187 + i * 0.257, 0, w, 0.032, 0.063, blue)
  })
}

export default {
  *paint(k) {
    yard(k)
    for (const line of guardsByDoors)
      yield* alongParts(k, line, 1.457, (w, _i, last) => {
        const steel = 'metal:#373a3c'
        k.box(0, 0.627, 0, w, 0.196, 0.099, steel)
        k.box(-w / 2, 0.269, 0, 0.113, 0.914, 0.109, steel)
        if (last) k.box(w / 2, 0.269, 0, 0.113, 0.914, 0.109, steel)
      })
    yield* gates(k, gate, true)
    yield* gates(k, wicket, false)
    yield* paintYard(k, bins)
    stand(k, flood, 0.27, () => {
      k.cyl(0, 2.909, 0, 0.047, 0.061, 6.142, 'metal:#454342', 7)
      k.box(0, 5.801, 0, 0.796, 0.072, 0.072, '#423e3e')
      for (const s of [-1, 1]) {
        k.box(s * 0.214, 5.996, 0, 0.319, 0.293, 0.181, 'metal:#484742', 0.222, s * 0.411)
        k.box(s * 0.257, 5.974, 0.085, 0.271, 0.239, 0.021, '#bdb9a3', 0.222, s * 0.411)
      }
    })
  },
} satisfies Place
