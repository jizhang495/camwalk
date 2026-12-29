import { bridgeSection, deckSteps, trinityOpenings } from '@camwalk/shared'
import type { Kit } from './kit'

const bridge = bridgeSection({ id: 'w166155996' })
const { bottom, half, height, w } = bridge
const pitch = (2 * half) / (bottom.length - 1)
const along = (i: number) => i * pitch - half
const sides = [-1, 1]
type Point = [number, number, number]

// James Essex's 1765 bridge, Historic England 1331804. The diagonal
// view by Ben Harris shows the paired shields, stepped mouldings,
// dentils and projecting waterline courses. The carved devices are
// indistinct, so only suggest the divisions of the shield in relief.
// https://www.geograph.org.uk/photo/1024580 (18 October 2008)
// https://www.geograph.org.uk/photo/5997944 (11 December 2018)
// John Sutton's south elevation shows the pale plinth, dark cornice
// and weathering below the coping even in sun, 30 March 2026.
// https://www.geograph.org.uk/photo/8282533
function pier(k: Kit, a: number, b: number) {
  const x = along((a + b) / 2)
  const radius = ((b - a) * pitch) / 2 + 0.082
  const y = height((a + b) / (2 * (bottom.length - 1)))
  // A paler course runs back under the arch from the rounded cutwater.
  // Keep the dark tide mark on the foot rather than across the full cap.
  const tide = 'stone:#524f3e'
  const cap = 'portland:#dbd1b9'
  k.box(x, -0.035, 0, 2 * radius, 0.28, 2 * w - 0.41, tide)
  k.box(x, 0.167, 0, 2 * radius + 0.012, 0.14, 2 * w - 0.413, cap)
  for (const side of sides) {
    const end = side * (w - 0.21)
    k.cyl(x, -0.035, end, radius, radius, 0.28, tide, 12)
    k.cyl(x, 0.164, end, radius + 0.007, radius + 0.007, 0.132, cap, 12)
    k.cyl(x, 0.251, end, radius - 0.069, radius + 0.007, 0.058, 'stone:#8a805f', 12)
    k.at(x, y - 0.69, side * w, side < 0 ? Math.PI : 0, () => {
      const edge: Point[] = [
        [-0.24, 0.32, 0.052],
        [-0.23, -0.017, 0.052],
        [-0.17, -0.19, 0.052],
        [0, -0.38, 0.052],
        [0.17, -0.19, 0.052],
        [0.23, -0.017, 0.052],
        [0.24, 0.32, 0.052],
      ]
      const rim = ([u, v]: Point): Point => [u * 1.12, v * 1.11, -0.003]
      const field = ([u, v]: Point): Point => [u * 0.88, v * 0.9, 0.039]
      for (let i = 0; i < edge.length; i++) {
        const p = edge[i],
          q = edge[(i + 1) % edge.length]
        k.tri([0, 0, 0.039], field(p), field(q), 'portland:#b3aea3')
        k.tri(field(p), p, q, 'portland:#d4cabb')
        k.tri(q, field(q), field(p), 'portland:#d4cabb')
        k.tri(p, rim(p), q, 'stone:#d6cbb6')
        k.tri(q, rim(p), rim(q), 'stone:#d6cbb6')
      }
      const carving = 'portland:#c9c4b8'
      k.box(0, 0, 0.042, 0.018, 0.578, 0.016, carving)
      k.box(0, 0.034, 0.043, 0.426, 0.02, 0.018, carving)
      // Short raised bars in the two opposed quarters of the near shield.
      for (const d of sides) {
        k.box(-d * 0.101, 0.035 + d * 0.112, 0.045, 0.125, 0.021, 0.017, carving)
        for (const offset of [-0.044, 0, 0.044])
          k.box(offset - d * 0.101, 0.035 + d * 0.14, 0.044, 0.022, 0.086, 0.015, carving)
      }
    })
  }
}

// Distance out from the intrados, relief from the wall and finish of
// each strip ending there, starting with the soffit. The outer fillet
// collects dirt above the pale inner roll.
const moulding = [
  [0, 0.051, 'portland:#cbbfaf'],
  [0.064, 0.051, 'portland:#dfd6bf'],
  [0.088, 0.021, 'stone:#948977'],
  [0.179, 0.021, 'portland:#d4c8b2'],
  [0.2, 0.069, 'stone:#706452'],
  [0.241, 0.069, 'portland:#9c8d72'],
  [0.25, 0, 'stone:#80725c'],
] as const

function arch(k: Kit, a: number, b: number) {
  const ring = (i: number, side: number) => {
    const l = Math.max(a, i - 1),
      r = Math.min(b, i + 1)
    const dx = (r - l) * pitch,
      dy = bottom[r] - bottom[l],
      run = Math.hypot(dx, dy)
    return moulding.map(
      ([d, lip]): Point => [along(i) - (d * dy) / run, bottom[i] + (d * dx) / run, side * (w + lip)]
    )
  }
  for (const side of sides) {
    let prev = ring(a, side)
    for (let i = a + 1; i <= b; i++) {
      const next = ring(i, side)
      const [l, r] = side > 0 ? [prev, next] : [next, prev]
      for (let j = 1; j < next.length; j++) {
        const tint = moulding[j][2]
        k.tri(l[j - 1], r[j - 1], r[j], tint)
        k.tri(l[j - 1], r[j], l[j], tint)
      }
      prev = next
    }
  }
}

// Stop the outside face at the foot of the teeth. Extending it up
// to the projecting course hides the recessed stone between them.
const dentilFoot = 0.169
const dentilHeight = 0.128

function parapet(k: Kit) {
  const dx = (2 * half) / deckSteps
  const blocks = ['portland:#aba797', 'portland:#c3bfaf', 'portland:#a09a87', 'portland:#b8b09e']
  for (let i = 0; i < deckSteps; i++) {
    const y = height(i / deckSteps),
      rise = height((i + 1) / deckSteps) - y,
      tilt = Math.atan2(rise, dx),
      run = Math.hypot(dx, rise)
    const x = i * dx - half
    for (const side of sides) {
      const z = side * w
      const rail = (h: number, size: number, depth: number, tint: string, joint = 0.01) =>
        k.box(x + dx / 2, y + rise / 2 + h, z, run + joint, size, depth, tint, 0, 0, tilt)
      // The dentils sit above the crown moulding. Close the inside at
      // road level, leaving a shallow recess behind the teeth outside.
      k.box(
        x + dx / 2,
        y + rise / 2 + 0.136,
        z - side * 0.087,
        run + 0.012,
        0.33,
        0.164,
        'portland:#746b5d',
        0,
        0,
        tilt
      )
      rail(0.694, 0.752, 0.37, 'stone:#867c6b')
      rail(0.382, 0.129, 0.453, 'stone:#766c57')
      rail(0.703, 0.522, 0.393, blocks[(3 * i + Math.floor(i * 0.45)) % 4], -0.011)
      rail(0.989, 0.063, 0.427, 'portland:#bfb299')
      rail(1.081, 0.13, 0.489, 'stone:#827a69')
      rail(0.317, 0.061, 0.523, 'stone:#887b66')
      for (let j = 0; j < 5; j++) {
        const t = (j + 0.5) / 5
        k.box(
          x + dx * t,
          y + rise * t + dentilFoot + dentilHeight / 2,
          side * (w + 0.118),
          0.111,
          dentilHeight,
          0.18,
          'stone:#bfb195',
          0,
          0,
          tilt
        )
      }
    }
  }
}

export function trinityVault(k: Kit) {
  k.at(bridge.x, 0, bridge.z, bridge.angle, () => {
    // The photo suggests roughly 36 cm courses beneath the arch. The
    // shared 3 m scan has five courses. Follow the true intrados length.
    let course = 0
    const damp = (y: number) => Math.min(1, 0.36 + Math.max(0, y) * 0.49)
    // Slight run-off directly under the ashlar joints, fading down the face.
    const gutter = (i: number) => (i % bridge.subdivisions ? 1 : 0.8 + 0.13 * Math.sin(i * 0.78))
    for (let i = 1; i < bottom.length; i++) {
      const a = along(i - 1),
        b = along(i),
        l = bottom[i - 1],
        h = bottom[i]
      const end = course + Math.hypot(pitch, h - l) * (0.6 / 0.36)
      const v = w + moulding[0][1]
      const u = v * 1.42
      const facing = moulding[0][2]
      k.tri(
        [a, l, -v],
        [b, h, -v],
        [b, h, v],
        facing,
        [
          [-u, course],
          [-u, end],
          [u, end],
        ],
        [damp(l), damp(h), damp(h)]
      )
      k.tri(
        [a, l, -v],
        [b, h, v],
        [a, l, v],
        facing,
        [
          [-u, course],
          [u, end],
          [u, course],
        ],
        [damp(l), damp(h), damp(l)]
      )
      course = end
      for (const side of sides) {
        const z = w * side
        const p: Point = [a, l, z],
          q: Point = [b, h, z],
          r: Point = [b, height(i / (bottom.length - 1)) + dentilFoot, z],
          s: Point = [a, height((i - 1) / (bottom.length - 1)) + dentilFoot, z]
        const face = 'portland:#c9c1b1'
        if (side > 0) {
          k.tri(p, q, r, face, undefined, [damp(l), damp(h), gutter(i)])
          k.tri(p, r, s, face, undefined, [damp(l), gutter(i), gutter(i - 1)])
        } else {
          k.tri(p, r, q, face, undefined, [damp(l), gutter(i), damp(h)])
          k.tri(p, s, r, face, undefined, [damp(l), gutter(i - 1), gutter(i)])
        }
      }
    }
    for (const [i, [a, b]] of trinityOpenings.entries()) {
      arch(k, a, b)
      if (i) pier(k, trinityOpenings[i - 1][1], a)
    }
    parapet(k)
  })
}
