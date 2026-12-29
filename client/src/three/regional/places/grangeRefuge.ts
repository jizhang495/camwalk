import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { kerb, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { column, stand } from '../yardParts'
import { farLamp, grange, marker, nearLamp, oldFieldPaint, south, timber } from './plans/grangeRefuge'

// Old Field, looking north from outside Silbury House. Stephen Craven,
// 25 August 2025, https://www.geograph.org.uk/photo/8138657
// Estimate the markings and street furniture from the west kerb and
// the break in the hedge. Keep the through road and footways intact.
const { at } = grange
const white = 'marking:#aba797',
  worn = 'marking:#908d80',
  steel = 'metal:#a3a49f'

function approach(k: Kit) {
  const { from, to } = oldFieldPaint
  // Each edge forks around the constriction. Keep the outer strokes
  // clear of both the kerb and the main taper.
  terrain(k, () => {
    for (const side of [-1, 1]) {
      const edge = side > 0 ? 2.67 : 2.48
      const line = (points: Vec2[], width: number) =>
        stripe(
          k,
          points.map(([s, r]) => at(s, side * r)),
          0,
          width,
          white
        )
      line(
        [
          [from, edge],
          [440, edge],
          [446, 2.32],
          [452, 2.32],
          [side > 0 ? 459 : 463, edge],
          [to, edge],
        ],
        0.095
      )
      line(
        [
          [441, edge + 0.08],
          [446, 2.82],
          [447.5, 2.82],
        ],
        0.08
      )
      line(
        [
          [450.9, 2.82],
          [454, 2.82],
          [side > 0 ? 457.7 : 462, edge + 0.08],
        ],
        0.08
      )
    }
    // Pale outline of the near speed cushion.
    stripe(k, [at(472.15, 0.43), at(467.45, 0.43), at(467.45, 2.15)], 0, 0.075, worn)
  })
  pave(
    k,
    [
      at(470.85, 1.2),
      at(471.65, 1.2),
      at(471.65, 1.92),
      at(470.85, 1.92),
      at(470.85, 1.74),
      at(471.19, 1.6),
      at(470.85, 1.64),
    ],
    0,
    worn
  )
  pave(k, [at(451.5, -0.31), at(451.5, 0.48), at(449.8, 0.08)], 0, worn)
  // The curved shaft narrows towards the heavily scuffed arrowhead.
  for (const side of [-1, 1]) {
    const p = (s: number, r: number) => at(449.1 + side * s, side * r)
    pave(
      k,
      [
        p(7.25, 0.08),
        p(7.25, 0.36),
        p(7.8, 0.34),
        p(8.35, 0.27),
        p(9.05, 0.1),
        p(9.8, -0.1),
        p(10.67, -0.37),
        p(10.67, -0.53),
        p(9.8, -0.27),
        p(9.05, -0.11),
        p(8.35, 0.035),
        p(7.8, 0.07),
      ],
      0,
      worn
    )
    pave(k, [p(10.67, -0.06), p(12.12, -0.91), p(10.67, -0.68)], 0, 'marking:#7b796f')
  }
}

/** Keep right. The short island projects from the west kerb, outside the running lane. */
function island(k: Kit) {
  const line = [
    at(447.8, 3.02),
    at(448, 2.76),
    at(448.3, 2.62),
    at(450.2, 2.62),
    at(450.5, 2.76),
    at(450.68, 3.02),
  ]
  pave(k, line, 0.046, 'asphalt:#827a68')
  terrain(k, () => kerb(k, { line, lift: line.map(() => 1) }, 1, false, 'stone:#aea899'))
  stand(k, marker, south, () => {
    k.box(0, 0.1, 0, 0.22, 0.12, 0.17, '#343537')
    k.box(0, 0.61, 0, 0.443, 0.93, 0.076, '#333333')
    k.box(0, 0.61, 0.042, 0.403, 0.89, 0.012, 'enamel:#f8b819')
    k.cyl(0, 0.822, 0.051, 0.157, 0.157, 0.011, '#f3eee7', 20, Math.PI / 2)
    k.cyl(0, 0.822, 0.057, 0.145, 0.145, 0.01, 'enamel:#1254a9', 20, Math.PI / 2)
    k.box(0, 0.822, 0.066, 0.033, 0.183, 0.007, '#f7f6ee', 0, 0, Math.PI / 4)
    k.box(0.026, 0.759, 0.07, 0.107, 0.029, 0.007, '#f7f6ee')
    k.box(0.065, 0.797, 0.07, 0.029, 0.106, 0.007, '#f7f6ee')
  })
}

export default {
  *paint(k) {
    approach(k)
    yield
    island(k)
    yield
    for (const lamp of [nearLamp, farLamp]) stand(k, lamp, south + Math.PI / 2, () => column(k, 6, steel))
    // Triangular warning sign on the northern lamp. The text is illegible.
    stand(k, farLamp, south, () => {
      k.tri([-0.32, 2.3, 0.078], [0.32, 2.3, 0.078], [0, 2.85, 0.078], '#843f39')
      k.tri([-0.244, 2.345, 0.085], [0.244, 2.345, 0.085], [0, 2.76, 0.085], '#e5e2d6')
      k.box(0, 2.446, 0.09, 0.22, 0.047, 0.009, '#29292b')
      k.box(0, 2.219, 0.079, 0.615, 0.135, 0.019, '#dfdfd3')
    })
    stand(k, timber, south, () => {
      k.cyl(0, 3.55, 0, 0.075, 0.114, 7.3, '#796149', 9)
      for (const y of [4.55, 6.86, 7.08]) k.cyl(0, y, 0, 0.1, 0.1, 0.068, '#444043', 9)
    })
  },
} satisfies Place
