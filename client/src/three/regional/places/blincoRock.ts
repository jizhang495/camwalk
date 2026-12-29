import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { kerbPosts } from '../vergePlan'
import { stripe } from '../yardParts'
import { at, axis } from './plans/blincoRock'

// John Sutton looking west along Blinco Grove, 12 January 2026.
// https://www.geograph.org.uk/photo/8233034
// The utility cut curves away from the centre towards Rock Road. Keep
// the short offsets in its edges and the separate patch against the south
// kerb. Estimate the dry colours. The wet reflections are not permanent.
function repairs(k: Kit) {
  const patch = (ring: Vec2[], finish: string) =>
    pave(
      k,
      ring.map(([s, r]) => at(s, r)),
      -0.004,
      finish
    )
  patch(
    [
      [123.4, 0.13],
      [131.8, -0.13],
      [136.6, -0.38],
      [142.1, -0.91],
      [143.4, -1.11],
      [143.52, -1.21],
      [145, -1.34],
      [149.3, -2.05],
      [149.3, -1.44],
      [146.7, -1.13],
      [146.7, -1.04],
      [145.6, -0.92],
      [145.6, -0.82],
      [142.8, -0.44],
      [142.3, -0.49],
      [138.7, -0.08],
      [136.6, 0.08],
      [136.6, 0.16],
      [131.8, 0.35],
      [123.4, 0.54],
    ],
    'asphalt:#9e9e9c'
  )
  patch(
    [
      [146.07, 1.47],
      [147.26, 1.45],
      [147.39, 2.93],
      [146.39, 2.93],
    ],
    'asphalt:#969595'
  )
  // Dark channel inside the vertical kerb. Neither edge covers the footway.
  stripe(k, axis, [123, 146.34], 2.866, { wide: 0.148, finish: 'asphalt:#827e74', y: -0.004 })
}

function lines(k: Kit) {
  // The white centre strokes stop well short of the first pole. The
  // much thinner worn paint by the southern kerb breaks at the patch.
  stripe(k, axis, [140.38, 143.6], -0.38, { wide: 0.08, finish: 'marking:#c2bdb2', y: 0.001 })
  stripe(k, axis, [145.24, 148.42], -0.47, { wide: 0.082, finish: 'marking:#c9c3b6', y: 0.001 })
  stripe(k, axis, [122.6, 137.85], 2.51, { wide: 0.04, dash: 0.62, gap: 0.49, finish: 'marking:#aaa494' })
  for (const span of [
    [138.47, 139.2],
    [139.51, 140.14],
    [140.28, 140.92],
    [141.39, 142.18],
    [142.36, 142.78],
    [142.92, 143.48],
    [143.56, 144.97],
  ] as Vec2[])
    stripe(k, axis, span, 2.51, { wide: 0.034, finish: 'marking:#a6a093' })

  // The north pair runs past the drive. Narrow it at scuffs and break
  // each stroke separately. Use the same two offsets south of the junction.
  for (const r of [2.66, 2.8]) {
    const worn = r === 2.66 ? 142.05 : 141.64
    const paint = (span: Vec2, offset: number, faded = false) =>
      stripe(k, axis, span, offset, {
        wide: faded ? 0.038 : 0.061,
        finish: faded ? 'marking:#ac976b' : 'marking:#c2a14d',
        y: 0.001,
      })
    paint([118.4, 130.1], -r, true)
    paint([130.1, 137.23], -r)
    paint([137.27, worn], -r, true)
    paint([worn + 0.16, 145.95], -r)
    paint([146.04, 147.63], -r, true)
    paint([147.66, 156.3], -r)
    paint([146.68, 156.3], r)
  }
}

// A pale drive under the lightweight canopy beside w176973562. Estimate
// the flare behind the lamp, leaving the green shoulder beside the wall.
function drive(k: Kit) {
  pave(
    k,
    [
      at(127.65, -12.59),
      at(132.76, -12.59),
      at(138.28, -10.65),
      at(138.77, -6.95),
      at(140.92, -5.02),
      at(141.45, -4.91),
      at(141.45, -4.43),
      at(137.62, -4.43),
      at(136.28, -5.43),
      at(134.4, -6.07),
      at(131.13, -6.55),
      at(130.07, -7.22),
      at(127.65, -7.22),
    ],
    -0.034,
    'aggregate:#baa47e',
    gravelUV
  )
}

// The lamp already carries the small roundel and has a guard. Attach
// the larger triangular back and the dark foot to that same column.
function lampDetails(k: Kit) {
  const lamp = kerbPosts.find(
    ({ way, segment, kind }) => way === 'w3811741' && segment === 1 && kind === 'limit'
  )
  if (!lamp) return
  const [x, z] = lamp.at
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, lamp.yaw + Math.PI / 2, () => {
      k.cyl(0, 0.08, 0, 0.073, 0.078, 0.34, 'metal:#393935', 9)
      k.tri([-0.31, 2.76, -0.068], [0.31, 2.76, -0.068], [0, 3.31, -0.068], 'enamel:#868987')
      k.tri([0.31, 2.76, -0.081], [-0.31, 2.76, -0.081], [0, 3.31, -0.081], 'enamel:#a13736')
      k.tri([0.25, 2.8, -0.085], [-0.25, 2.8, -0.085], [0, 3.24, -0.085], 'enamel:#dfded7')
      for (const [y, w] of [
        [2.84, 0.45],
        [3.12, 0.18],
      ]) {
        k.box(0, y, -0.051, w, 0.031, 0.031, 'metal:#7d807f')
        k.cyl(0, y, 0, 0.054, 0.054, 0.038, 'metal:#6e7272', 8)
      }
    })
  )
}

export default {
  *paint(k) {
    repairs(k)
    yield
    lines(k)
    yield
    drive(k)
    lampDetails(k)
  },
} satisfies Place
