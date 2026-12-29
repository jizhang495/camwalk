import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { mark } from '../laidPavement'
import { roundel } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { paintYard, stand, stripe } from '../yardParts'
import { at, axis, gardens, lamp, notices, yaw } from './plans/blincoJunction'

// The red patch and 20 face vehicles turning off Hills Road. On the way
// out, the boards bear a 30 over the end of the zone. Back legends and
// the worn ends of the lines are estimates. See the plan for the source.
function limit(k: Kit) {
  const steel = 'metal:#979994'
  k.cyl(0, 0.39, 0, 0.038, 0.04, 1.03, steel, 8)
  k.box(0, 3, 0, 0.66, 0.94, 0.04, steel)
  k.at(0, 0.94, 0, 0, () => roundel(k, 0, 0, 0, 30, 20))
  for (const side of [-1, 1])
    k.at(0, 0, 0, side < 0 ? Math.PI : 0, () => {
      k.box(0, 3, 0.025, 0.65, 0.92, 0.012, '#272928')
      k.box(0, 3.14, 0.034, 0.612, 0.61, 0.008, '#f2f1e8')
      k.sign(0, 2.687, 0.04, 0.603, 0.225, side < 0 ? 'ZONE' : '20 ENDS', '#f2f1e8', '#232525', 0, {
        border: false,
        height: 0.62,
      })
    })
}

function twenty(k: Kit) {
  const point = ([x, y]: Vec2) => at(15.6 + y, -1.63 + x)
  const oval = (x: number, w: number, h: number, stroke: number) =>
    mark(
      k,
      Array.from({ length: 25 }, (_, i) => {
        const a = (i * Math.PI) / 12
        return point([x + w * Math.cos(a), h * Math.sin(a)])
      }),
      stroke
    )
  pave(k, [at(13.2, -2.79), at(18.4, -2.79), at(18.4, -0.48), at(13.2, -0.48)], -0.004, 'asphalt:#b87e6a')
  oval(0, 0.78, 1.48, 0.11)
  oval(0.25, 0.16, 0.65, 0.092)
  mark(
    k,
    [
      point([-0.44, 0.34]),
      point([-0.4, 0.56]),
      point([-0.27, 0.66]),
      point([-0.13, 0.57]),
      point([-0.09, 0.3]),
      point([-0.19, -0.07]),
      point([-0.46, -0.63]),
      point([-0.06, -0.63]),
    ],
    0.1
  )
}

export default {
  *paint(k) {
    yield* paintYard(k, gardens)
    for (const spot of notices) stand(k, spot, yaw + Math.PI / 2, () => limit(k))
    lampColumn(k, ...lamp, yaw, 5.75, 'metal:#a8a8a3')
    yield
    // Utility reinstatement visible from both directions, also in
    // https://www.geograph.org.uk/photo/8201855 (27 November 2025).
    stripe(k, axis, [12.3, 44.4], 0.07, { wide: 0.55, finish: 'asphalt:#79756e', y: -0.004 })
    stripe(k, axis, [13.1, 42], 0.26, { wide: 0.084, dash: 1.24, gap: 2.5, y: 0.001 })
    for (const side of [-1, 1]) stripe(k, axis, [21.2, 46], side * 1.17, { wide: 0.044, dash: 0.42, gap: 1.18 })
    twenty(k)
  },
} satisfies Place
