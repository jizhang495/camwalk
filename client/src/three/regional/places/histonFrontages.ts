import { terrain, type Kit } from '../../kit'
import { nameplate } from '../castleEndGround'
import { dashes, noWaiting, twenty } from '../laidPavement'
import { roundel } from '../madingleyFurniture'
import { paint, patch, strip } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import { kerbPosts } from '../vergePlan'
import { paintYard, stand } from '../yardParts'
import { gardens, plates, rails, screen, signs } from './plans/histonFrontages'

// Both signs look west towards Histon Road. The entry has a rectangular
// backing plate, the road roundel a worn red field. Further along is the
// hump at n8365497277. Keep the raised markings clear of the cycle lane.
function hazelwood(k: Kit) {
  for (const p of signs)
    stand(k, p, -Math.PI / 2, () => {
      k.cyl(0, 0.42, 0, 0.038, 0.038, 1.12, 'metal:#828482', 8)
      k.at(0, 0.96, 0, 0, () => {
        roundel(k, 0, 0, 0, 20)
        k.box(0, 2.06, 0.018, 0.74, 1.02, 0.027, 'metal:#636462')
        k.box(0, 2.06, 0.034, 0.695, 0.975, 0.01, '#f3f1ea')
        k.sign(0, 1.753, 0.048, 0.58, 0.19, 'ZONE', '#f3f1ea', '#242423', 0, { border: false, weight: 700 })
      })
    })
  terrain(k, () => {
    strip(
      k,
      [
        [-368.48, -2718.04],
        [-364.72, -2718.2],
      ],
      -1.02,
      1.02,
      patch,
      patch,
      'asphalt:#b46e5d'
    )
    for (const s of [-1, 1])
      for (const offset of [0.79, 2.07]) {
        const x = -355.23 - 1.42 * s,
          z = -2717.1 - offset * s
        k.tri([x, paint, z - 0.51 * s], [x, paint, z + 0.51 * s], [x + 1.1 * s, paint, z], 'marking:#dbd9cf')
      }
  })
  noWaiting(k, [
    [-379.3, -2719.45],
    [-373.9, -2719.25],
    [-355.2, -2720.05],
  ])
  noWaiting(k, [
    [-355.2, -2714.15],
    [-373.9, -2713.35],
    [-379.3, -2713.55],
  ])
  twenty(k, (x, y) => [-366.6 + y, -2718.11 + x])
}

export default {
  *paint(k) {
    yield* paintYard(k, gardens)
    // Pierced masonry screen by the north court. Leave the cells open
    // through the wall so that light reaches the walk.
    yield* alongParts(k, screen, 4, (size) => {
      const face = 'concrete:#aa9d86',
        bays = Math.round(size / 0.22)
      k.box(0, 0.08, 0, size, 0.64, 0.18, face)
      for (let i = 0; i <= bays; i++) k.box(size * (i / bays - 0.5), 1.13, 0, 0.105, 1.47, 0.18, face)
      for (let i = 0; i <= 7; i++) k.box(0, 0.411 + i * 0.203, 0, size, 0.094, 0.182, face)
      k.box(0, 1.91, 0, size + 0.12, 0.09, 0.213, 'stone:#837767')
    })
    for (const p of plates) nameplate(k, ...p)
    yield
    for (const rail of rails)
      yield* alongParts(k, rail, 2.21, (size, _, last) => {
        for (const x of last ? [-size / 2, size / 2] : [-size / 2])
          k.box(x, 0.28, 0, 0.14, 0.72, 0.14, 'concrete:#aaa499')
        k.box(0, 0.608, 0, size, 0.12, 0.13, 'weatheredOak:#655a4b')
      })
    // No through road. Mount the sign on the existing Gilbert Close lamp.
    const column = kerbPosts.find((p) => p.way === 'w4076002')!
    stand(k, column.at, column.yaw - Math.PI / 2, () => {
      k.box(0, 2.2, 0.065, 0.43, 0.43, 0.036, 'enamel:#35659b')
      k.box(0, 2.18, 0.09, 0.08, 0.28, 0.012, '#f3f1e7')
      k.box(0, 2.31, 0.092, 0.28, 0.095, 0.013, '#c64339')
    })
    yield
    // The 20 markings sit on the residential roads, beyond the crossing
    // points. The main route keeps its newer lanes and stops.
    dashes(
      k,
      [
        [-410.8, -2827.17],
        [-415.6, -2826.3],
        [-425.9, -2826.5],
        [-434.6, -2828.9],
        [-449.7, -2834.68],
      ],
      2.4,
      2.36
    )
    twenty(k, (x, y) => [-421.6 - y, -2824.95 - x])
    dashes(
      k,
      [
        [-395.63, -2625.3],
        [-410.8, -2625.3],
        [-422.9, -2625.9],
        [-437.1, -2630.2],
      ],
      2.7,
      2.7
    )
    twenty(k, (x, y) => [-407.9 - y, -2623.85 - x])
    dashes(
      k,
      [
        [-380.08, -2716.55],
        [-373.9, -2716.3],
        [-355.2, -2717.1],
        [-342.68, -2716.79],
      ],
      2.24,
      1.83
    )
    hazelwood(k)
  },
} satisfies Place
