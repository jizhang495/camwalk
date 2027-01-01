import { rigid, type Kit } from '../../kit'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { along, lampColumn } from '../placeParts'
import { strip } from '../ruralParts'
import { paintYard } from '../yardParts'
import { bin, camera, garden, heading, lamps, rails, seats, stop, ticket } from './plans/orchardButtercupBusway'

const steel = 'metal:#858c8e'
const dark = 'metal:#52616a'
const blue = 'enamel:#134562'
const glass = 'glass:#91abac'

// Use the same 2.6 m lanes, 18 cm guides and 15 m joints as Long Road.
// Both noses are west of the crossing. The beam beside the platform
// starts later, at the yellow-edged vehicle trap in the photograph.
const ribbon: NonNullable<Place['ribbon']> = (k, f, i, s) => {
  const [a, b] = f.points
  const station = i ? Math.hypot(b[0] - a[0], b[1] - a[1]) : 0
  if (!i) {
    for (const x of [4.492, 7.768])
      strip(k, s, -3.137, 3.137, 'marking:#d7d5cc', -0.002, x / s.d, (x + 0.112) / s.d)
    strip(k, s, -2.456, -0.931, 'aggregate:#685f52', -0.009, 19.263 / s.d, 23.309 / s.d)
    for (const z of [-2.509, -0.932])
      strip(k, s, z, z + 0.091, 'marking:#cfad48', -0.002, 19.22 / s.d, 23.327 / s.d)
  }
  for (const side of [-1, 1]) {
    const entry = side < 0 ? 23.129 : 11.241
    const from = i ? 0 : entry / s.d
    if (!i) strip(k, s, 0, 3.146 * side, 'aggregate:#abaaa0', -0.012, 0, from)
    strip(k, s, 0, 3.146 * side, 'grass:#797b47', -0.024, from)
    for (const z of [side * 0.4, side * 3]) {
      const outside = Math.abs(z) < 1 ? -side : side
      strip(k, s, z, z - 0.637 * outside, 'aggregate:#bfb7a6', -0.008, from)
      strip(k, s, z - outside * 0.129, z - outside * 0.45, 'aggregate:#9f978c', -0.005, from)
      const edge = z + outside * 0.145
      strip(k, s, z, edge, 'castConcrete:#beb8ae', 0.172, from)
      for (const u of [z, edge]) {
        const p = (h: number) => s.point(from, u, h),
          q = (h: number) => s.point(1, u, h)
        k.groundWall(
          p(-0.011),
          p(0.172),
          q(0.172),
          q(-0.011),
          u === z ? 'castConcrete:#6c6660' : 'castConcrete:#928679'
        )
      }
      if (!i)
        k.groundWall(
          s.point(from, z, -0.012),
          s.point(from, z, 0.172),
          s.point(from, edge, 0.172),
          s.point(from, edge, -0.012),
          dark
        )
      else
        k.groundWall(
          s.point(1, edge, -0.012),
          s.point(1, edge, 0.172),
          s.point(1, z, 0.172),
          s.point(1, z, -0.012),
          dark
        )
      for (let d = entry + 15 - station; d < s.d; d += 15) {
        if (d < 0) continue
        strip(k, s, z, z - outside * 0.637, 'asphalt:#706b66', -0.002, d / s.d, Math.min(1, (d + 0.034) / s.d))
      }
    }
  }
}

function shelter(k: Kit) {
  for (let i = 0; i <= 10; i++) {
    const x = 0.105 + 1.1796 * i
    if (i % 2 === 0) k.box(x, 1.121, 0, 0.091, 2.738, 0.095, steel)
    k.box(x, 2.592, 1.204, 0.065, 0.132, 2.994, dark, 0.041)
    if (i) {
      const u = x - 0.59
      k.box(u, 2.662, 1.206, 1.159, 0.064, 2.984, 'metal:#afbbc3', 0.041)
      k.box(u, 1.264, 0, 1.151, 2.152, 0.036, glass)
      k.box(u, 1.227, 0.023, 1.16, 0.054, 0.014, '#c7e0e3')
    }
  }
  for (const z of [-0.259, 2.684]) k.box(6, 2.621 - z * 0.041, z, 12, 0.156, 0.089, steel)
  for (const x of [0.105, 11.901]) {
    k.box(x, 1.231, 0.265, 0.042, 2.285, 0.493, glass)
    k.box(x, 1.217, 0.511, 0.087, 2.722, 0.086, steel)
  }
  k.box(6, 2.212, 0.097, 4.207, 0.36, 0.125, blue)
  k.sign(6, 2.211, 0.165, 4.054, 0.29, 'Orchard Park West', '#124462', '#f7faf2', 0, {
    weight: 600,
    border: false,
  })
  for (const x of seats) {
    for (const j of [-1, 1]) k.box(x + j * 0.893, 0.172, 0.355, 0.091, 0.562, 0.42, dark)
    k.box(x, 0.461, 0.346, 2.418, 0.096, 0.494, blue)
    k.box(x, 0.735, 0.128, 2.418, 0.246, 0.085, blue)
    for (const j of [-0.399, 0.399]) k.box(x + j, 0.544, 0.326, 0.035, 0.212, 0.377, steel)
  }
  // Route board and timetable, without making up live departure times.
  k.box(0.696, 1.428, 0.105, 1.028, 1.472, 0.13, dark)
  k.box(0.696, 1.426, 0.178, 0.945, 1.369, 0.028, '#e6decc')
  k.box(0.696, 1.959, 0.196, 0.934, 0.269, 0.022, '#a34534')
  for (let i = 0; i < 8; i++) k.box(0.692, 0.859 + 0.118 * i, 0.192, 0.729, 0.038, 0.019, '#8f9388')
}

export default {
  ribbon,
  *paint(k) {
    yield* paintYard(k, garden)
    for (const run of rails)
      along(k, run, 1.841, (w, _, last) => {
        k.box(-w / 2, 0.433, 0, 0.077, 1.357, 0.071, steel)
        if (last) k.box(w / 2, 0.433, 0, 0.077, 1.357, 0.071, steel)
        for (const y of [0.14, 1.059]) k.box(0, y, 0, w + 0.019, 0.053, 0.078, steel)
        for (let j = -5; j <= 5; j++) k.box((j * w) / 11, 0.601, 0, 0.024, 0.905, 0.023, steel)
      })
    yield
    const [x, z] = stop(0, 0)
    rigid(k, k.ground(...stop(6, 0)), () => k.at(x, 0, z, heading, () => shelter(k)))
    onGround(k, ticket, heading, () => {
      k.box(0, 0.919, 0, 0.829, 2.361, 0.469, dark)
      k.box(0, 1.356, 0.239, 0.64, 0.415, 0.018, '#283237')
      k.box(-0.192, 0.933, 0.234, 0.143, 0.121, 0.029, '#e3bc43')
      k.box(0, 1.893, 0.241, 0.777, 0.177, 0.037, blue)
    })
    onGround(k, bin, heading, () => {
      k.box(0, 0.307, 0, 0.521, 0.865, 0.533, dark)
      k.box(0, 0.84, 0, 0.544, 0.196, 0.543, 'metal:#465457')
      k.box(0, 0.797, 0.271, 0.367, 0.088, 0.031, '#252729')
    })
    for (const [p, h] of lamps) lampColumn(k, ...p, heading, h, steel)
    onGround(k, camera, heading, () => {
      k.box(0, 0.617, 0, 0.375, 1.473, 0.364, steel)
      k.box(0, 4.472, 0, 0.119, 6.523, 0.123, steel)
      for (const s of [-1, 1]) {
        k.box(s * 0.235, 7.617, 0, 0.489, 0.063, 0.066, steel)
        k.box(s * 0.436, 7.728, 0, 0.132, 0.129, 0.347, '#dddcd4', 0.361, s * 1.431)
      }
    })
  },
} satisfies Place
