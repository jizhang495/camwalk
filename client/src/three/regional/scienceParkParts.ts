import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { cycleStand, sheet } from './placeParts'

// A curved translucent roof over four Sheffield stands. The shelters
// share a bay depth and leave the front rail open for access.
export function curvedStore(k: Kit, l: number, r: number, centre: number) {
  const zinc = 'metal:#b3b6b8'
  rigid(k, k.ground((l + r) / 2, centre - 0.02), () => {
    k.box((l + r) / 2, -0.081, centre, r - l, 0.26, 2.334, 'castConcrete:#ada99b')
    const arc = (i: number): Vec2 => [
      0.277 + 1.812 * Math.sin((i * Math.PI) / 12),
      centre + 1.124 - 2.231 * Math.cos((i * Math.PI) / 12),
    ]
    for (let i = 0; i < 6; i++) {
      const [y, z] = arc(i),
        [h, v] = arc(i + 1)
      sheet(
        k,
        [
          [l, y, z],
          [r, y, z],
          [r, h, v],
          [l, h, v],
        ],
        'plateGlass:#91b0b2'
      )
      for (const x of [l, (l + r) / 2, r]) k.rod(x, y, z, x, h, v, 0.033, zinc, 6)
    }
    for (const x of [l, (l + r) / 2, r]) {
      k.rod(x, 0.044, centre + 1.124, x, 2.113, centre + 1.124, 0.031, zinc, 6)
      k.rod(x, 0.044, centre - 1.107, x, 0.29, centre - 1.107, 0.031, zinc, 6)
    }
    k.box((l + r) / 2, 2.089, centre + 1.124, r - l, 0.069, 0.073, zinc)
    for (let i = 0; i < 4; i++) cycleStand(k, l + 0.494 + i * 0.947, centre + 0.015)
  })
}

// Operator reports a rolling change to the Park's wayfinding. Use only
// the unit numbers. The replacement colours and sizes are estimates.
// https://cambridgesciencepark.co.uk/small-changes-big-difference-what-should-we-do-next/
export function marker(k: Kit, [a, b]: Vec2[], number: string, double = false) {
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2,
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      const navy = 'metal:#243548',
        ivory = '#e3e5df'
      k.box(0, 0.72, 0, w, 2.012, 0.117, ivory)
      k.box(0, 1.471, 0, w + 0.009, 0.491, 0.126, navy)
      k.box(0, 0.124, 0, w + 0.007, 0.198, 0.122, 'metal:#525965')
      for (const angle of double ? [0, Math.PI] : [0])
        k.at(0, 0, 0, angle, () => {
          const letters = { font: 'Arial,sans-serif', weight: 700, height: 0.926 }
          k.sign(0, 1.47, 0.069, 0.471, 0.319, number, 'transparent', '#f8f8f5', 0, letters)
          k.sign(0, 0.989, 0.067, 0.898, 0.088, 'Cambridge Science Park', 'transparent', '#243548', 0, letters)
        })
    })
  )
}

// Timber slats and paired benches on a level frame at the Science Park.
export function picnic(k: Kit, x: number, z: number, angle = 0) {
  const steel = 'metal:#43474b',
    wood = 'wood:#9b7150'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, angle, () => {
      for (let j = -2; j <= 2; j++) k.box(0.145 * j, 0.736, 0, 0.139, 0.052, 2.44, wood)
      for (const s of [-1, 1]) {
        for (const a of [0.593, 0.764]) k.box(s * a, 0.434, 0, 0.162, 0.061, 2.44, wood)
        k.box(0, 0.367, s * 0.864, 1.562, 0.081, 0.078, steel)
        for (const d of [-1, 1]) {
          k.box(0.281 * d, 0.339, 0.864 * s, 0.083, 0.751, 0.082, steel)
          k.box(0.737 * d, 0.151, 0.864 * s, 0.071, 0.543, 0.074, steel)
        }
      }
    })
  )
}
