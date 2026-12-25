import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { along } from '../placeParts'
import type { Place } from '../placePainters'
import { column, noWaiting, paintYard, stand, stripe } from '../yardParts'
import { offset, parallel } from '../yardPlan'
import { axis, cycleSign, lane, mouth, yard } from './plans/hamiltonRoad'

// Seen in:
//   https://www.geograph.org.uk/photo/8438865 (19 October 2026), the lime, the
//   blue cycle sign, the forecourts and both rows of dashes across Pretoria Road
//   https://www.geograph.org.uk/photo/4475552 (15 March 2015), the low wall
//   and the row of cars behind the hotel
//   https://www.geograph.org.uk/photo/8438872 (19 October 2026), yellow lines
//   at the corner of Ferry Path
//   https://www.geograph.org.uk/photo/8438862 (19 October 2026), the marked
//   bays and cars before 47

function* paint(k: Kit) {
  yield* paintYard(k, yard)
  // Give-way dashes across the head of Pretoria Road.
  for (const r of [3.05, 3.42])
    stripe(k, axis, [mouth - 2.8, mouth + 2.8], r, { wide: 0.2, dash: 0.6, gap: 0.32 })
  // Bays for residents on the outer part of the street.
  for (const [from, to] of [
    [112, 150],
    [153, 186],
  ] as Vec2[])
    stripe(k, axis, [from, to], -0.98, { wide: 0.09, dash: 0.62, gap: 0.9 })
  // Stone kerb before the pub and the cycle shop.
  along(k, parallel(lane, 8.7, 45, 3.03), 0.9, (size) => k.box(0, -0.035, 0, size - 0.008, 0.11, 0.14, 'stone:#9d968a'))
  noWaiting(k, lane, [7, 45], 2.95)
  noWaiting(k, lane, [7, 50], -2.95)
  noWaiting(k, axis, [6, mouth - 6.5], 2.95)
  // Its place is an estimate.
  stand(k, offset(lane, 25.6, 3.5), Math.PI / 2, () => column(k, 6.4, 'metal:#8f9696'))
  yield
  stand(k, cycleSign, yawOf(axis[1], axis[2]) + Math.PI, () => {
    k.cyl(0, 1.25, 0, 0.038, 0.038, 2.7, 'metal:#8d9292', 8)
    for (const [y, h] of [
      [2.42, 0.2],
      [2.18, 0.2],
    ]) {
      k.box(0, y, 0.045, 0.34, h, 0.015, 'enamel:#1f5aa0')
      k.box(0, y, 0.054, 0.3, h - 0.045, 0.003, '#edf0ee')
      k.box(0, y, 0.057, 0.28, h - 0.065, 0.003, 'enamel:#1f5aa0')
      // A small white cycle.
      for (const s of [-1, 1]) k.cyl(s * 0.045 - 0.05, y - 0.012, 0.06, 0.03, 0.03, 0.004, '#edf0ee', 10, Math.PI / 2)
      k.box(-0.05, y + 0.02, 0.06, 0.09, 0.012, 0.004, '#edf0ee')
      k.box(0.08, y, 0.06, 0.07, 0.018, 0.004, '#edf0ee')
    }
  })
}

export default { paint } satisfies Place
