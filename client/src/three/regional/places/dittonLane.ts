import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { across, parkBin, signal } from '../coleridgeRoadParts'
import { arrow, cycle } from '../madingleyFurniture'
import { bend, strip } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { alongParts, pave } from '../placeParts'
import { column, noWaiting, paintYard, stand, stripe } from '../yardParts'
import { offset } from '../yardPlan'
import { bins, board, box, fence, forecourt, lamps, mast, signals } from './plans/dittonLane'

const steel = 'metal:#858786'

// The red points are picked out against galvanised bows on the
// boundary of the car park behind the shared path.
function* frontage(k: Kit) {
  yield* alongParts(k, fence, 2.65, (w, _, last) => {
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.84, 0, 0.062, 1.85, 0.062, steel)
    for (const y of [0.16, 1.46]) k.box(0, y, 0, w, 0.035, 0.044, steel)
    const count = Math.round(w / 0.31),
      pitch = w / count
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * pitch - w / 2
      for (const side of [-1, 1]) {
        k.box(x + side * 0.094, 0.865, 0, 0.019, 1.49, 0.019, steel)
        k.box(x + side * 0.066, 1.637, 0, 0.098, 0.019, 0.019, steel, 0, 0, -side * 0.73)
      }
      k.box(x, 1.668, 0, 0.077, 0.019, 0.019, steel)
      if (i) {
        const u = x - pitch / 2
        for (const sign of [-1, 1])
          k.tri([u - 0.031 * sign, 1.47, 0], [u + 0.031 * sign, 1.47, 0], [u, 1.72, 0], 'enamel:#8b3025')
      }
    }
  })

  // Site identity and unit numbers only. Occupants of these workshops
  // have changed since 2020. The November 2025 Bidwells brochure still
  // shows the numbered bays and the visitor car park.
  stand(k, board, -0.064, () => {
    for (const x of [-0.56, 0.56]) k.box(x, 2.18, 0, 0.113, 4.51, 0.14, steel)
    k.box(0, 3.74, 0, 1.59, 2.76, 0.16, 'metal:#a7a8a6')
    for (const [i, name] of ['CAMBRIDGE', 'TECHNOPARK'].entries())
      k.sign(0, 4.96 - i * 0.23, 0.083, 1.44, 0.19, name, '#c2c1bd', '#272729', 0, {
        font: 'Georgia,serif',
        border: false,
      })
    for (let i = 0; i < 7; i++) {
      k.sign(-0.54, 4.38 - i * 0.289, 0.084, 0.286, 0.271, String(i + 1), '#2c2e32', '#e5e4df', 0, {
        border: false,
      })
      k.box(0.13, 4.243 - i * 0.289, 0.082, 1.01, 0.012, 0.007, '#676760')
    }
  })
  for (const at of bins) parkBin(k, at, -0.066)
  stand(k, bins[0], -0.066, () => k.box(0, 0.68, 0.253, 0.33, 0.17, 0.014, 'enamel:#327595'))
  // Approximate street column. A 12.5 m Elara here is identified in
  // application 22/02335/TELNOT. Later proposals do not establish
  // the current antenna arrangement.
  stand(k, mast, 0, () => {
    k.cyl(0, 4.86, 0, 0.154, 0.21, 9.84, 'metal:#b5b6b5', 12)
    k.cyl(0, 10.02, 0, 0.286, 0.154, 0.48, 'metal:#b5b6b5', 12)
    k.cyl(0, 11.38, 0, 0.286, 0.286, 2.24, 'metal:#c1c2c0', 12)
  })
  stand(k, box, -0.066, () => {
    k.box(0, 0.68, 0, 1.47, 1.42, 0.53, 'enamel:#35443b')
    k.box(0, 1.42, 0, 1.53, 0.09, 0.58, 'enamel:#405047')
    for (const x of [-0.36, 0.36]) k.box(x, 0.72, 0.27, 0.699, 1.27, 0.028, 'enamel:#394a40')
  })
  const row: Vec2[] = [
    [3198.17, -977.49],
    [3246.5, -974.22],
  ]
  for (let i = 0; i <= 19; i++) {
    const x = i * 2.54
    stripe(k, [offset(row, x, 0), offset(row, x, 4.92)], [0, 4.92], 0, { wide: 0.079, y: -0.024 })
  }
}

const approach: Vec2[] = [
  [3167, -937.1],
  [3216.1, -936.2],
  [3253.8, -935],
  [3302.2, -927.9],
]
function paintLanes(k: Kit) {
  // The 1.25 m red lane runs between the left and through arrows.
  // Keep it out of the service entrance and leave the westbound pair
  // uncoloured, as recorded for w834731383 in February 2026.
  for (const [from, to, r] of [
    [24.4, 76, -0.68],
    [92, 131.35, 0.68],
  ]) {
    stripe(k, approach, [from, to], r, { wide: 1.25, finish: 'asphalt:#b77768', y: -0.005 })
    for (const side of [-1, 1]) stripe(k, approach, [from, to], r + side * 0.625, { y: 0.001 })
  }
  noWaiting(k, approach, [90.67, 135.7], -4)
  terrain(k, () => {
    for (const s of [55.22, 106.81, 124.72]) {
      const yaw = s < 80 ? -1.603 : -1.716
      arrow(k, ...offset(approach, s, s < 80 ? -2.53 : -1.59), yaw, -1)
      arrow(k, ...offset(approach, s, s < 80 ? 1.83 : 2.58), yaw, 0)
      cycle(k, ...offset(approach, s, s < 80 ? -0.68 : 0.68), yaw)
    }
  })
  across(k, approach, 131.7, [-3.84, 3.87])
  const west: Vec2[] = [
    [3312.7, -918.9],
    [3253.7, -924.7],
    [3196, -925.5],
  ]
  for (const span of [
    [9.84, 56.01],
    [62.73, 120.96],
  ] as Vec2[])
    stripe(k, west, span, 0, { dash: 3, gap: 3 })
  const exit: Vec2[] = [
    [3354.3, -917],
    [3323.9, -922.3],
  ]
  stripe(k, exit, [0, 20.05], 0, { dash: 3, gap: 3 })
  across(k, exit, 21.94, [-3.77, -0.04])
}

function turn(k: Kit) {
  // A level tapered splitter joins the two strips of paving west of
  // Ditton Lane. Its sides follow the narrower mapped lanes.
  const line = bend(
    [3269.62, -928.49, 0.19, 3292.95, -925.16, 0.055, 3292.95, -924.97, 0.055, 3269.16, -927.39, 0.19],
    true
  )
  pave(k, line, 0.016, 'flags:#ada19a')
  terrain(k, () => strip(k, line, -0.108, 0, -0.012, 0.016, 'stone:#adaba4', true))
  for (const [i, [at, yaw]] of signals.entries()) {
    signal(k, at, [yaw], i < 4)
    if (i === 1) stand(k, at, yaw, () => k.box(0, 0.65, 0.078, 0.215, 0.74, 0.053, 'enamel:#d7ab2c'))
  }
  const [at, yaw] = signals[0]
  stand(k, at, yaw, () => {
    k.box(-0.308, 2.75, 0.141, 0.336, 0.32, 0.24, '#222529')
    k.box(-0.314, 2.75, 0.267, 0.165, 0.035, 0.012, '!#60d8a3')
    for (const y of [-1, 1])
      k.box(-0.367, 2.75 + y * 0.033, 0.267, 0.088, 0.032, 0.012, '!#60d8a3', 0, 0, y * 0.78)
  })
}
export default {
  *paint(k) {
    yield* paintYard(k, forecourt)
    yield* frontage(k)
    yield
    paintLanes(k)
    yield
    turn(k)
    yield
    for (const [i, [at, yaw]] of lamps.entries()) stand(k, at, yaw, () => column(k, i ? 10.2 : 12.28, steel))
  },
} satisfies Place
