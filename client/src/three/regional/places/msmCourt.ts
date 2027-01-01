import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import type { Quad } from '../yardPlan'
import { beds, court, yaw } from './plans/msmCourt'

// W107-A, N Chadwick, 26 October 2018. The three bands of fins and
// tall slit identify the entrance despite the caption. See w269589749.
// https://www.geograph.org.uk/photo/6438071
const steel = 'metal:#82898d'

function lighting(k: Kit, [x, z]: Vec2, high: number) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, high / 2, 0, 0.058, 0.089, high, steel, 8)
      for (let i = 0; i < 4; i++)
        k.at(0, high - 0.24, 0, 0.46 + (i * Math.PI) / 2, () => {
          k.rod(0, 0, 0, 0.72, 0.16, 0, 0.044, steel, 8)
          k.cyl(0.72, 0.129, 0, 0.1, 0.19, 0.184, steel, 8)
          k.cyl(0.72, 0.031, 0, 0.158, 0.158, 0.036, '#e5e6db', 8)
        })
    })
  )
}

const mix = ([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + (u - x) * t, z + (v - z) * t]

function planter(k: Kit, q: Quad) {
  gardenWall(k, [...q, q[0]], 0.366, 'castConcrete:#888a8e', 'castConcrete:#a5a5a2', 0.176)
  pave(k, q, 0.301, 'aggregate:#615947')
  // Low shrubs along the two long sides. The central strip leaves
  // room for the trees and the four-headed light columns.
  for (const t of [0.21, 0.79]) {
    const a = mix(q[0], q[3], t),
      b = mix(q[1], q[2], t)
    clippedHedge(
      k,
      [mix(a, b, 0.068), mix(a, b, 0.952)],
      1.09 - 0.18 * t,
      1.52,
      t < 0.5 ? '#6c7d41' : '#79873e'
    )
  }
}

export default {
  *paint(k) {
    // Under the mapped paths w1575394639 and w1575394640. Retain
    // the crossing in front of the door and its surveyed incline.
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    pave(
      k,
      [court(66.42, 0.025), court(94.73, 0.025), court(95.9, 6.5), court(105.42, 44.59), court(66.22, 44.97)],
      -0.019,
      'flags:#a6aaae',
      // Narrow, staggered grey blocks set parallel to the lab frontage.
      ([x, z]) => [2.24 * (x * c - z * s), 3.76 * (x * s + z * c)]
    )
    // The six mapped trees already flank the footway to the labs.
    for (const [x, z] of [
      [-2271.9, -662],
      [-2265.3, -661.4],
      [-2273.3, -653.3],
      [-2266.3, -652.5],
      [-2274.7, -644.5],
      [-2267.3, -643.5],
    ]) {
      terrain(k, () =>
        k.at(x, 0, z, yaw, () => {
          k.box(0, -0.025, 0, 1.46, 0.094, 1.46, 'castConcrete:#949699')
          k.box(0, 0.014, 0, 1.32, 0.038, 1.32, 'aggregate:#645840')
        })
      )
    }
    yield
    lighting(k, court(85.92, 10.6), 5.48)
    lighting(k, court(88.32, 18.22), 6.74)
    for (const [, q] of beds) {
      planter(k, q)
      yield
    }
  },
} satisfies Place
