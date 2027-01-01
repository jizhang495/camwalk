import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { length, yawOf } from '../../roadPlan'
import type { Place } from '../placePainters'
import { sheet, type P3 } from '../placeParts'
import { rows } from './plans/chisholmJetty'

// Chisholm Trail Jetty. The west view shows an inclined balustrade,
// a pale fascia just above the river and a four-chevron fender. Estimate
// the bay pitch and post sizes from the view down from the high bridge.
// https://www.geograph.org.uk/photo/7854023
// https://www.geograph.org.uk/photo/7989823
// https://www.geograph.org.uk/photo/7056787
const steel = 'metal:#acb7bc',
  shade = 'metal:#637075'
const face = 'castConcrete:#9c9f9f'
const depth = 0.27
const below = ([x, y, z]: P3): P3 => [x, y - depth, z]

function rail(k: Kit, p: P3, q: P3, side: number, last: boolean) {
  const a: Vec2 = [p[0], p[2]],
    b: Vec2 = [q[0], q[2]]
  const d = length(a, b),
    dy = q[1] - p[1],
    lean = side * 0.143
  k.at(...p, yawOf(a, b), () => {
    k.rod(0, 1.14, lean, d, dy + 1.14, lean, 0.036, steel, 7)
    for (const y of [0.11, 0.91])
      k.box(
        d / 2,
        dy / 2 + y,
        (lean * y) / 1.14,
        Math.hypot(d, dy),
        0.042,
        0.047,
        shade,
        0,
        0,
        Math.atan2(dy, d)
      )
    const bars = Math.ceil(d / 0.139),
      tilt = Math.atan2(lean, 1.14)
    for (let i = 0; i <= bars; i++) {
      const t = i / bars
      if (i === 0 || (last && i === bars)) k.box(t * d, t * dy + 0.55, lean / 2, 0.061, 1.2, 0.053, steel, tilt)
      else if (i < bars) k.box(t * d, t * dy + 0.51, (lean * 0.51) / 1.14, 0.018, 0.817, 0.018, steel, tilt)
    }
  })
}
function marker(k: Kit) {
  // The two piles stand outboard, clear of the walking surface.
  k.at(2634.8, 0, -1782.55, Math.atan2(-4.5, -11.6), () => {
    for (const t of [-0.84, 0.84]) k.cyl(0, 0.24, t, 0.089, 0.094, 0.8, 'weatheredOak:#595745', 7)
    k.box(0.09, 0.36, 0, 0.12, 0.51, 2.16, 'enamel:#9e3029')
    for (const y of [0.09, 0.63]) k.box(0, y, 0, 0.34, 0.069, 2.28, shade)
    for (let i = 0; i < 4; i++) {
      const t = i * 0.54 - 1.08
      const p = (y: number, r: number): P3 => [0.155, 0.36 + y, t + r]
      sheet(k, [p(-0.25, 0), p(0, 0.245), p(0, 0.51), p(-0.25, 0.265)], 'enamel:#edece5')
      sheet(k, [p(0, 0.245), p(0.25, 0), p(0.25, 0.265), p(0, 0.51)], 'enamel:#edece5')
    }
  })
}
function* paint(k: Kit) {
  const foot = ([x, z]: Vec2): P3 => [x, k.ground(x, z) + 0.031, z]
  for (let i = 1; i < rows.length; i++) {
    absolute(k, () => {
      const [a, b] = rows[i - 1].map(foot),
        [d, c] = rows[i].map(foot)
      sheet(k, [a, b, c, d], 'asphalt:#676668')
      sheet(k, [below(b), below(c), c, b], face)
      sheet(k, [below(d), below(a), a, d], face)
      sheet(k, [below(a), below(d), below(c), below(b)], shade)
      const last = i === rows.length - 1
      rail(k, a, d, -1, last)
      rail(k, b, c, 1, last)
      if (i % 3 === 2) {
        for (const [x, y, z] of [a, b]) {
          const top = y - depth
          k.cyl(x, (top - 0.15) / 2, z, 0.09, 0.092, top + 0.15, shade, 6)
        }
      }
    })
    if (i % 6 === 0) yield
  }
  absolute(k, () => marker(k))
}
export default { paint } satisfies Place
