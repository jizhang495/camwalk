import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { limestone } from '../limestone'
import {
  around,
  bent,
  buff,
  chance,
  crown,
  darkMortar,
  fill,
  flat,
  glass,
  iron,
  jamb,
  lathe,
  lead,
  leads,
  mortar,
  mould,
  ochre,
  onCircle,
  outline,
  pale,
  pierced,
  plane,
  quad,
  ribbon,
  shade,
  sides,
  slab,
  slateCone,
  sooty,
  stones,
  worn,
  type Arch,
  type Bed,
  type Hole,
  type P3,
  type Stone,
} from './roundChurchStone'

// The round nave of about 1130: an aisle under a wide stone roof, and a drum
// with its own cone inside it. Heights are in metres above the door sill. They
// come from views of October 2025, July 2026 and August 2018, matched to the
// 2019 laser survey. The axis of the circle is the local origin and the west
// door faces -X.
const R = 7.75,
  D = 4.1
/** West walls of the two chancel aisles, where the round roof ends. */
export const cut = 3.56
/** Angle from the door at which a circle meets the west walls. */
const reach = (r: number) => (Math.acos(Math.max(-1, -cut / r)) * 180) / Math.PI
const rad = Math.PI / 180
export const eaves = 4.42,
  drumFoot = 7.35
const line = 2.2

// In the April 2016 view the stones above the sill read as one weathered
// surface, with fine grey joints. The masonry below it is noticeably paler.
const lime = { ...mortar, tint: limestone('#918e87', 0.4) }
const weathered = { ...worn, tint: limestone('#716c63', 0.78) }
const lower: Bed = {
  scan: 'rubble',
  high: [0.17, 0.25],
  long: [0.24, 0.5],
  joint: 0.014,
  tones: [
    ['rubble:#c9c9cc', 2.22],
    ['rubble:#c1c3c8', 2.12],
    ['rubble:#c8d0d7', 2.38],
    ['rubble:#ccbeb5', 2.05],
    ['rubble:#bdbdc5', 1.96],
  ],
}
const upper: Bed = {
  scan: 'rubble',
  high: [0.15, 0.2],
  long: [0.18, 0.36],
  joint: 0.012,
  tones: [
    ['rubble:#bab2b3', 1.52],
    ['rubble:#bcb0ab', 1.4],
    ['rubble:#adaebb', 1.4],
    ['rubble:#c5b4a7', 1.6],
    ['rubble:#bdbac0', 1.56],
    ['rubble:#ada7a9', 1.32],
    ['rubble:#c5bdbc', 1.7],
  ],
}
const stripStone: Bed = {
  scan: 'portland',
  high: [0.2, 0.32],
  long: [0.24, 0.5],
  joint: 0.01,
  tones: [
    [limestone('#97938b'), 1],
    [limestone('#948b78'), 0.92],
    [limestone('#918f8b'), 0.85],
    [limestone('#88827b'), 0.8],
  ],
}
const drumStone: Bed = {
  scan: 'portland',
  high: [0.22, 0.29],
  long: [0.3, 0.62],
  joint: 0.008,
  tones: [
    [limestone('#b7b5ab'), 1.12],
    [limestone('#b2b1a8'), 1.14],
    [limestone('#b4b3aa'), 1.05],
    [limestone('#b6b6ae'), 1.16],
    [limestone('#b5ac99'), 1.06],
    [limestone('#afaa9e'), 1],
  ],
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
/** Rain never washes the wall under the eaves, and soot has gathered there. */
const grime = (x: number, y: number) =>
  1 -
  0.4 * smooth(3.55, 4.3, y) -
  0.22 * smooth(2.4, 5, x) * (1 - smooth(8, 12, x)) -
  0.25 * (1 - smooth(0, 0.35, y))

const every = (from: number, to: number, step: number) => {
  const n = Math.ceil((to - from) / step)
  return Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n)
}

/** Round-headed window of the aisle, in a flush ring of narrow stones. */
function aisleWindow(k: Kit, arch: Arch) {
  const f = bent(k, R),
    n = 5,
    ring = (g: number) => outline(arch, g, n)
  mould(f, [ring(0.11), ring(0.02), ring(0)], [0.012, 0.012, -0.24], [weathered, sooty])
  fill(f, ring(0), -0.24, glass)
  leads(f, arch, -0.225, [0.22, 0.3])
  slab(f, arch.x, arch.foot - 0.03, -0.08, 2 * arch.half + 0.12, 0.07, 0.34, worn)
}

export function aisle(k: Kit) {
  const f = bent(k, R),
    end = reach(R) * rad * R + 0.3
  const windows = [-90, -45, 45, 90].map(
    (deg): Arch => ({ x: -deg * rad * R, half: 0.33, foot: 2.3, spring: 3.42, rise: 0.33 })
  )
  const portal: Hole = {
    arch: { x: 0, half: 1.86, foot: -0.3, spring: 2.42, rise: 1.6, low: 'oval' },
    grow: 0,
  }
  const holes = [portal, ...windows.map((arch) => ({ arch, grow: 0.06 }))],
    more = every(-end, end, 0.6)
  pierced(f, [-end, end], -0.4, line, lime, holes, { z: -0.02, more })
  pierced(f, [-end, end], line, 4.34, darkMortar, holes, { z: -0.02, more })
  stones(f, [-end, end], [-0.28, line - 0.06], lower, 3.1, { holes, grime })
  stones(f, [-end, end], [line + 0.06, 4.33], upper, 8.3, { holes, grime })
  for (const w of windows) aisleWindow(k, w)

  // Flat strips on spreading feet divide the wall into eight bays.
  const bays = [-112.5, -67.5, -22.5, 22.5, 67.5, 112.5]
  for (const [i, deg] of bays.entries()) {
    const x = -deg * rad * R,
      w = 0.5
    for (const s of sides) {
      const u = x + (s * w) / 2
      quad(f, [u, -0.3, -0.05], [u, -0.3, 0.12], [u, 4.34, 0.12], [u, 4.34, -0.05], buff, [
        [0, 0],
        [0.2, 0],
        [0.2, 4.6],
        [0, 4.6],
      ])
    }
    plane(
      f,
      [x - w / 2, -0.3, 0.112],
      [x + w / 2, -0.3, 0.112],
      [x + w / 2, 4.34, 0.112],
      [x - w / 2, 4.34, 0.112],
      lime
    )
    stones(f, [x - w / 2, x + w / 2], [0.26, 4.33], stripStone, 40 + i * 9, {
      grime: (u, v) => grime(u, v) * (1 - 0.38 * smooth(line, line + 0.4, v)) * (deg < 0 ? 0.82 : 1),
      z: 0.12,
    })
    // The front stones lie on the strip.
    slab(f, x, 0, 0.09, w + 0.14, 0.52, 0.26, pale)
    slab(f, x, 0.3, 0.07, w + 0.06, 0.1, 0.2, buff)
    slab(f, x, line, 0.1, w + 0.12, 0.13, 0.24, i === 3 ? pale : worn)
  }
  // String course at the sills of the windows. It stops at the door.
  const string: Vec2[] = [
    [R - 0.02, line - 0.08],
    [R + 0.08, line - 0.05],
    [R + 0.09, line + 0.03],
    [R - 0.02, line + 0.09],
  ]
  const door = 2.02 / R / rad
  for (const [from, to] of [
    [-reach(R) - 2, -door],
    [door, reach(R) + 2],
  ])
    lathe(k, string, from, to, 3, weathered)

  // Dark boards under the eaves, then the lead gutter below the first slates.
  const last = reach(8.15)
  lathe(
    k,
    [
      [R - 0.03, 4.3],
      [8.05, 4.35],
    ],
    -last,
    last,
    3,
    { tint: '#5a5148', grain: 1, light: 1 }
  )
  lathe(
    k,
    [
      [8.04, 4.35],
      [8.12, 4.345],
      [8.17, 4.375],
      [8.18, 4.42],
      [8.12, 4.44],
    ],
    -last,
    last,
    3,
    { tint: '#6b7174', grain: 1, light: 1 }
  )
  slateCone(
    k,
    { foot: [8.17, eaves + 0.01], head: [D - 0.02, drumFoot + 0.02], rows: 23, size: 0.34, span: reach },
    5
  )
  snowGuard(k, last - 1)
  // Rainwater pipes beside the door and at both chancel aisles.
  downpipe(k, 19.7)
  for (const s of sides) downpipe(k, s * 114.6)
}

/** Wire guard above the gutter, on iron brackets that lean over the slates. */
function snowGuard(k: Kit, last: number) {
  const n = 2 * Math.round(last / 6),
    wire = 'metal:#51555a'
  for (let i = 0; i <= n; i++) {
    const deg = -last + (2 * last * i) / n,
      [a, b, c] = [onCircle(8.24, deg, 4.32), onCircle(8.27, deg, 4.5), onCircle(8.12, deg, 4.78)]
    k.rod(...a, ...b, 0.009, wire, 5)
    k.rod(...b, ...c, 0.009, wire, 5)
  }
  for (const t of [0, 0.33, 0.66, 1])
    lathe(
      k,
      [
        [8.265 - 0.15 * t, 4.51 + 0.27 * t],
        [8.26 - 0.15 * t, 4.519 + 0.27 * t],
      ],
      -last,
      last,
      6,
      { tint: wire, grain: 1, light: 1 }
    )
}
function downpipe(k: Kit, deg: number) {
  const tint = 'metal:#4b545c'
  around(k, R, deg, () => {
    k.cyl(0, 1.98, 0.13, 0.05, 0.05, 3.9, tint, 10)
    k.rod(0, 3.9, 0.13, 0, 4.12, 0.2, 0.05, tint, 10)
    k.rod(0, 4.1, 0.19, 0, 4.36, 0.34, 0.05, tint, 10)
    for (const y of [0.3, 1.55, 2.9, 3.86]) k.cyl(0, y, 0.13, 0.064, 0.064, 0.09, tint, 10)
    k.box(0, 2.94, 0.06, 0.2, 0.05, 0.05, tint)
    k.rod(0, 0.1, 0.13, 0, 0.02, 0.24, 0.05, tint, 10)
  })
}

// The west door. Everything here lies in one plane that touches the curve, so
// the ends of the arch stand out in front of the wall. All arches are a little
// flatter than a half circle. T runs from the left springing over the crown.
const impost = 2.42,
  low = 0.86
const point = (r: number, t: number, z: number): P3 => [r * Math.sin(t), impost + low * r * Math.cos(t), z]
const arcAt = (n: number) => every(-Math.PI / 2, Math.PI / 2, Math.PI / n)
type Turn = [r: number, z: number]
/** Ring of an arch along a profile, from the outside inwards. */
function ring(k: Kit, profile: Turn[], n: number, paint: (i: number) => Stone, gap = 0) {
  const t = arcAt(n)
  for (let i = 0; i < n; i++) {
    const s = paint(i),
      g = s.grain,
      [a, b] = [t[i] + gap, t[i + 1] - gap]
    let run = 0
    for (let j = 1; j < profile.length; j++) {
      const [[r, z], [q, v]] = [profile[j - 1], profile[j]],
        deep = Math.hypot(q - r, v - z)
      quad(k, point(q, a, v), point(q, b, v), point(r, b, z), point(r, a, z), s, [
        [(a * r + 9) * g, (run + deep) * g],
        [(b * r + 9) * g, (run + deep) * g],
        [(b * r + 9) * g, run * g],
        [(a * r + 9) * g, run * g],
      ])
      run += deep
    }
  }
}
/** A raised piece of a ring between two radii and two angles. */
function raised(k: Kit, [r, R]: Vec2, [a, b]: Vec2, z: number, out: number, s: Stone) {
  const c = (q: number, t: number, v: number) => point(q, t, v),
    uv: [Vec2, Vec2, Vec2, Vec2] = [
      [0.3, 0.3],
      [0.5, 0.3],
      [0.5, 0.4],
      [0.3, 0.4],
    ],
    dim = { ...s, light: s.light * 0.55 }
  quad(k, c(r, a, out), c(r, b, out), c(R, b, out), c(R, a, out), s, uv)
  quad(k, c(r, a, z), c(r, b, z), c(r, b, out), c(r, a, out), dim, uv)
  quad(k, c(R, b, z), c(R, a, z), c(R, a, out), c(R, b, out), s, uv)
  quad(k, c(r, a, z), c(r, a, out), c(R, a, out), c(R, a, z), dim, uv)
  quad(k, c(r, b, out), c(r, b, z), c(R, b, z), c(R, b, out), dim, uv)
}
const mixed =
  (tones: Stone[], seed: number, spread = 0.2) =>
  (i: number): Stone => {
    const s = tones[Math.floor(chance(seed + i * 3.3) * tones.length)]
    return { ...s, light: s.light * (1 - spread / 2 + spread * chance(seed + i * 7.1)) }
  }
const dusky: Stone = { tint: 'portland:#978670', grain: 1.6, light: 0.85 }
const smoked: Stone = { tint: 'portland:#74695b', grain: 1.6, light: 0.82 }

export function portal(k: Kit) {
  k.at(-(R + 0.05), 0, 0, -Math.PI / 2, () => {
    arches(k)
    jambs(k)
    leaves(k)
    // Plaque with a green church, for St Andrew the Great. Its words are too
    // small to read from the path.
    k.at(R * Math.sin(0.31), 1.72, R * Math.cos(0.31) - R - 0.05, 0.31, () => {
      k.cyl(0, 0, 0.03, 0.27, 0.27, 0.03, '#3d4443', 24, Math.PI / 2)
      k.box(0, -0.03, 0.05, 0.17, 0.12, 0.012, '#2c9b57')
      k.box(0, 0.08, 0.05, 0.07, 0.2, 0.012, '#2c9b57')
      k.box(0, -0.14, 0.05, 0.2, 0.012, 0.01, '#a9b0ab')
    })
  })
}

function arches(k: Kit) {
  // Back of the arch where it stands clear of the round wall
  ring(
    k,
    [
      [1.95, -0.42],
      [1.95, 0.05],
    ],
    30,
    () => worn
  )
  ring(
    k,
    [
      [1.95, 0.05],
      [1.83, 0.075],
      [1.8, 0.05],
      [1.8, -0.03],
    ],
    15,
    mixed([pale, buff, pale, ochre, worn], 2, 0.3),
    0.004
  )
  // Square key pattern in relief
  ring(
    k,
    [
      [1.8, -0.03],
      [1.5, -0.03],
    ],
    30,
    mixed([smoked, dusky], 5)
  )
  const units = 24,
    step = Math.PI / units,
    key = mixed([buff, dusky, worn, buff, dusky], 9, 0.35)
  for (let i = 0; i < units; i++) {
    const a = -Math.PI / 2 + i * step,
      s = key(i),
      bar = 0.035
    raised(k, [1.69, 1.765], [a + 0.006, a + step * 0.5 + bar / 2], -0.03, 0.03, s)
    raised(k, [1.6, 1.69], [a + step * 0.5 - bar / 2, a + step * 0.5 + bar / 2], -0.03, 0.03, s)
    raised(k, [1.53, 1.6], [a + step * 0.5 - bar / 2, a + step + bar / 2 - 0.006], -0.03, 0.03, s)
    if (i < units - 1) raised(k, [1.6, 1.69], [a + step - bar / 2, a + step + bar / 2], -0.03, 0.03, s)
  }
  const roll = (r: number, z: number, d: number): Turn[] =>
    [0, 0.25, 0.5, 0.75, 1].map((t) => [r - d * t, z + d * 0.62 * Math.sin(Math.PI * t)])
  ring(k, [[1.5, -0.03], ...roll(1.5, -0.07, 0.09), [1.41, -0.14]], 26, mixed([dusky, worn, smoked], 13))
  // Zigzags cut across a sloping order. Every other row stands out.
  const teeth = 30,
    rows = 7
  const zig = (i: number, j: number): P3 => {
    const t = -Math.PI / 2 + (Math.PI * i) / (2 * teeth),
      r = 1.41 - (0.23 * j) / rows + (i % 2 ? 0.032 : -0.032),
      z = -0.12 - (0.2 * j) / rows + (j % 2 ? 0.045 : 0)
    return point(Math.min(1.42, Math.max(1.15, r)), t, z)
  }
  const carved = mixed([dusky, smoked, worn], 21, 0.3)
  for (let i = 0; i < 2 * teeth; i++) {
    const s = carved(i >> 2)
    for (let j = 0; j < rows; j++)
      quad(
        k,
        zig(i, j + 1),
        zig(i + 1, j + 1),
        zig(i + 1, j),
        zig(i, j),
        { ...s, light: s.light * (j % 2 ? 0.7 : 1.05) },
        [
          [i * 0.1, j * 0.06],
          [i * 0.1 + 0.1, j * 0.06],
          [i * 0.1 + 0.1, j * 0.06 + 0.06],
          [i * 0.1, j * 0.06 + 0.06],
        ]
      )
  }
  ring(k, [[1.2, -0.32], ...roll(1.18, -0.33, 0.1), [1.08, -0.38]], 24, mixed([smoked, dusky], 31))
  ring(
    k,
    [
      [1.08, -0.37],
      [0.88, -0.37],
    ],
    13,
    mixed([ochre, buff, dusky, ochre], 37, 0.3)
  )
}

function jambs(k: Kit) {
  // Plan of one side from the pilaster in to the door: distance and depth
  const plan: [x: number, z: number, s: Stone][] = [
    [1.97, -0.42, pale],
    [1.97, 0, pale],
    [1.79, 0, pale],
    [1.79, -0.17, worn],
    [1.55, -0.17, dusky],
    [1.55, -0.29, dusky],
    [1.32, -0.29, dusky],
    [1.32, -0.4, dusky],
    [1.09, -0.4, dusky],
    [1.09, -0.37, ochre],
    [0.8, -0.37, ochre],
    [0.8, -0.66, sooty],
  ]
  for (const s of sides) {
    let run = 0
    for (let i = 1; i < plan.length; i++) {
      const [a, z] = plan[i - 1],
        [b, v, stone] = plan[i],
        d = Math.hypot(b - a, v - z),
        n = 7,
        left: Vec2 = s < 0 ? [a, z] : [b, v],
        right: Vec2 = s < 0 ? [b, v] : [a, z]
      for (let j = 0; j < n; j++) {
        const [y, Y] = [(j * impost) / n, ((j + 1) * impost) / n],
          l = stone.light * (0.86 + 0.28 * chance(i * 3 + j * 5 + s)),
          u = (run + j * 0.37) * stone.grain
        quad(
          k,
          [s * left[0], y, left[1]],
          [s * right[0], y, right[1]],
          [s * right[0], Y, right[1]],
          [s * left[0], Y, left[1]],
          { ...stone, light: l },
          [
            [u, y * stone.grain],
            [u + d * stone.grain, y * stone.grain],
            [u + d * stone.grain, Y * stone.grain],
            [u, Y * stone.grain],
          ]
        )
      }
      run += d
    }
    const shafts: [x: number, z: number, r: number, tint: string][] =
      s < 0
        ? [
            [1.66, -0.06, 0.085, 'portland:#e8d9b8'],
            [1.43, -0.19, 0.08, 'portland:#6a5f52'],
            [1.2, -0.31, 0.075, 'portland:#74614b'],
          ]
        : [
            [1.66, -0.06, 0.085, 'portland:#94705b'],
            [1.43, -0.19, 0.08, 'portland:#7d6a4c'],
            [1.2, -0.31, 0.075, 'portland:#655a4d'],
          ]
    for (const [i, [x, z, r, tint]] of shafts.entries()) {
      const u = s * x,
        cap = i ? 'portland:#6b5d4a' : s < 0 ? 'portland:#8f8068' : 'portland:#5d5347'
      k.cyl(u, 1.33, z, r, r, 1.56, tint, 14)
      // Capital: a cushion with three scallops under a square block
      k.cyl(u, 2.12, z, r + 0.02, r + 0.02, 0.03, cap, 14)
      k.cyl(u, 2.2, z, 0.115, r, 0.15, cap, 10)
      k.box(u, 2.295, z, 0.225, 0.06, 0.225, cap)
      for (const v of [-1, 0, 1]) k.cyl(u + v * 0.07, 2.245, z + 0.095, 0.036, 0.02, 0.1, cap, 7)
      // Base and stepped blocks, renewed in pale stone
      const y = i === 0 ? 0.44 : i === 1 ? 0.42 : 0.4,
        w = [0.4, 0.27, 0.25][i],
        front = [0.16, -0.01, -0.13][i]
      k.cyl(u, y + 0.045, z, 0.105, 0.125, 0.09, tint, 14)
      k.cyl(u, y + 0.115, z, 0.085, 0.1, 0.06, tint, 14)
      const cx = i === 0 ? s * 1.76 : u
      slab(k, cx, 0.1, (front - 0.5) / 2, w + 0.1, 0.26, front + 0.5, i === 1 ? buff : pale)
      slab(k, cx, y / 2 + 0.11, (front - 0.56) / 2, w, y - 0.22, front + 0.44, i === 2 ? buff : pale)
    }
    slab(k, s * 0.96, 0.14, -0.42, 0.24, 0.3, 0.16, buff)
    // Impost blocks step back with the orders and carry a band of diamonds.
    for (const [a, b, front, stone] of [
      [1.55, 2.06, 0.09, pale],
      [1.31, 1.55, -0.06, s < 0 ? dusky : smoked],
      [1.06, 1.31, -0.18, s < 0 ? smoked : dusky],
    ] as const) {
      const c = (s * (a + b)) / 2,
        w = b - a
      slab(k, c, 2.37, (front - 0.5) / 2, w, 0.1, front + 0.5, stone)
      slab(k, c, 2.31, (front - 0.55) / 2, w - 0.02, 0.03, front + 0.45, stone)
      const n = Math.round(w / 0.085),
        ink = stone === pale ? '#8d7f66' : '#2f2a24'
      for (let i = 0; i < n; i++) {
        const u = c - w / 2 + ((i + 0.5) * w) / n,
          h = (0.5 * w) / n,
          z = front + 0.004
        for (const v of sides)
          k.tri(
            [u - h, 2.37 + v * 0.036, z],
            v < 0 ? [u + h, 2.37 + v * 0.036, z] : [u, 2.37 + v * 0.006, z],
            v < 0 ? [u, 2.37 + v * 0.006, z] : [u + h, 2.37 + v * 0.036, z],
            ink
          )
      }
    }
  }
  // Pyramid teeth all round the door, up both jambs and over the head
  const tooth = (a: P3, b: P3, tip: P3, i: number) => {
    const s = mixed([smoked, dusky, smoked, worn, sooty], 51, 0.4)(i),
      peak: P3 = [(a[0] + b[0] + tip[0] * 1.2) / 3.2, (a[1] + b[1] + tip[1] * 1.2) / 3.2, a[2] + 0.075]
    for (const [j, [p, q]] of [
      [a, b],
      [b, tip],
      [tip, a],
    ].entries())
      k.tri(
        p,
        q,
        peak,
        s.tint,
        [
          [0.3, 0.3],
          [0.5, 0.3],
          [0.4, 0.4],
        ],
        Array(3).fill(s.light * [1.25, 0.95, 0.7][j]) as P3
      )
  }
  const n = 22,
    z = -0.366
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n,
      b = a + Math.PI / n
    tooth(point(0.92, b, z), point(0.92, a, z), point(0.78, (a + b) / 2, z), i)
  }
  const m = 17
  for (const s of sides)
    for (let i = 0; i < m; i++) {
      const [y, Y] = [0.3 + (i * (impost - 0.3)) / m, 0.3 + ((i + 1) * (impost - 0.3)) / m],
        [p, q]: [P3, P3] = [
          [s * 0.92, y, z],
          [s * 0.92, Y, z],
        ]
      tooth(...((s < 0 ? [q, p] : [p, q]) as [P3, P3]), [s * 0.78, (y + Y) / 2, z], i + 40 + s * 20)
    }
  // Reveal of the head
  ring(
    k,
    [
      [0.88, -0.37],
      [0.8, -0.38],
      [0.8, -0.68],
    ],
    20,
    () => sooty
  )
}

function leaves(k: Kit) {
  const half = 0.8,
    z = -0.64,
    top = (x: number) => impost + low * Math.sqrt(Math.max(0, half * half - x * x)),
    boards = 4
  const oak = ['matte:#6b5342', 'matte:#5d483b', 'matte:#755a45', 'matte:#634d3f']
  for (const s of sides) {
    for (let i = 0; i < boards; i++) {
      const [a, b] = [0.012 + (i * (half - 0.012)) / boards, 0.004 + ((i + 1) * (half - 0.012)) / boards]
      const tint = oak[(i * 3 + (s < 0 ? 1 : 0)) % 4]
      for (let j = 0; j < 3; j++) {
        const [p, q] = [a + ((b - a) * j) / 3, a + ((b - a) * (j + 1)) / 3]
        const [l, r] = s < 0 ? [-q, -p] : [p, q]
        flat(k, [l, 0.02, z], [r, 0.02, z], [r, top(r), z], [l, top(l), z], tint)
      }
    }
    // Rows of square studs
    for (let y = 0.12; y < 3; y += 0.155)
      for (let i = 0; i < 7; i++) {
        const x = s * (0.06 + i * 0.112 + ((Math.round(y / 0.155) % 2) * 0.056 - 0.02))
        if (Math.abs(x) > half - 0.03 || y > top(x) - 0.05) continue
        const r = 0.014,
          tip: P3 = [x, y, z + 0.018],
          c: P3[] = [
            [x - r, y - r, z],
            [x + r, y - r, z],
            [x + r, y + r, z],
            [x - r, y + r, z],
          ]
        c.forEach((p, j) => k.tri(p, c[(j + 1) % 4], tip, '#221d1b'))
      }
    // Iron C hinges, their straps split into curls
    for (const y of [0.6, 2.13]) {
      const u = (x: number) => s * x,
        turn = (cx: number, cy: number, r: number, a: number, b: number, n = 8): Vec2[] =>
          every(a, b, (b - a) / n).map((t) => [u(cx + r * Math.cos(t * rad)), cy + r * Math.sin(t * rad)])
      const front = z + 0.03,
        ink = '#1f2124'
      k.box(u(0.43), y, z + 0.016, 0.7, 0.062, 0.03, ink)
      ribbon(k, turn(0.51, y, 0.25, -128, 128, 14), 0.062, front, ink)
      for (const v of sides) {
        ribbon(k, turn(0.3, y + v * 0.265, 0.06, v * 45, v * -190, 7), 0.035, front, ink)
        ribbon(k, turn(0.1, y + v * 0.062, 0.05, v * -90, v * 150, 7), 0.034, front, ink)
        ribbon(k, turn(0.26, y + v * 0.05, 0.04, v * -90, v * 160, 6), 0.026, front, ink)
      }
    }
  }
  // Dark gaps between the boards
  fill(k, outline({ x: 0, half, foot: 0, spring: impost, rise: low * half, low: 'oval' }), z - 0.012, shade)
  // Ring handle
  k.cyl(-0.17, 1.36, z + 0.02, 0.06, 0.06, 0.03, '#1f2124', 12, Math.PI / 2)
  const loop = every(0, 360, 30).map(
    (t): Vec2 => [-0.17 + 0.05 * Math.sin(t * rad), 1.31 + 0.06 * Math.cos(t * rad)]
  )
  ribbon(k, loop, 0.016, z + 0.05, '#34373a')
  // Notice sheet with a red heading. The words change, so they are left out.
  k.box(-0.36, 1.66, z + 0.014, 0.33, 0.48, 0.012, '#e9e7e1')
  k.box(-0.36, 1.83, z + 0.022, 0.33, 0.14, 0.006, '#c03a42')
}

/** Clerestory window of the drum: a light in a deep nook behind two shafts. */
function clerestory(k: Kit, deg: number, i: number) {
  const f = bent(k, D),
    x = -deg * rad * D
  const outer: Arch = { x, half: 0.46, foot: 7.6, spring: 8.92, rise: 0.46 },
    light: Arch = { x, half: 0.24, foot: 7.76, spring: 8.86, rise: 0.24 },
    n = 6,
    back = -0.17
  const up = (g: number) => outline(outer, g, n, outer.spring)
  // Projecting label, then the wedge stones of the arch
  mould(f, [up(0.25), up(0.23), up(0.16), up(0.16)], [0, 0.065, 0.07, 0.005], [pale, pale, worn])
  const tones = [ochre, buff, worn, dusky]
  const ringed = [up(0.16), up(0)]
  for (let j = 1; j < ringed[0].length; j++) {
    const s = tones[Math.floor(chance(i * 5 + j * 3) * 4)],
      [a, b, c, d] = [ringed[0][j - 1], ringed[1][j - 1], ringed[1][j], ringed[0][j]],
      g = (p: Vec2): Vec2 => [p[0] * 1.6, p[1] * 1.6]
    quad(f, [...a, 0.004], [...b, 0.004], [...c, 0.004], [...d, 0.004], s, [g(a), g(b), g(c), g(d)])
  }
  mould(f, [up(0), up(0)], [0.004, back], sooty)
  // The nook for the shafts below the springing
  const w = 0.67
  for (const s of sides) {
    const u = x + s * w
    quad(f, [u, 7.58, 0], [u, 7.58, back], [u, 8.9, back], [u, 8.9, 0], worn, [
      [0, 0],
      [0.3, 0],
      [0.3, 2],
      [0, 2],
    ])
  }
  pierced(
    f,
    [x - w, x + w],
    7.58,
    (u) => (Math.abs(u - x) < 0.46 ? crown(outer, u) : 8.9),
    buff,
    [{ arch: light, grow: 0 }],
    {
      z: back,
      more: [-0.46, -0.3, 0, 0.3, 0.46].map((u) => x + u).concat(outline(outer, 0, n).map(([u]) => u)),
    }
  )
  const inner = (g: number) => outline(light, g, 5)
  mould(f, [inner(0.05), inner(0)], [back + 0.004, back - 0.16], worn)
  fill(f, inner(0), back - 0.16, glass)
  leads(f, light, back - 0.145, [0.24, 0.28])
  slab(f, x, 7.7, back + 0.06, 0.62, 0.13, 0.16, pale)
  around(k, D, deg, () => {
    for (const s of sides) {
      const u = s * 0.575,
        z = -0.06,
        tint = chance(i * 3 + s) > 0.5 ? worn.tint : jamb.tint
      k.box(u, 7.6, z + 0.02, 0.2, 0.07, 0.2, buff.tint)
      k.cyl(u, 7.665, z, 0.075, 0.095, 0.07, tint, 8)
      k.cyl(u, 8.18, z, 0.066, 0.066, 1, tint, 9)
      k.cyl(u, 8.78, z, 0.115, 0.07, 0.17, sooty.tint, 8)
      for (const v of sides) k.cyl(u + v * 0.065, 8.81, z + 0.065, 0.04, 0.02, 0.1, worn.tint, 6)
    }
  })
  for (const s of sides) {
    slab(f, x + s * 0.64, 8.905, -0.02, 0.37, 0.08, 0.3, pale)
    slab(f, x + s * 0.63, 8.85, -0.03, 0.3, 0.03, 0.24, worn)
  }
}

export function drum(k: Kit) {
  const f = bent(k, D),
    half = Math.PI * D,
    top = 10.04
  // Lead flashing over the slates, then a moulded base
  lathe(
    k,
    [
      [D + 0.24, drumFoot - 0.1],
      [D + 0.13, drumFoot + 0.02],
    ],
    -180,
    180,
    7.5,
    { tint: lead, grain: 1, light: 1 }
  )
  lathe(
    k,
    [
      [D + 0.13, drumFoot - 0.05],
      [D + 0.13, drumFoot + 0.12],
      [D + 0.09, drumFoot + 0.17],
      [D - 0.01, drumFoot + 0.22],
    ],
    -180,
    180,
    7.5,
    buff
  )
  // The three bays towards the chancel lie behind the other roofs.
  const bays = [-135, -90, -45, 0, 45, 90, 135, 180]
  const holes = bays.slice(0, 7).map(
    (deg): Hole => ({
      arch: { x: -deg * rad * D, half: 0.46, foot: 7.58, spring: 8.92, rise: 0.46 },
      grow: 0.21,
    })
  )
  // The opening narrows from the shafts to the arch, behind the abacus.
  const span: Vec2 = [-half, half]
  pierced(f, span, 7.5, top, mortar, holes, { z: -0.02, more: every(-half, half, 0.35) })
  stones(f, span, [7.54, top], drumStone, 71, {
    holes,
    // Deposits under the corbels and a flint-grey band at the lead apron.
    grime: (_, y) => 1 - 0.49 * smooth(9.29, 9.92, y) - 0.32 * (1 - smooth(7.56, 8.06, y)),
  })
  for (const [i, deg] of bays.entries()) {
    // The window towards the chancel is hidden between the roofs.
    if (deg < 180) clerestory(k, deg, i)
    const x = -(deg + 22.5) * rad * D,
      w = 0.37
    slab(f, x, 8.8, 0.045, w, 2.48, 0.11, pale)
    for (let j = 1; j < 9; j++) slab(f, x, 7.56 + j * 0.277, 0.102, w, 0.008, 0.002, mortar)
    slab(f, x, drumFoot + 0.08, 0.12, w + 0.16, 0.2, 0.16, buff)
    slab(f, x, drumFoot + 0.21, 0.09, w + 0.07, 0.07, 0.12, pale)
    if (i < 7) corbels(k, x + w / 2, x + 45 * rad * D - w / 2, i)
  }
  // Two courses, black lead and the deep eaves of the cone
  lathe(
    k,
    [
      [D + 0.17, 10.02],
      [D + 0.17, 10.1],
    ],
    -180,
    180,
    7.5,
    worn
  )
  lathe(
    k,
    [
      [D + 0.17, 10.1],
      [D + 0.24, 10.11],
      [D + 0.24, 10.17],
      [D + 0.1, 10.19],
      [4.44, 10.24],
      [4.5, 10.22],
      [4.5, 10.27],
    ],
    -180,
    180,
    7.5,
    { tint: 'metal:#444950', grain: 1, light: 1 }
  )
  for (let i = 0; i < 30; i++) around(k, 4.3, i * 12 + 6, () => k.box(0, 10.2, 0, 0.06, 0.06, 0.26, '#1e1c1b'))
  slateCone(k, { foot: [4.49, 10.27], head: [0.1, 15.85], rows: 34, size: 0.33, span: () => 180 }, 2)
}

/** Row of small arches on rounded corbels between two strips. */
function corbels(k: Kit, from: number, to: number, seed: number) {
  const f = bent(k, D),
    n = 7,
    step = (to - from) / n,
    out = 0.15,
    top = 10.04
  for (let i = 0; i < n; i++) {
    const x = from + (i + 0.5) * step,
      s = mixed([worn, buff, ochre, dusky, worn], seed * 11, 0.3)(i),
      a: Arch = { x, half: step * 0.31, foot: 9.8, spring: 9.86, rise: step * 0.31 },
      p = outline(a, 0, 3)
    for (let j = 2; j < p.length - 1; j++)
      plane(f, [...p[j - 1], out], [...p[j], out], [p[j][0], top, out], [p[j - 1][0], top, out], s)
    mould(f, [p, p], [out, 0], { ...smoked, light: 0.6 })
    for (const t of sides) {
      // Half of the stone on either side of the arch
      const [u, v] = [x + t * a.half, x + (t * step) / 2],
        [l, r] = t < 0 ? [v, u] : [u, v]
      plane(f, [l, 9.8, out], [r, 9.8, out], [r, top, out], [l, top, out], s)
      const curve: Vec2[] = [
        [9.8, out],
        [9.74, out - 0.02],
        [9.7, out - 0.07],
        [9.68, 0],
      ]
      for (let j = 1; j < curve.length; j++)
        plane(
          f,
          [l, curve[j][0], curve[j][1]],
          [r, curve[j][0], curve[j][1]],
          [r, curve[j - 1][0], curve[j - 1][1]],
          [l, curve[j - 1][0], curve[j - 1][1]],
          {
            ...s,
            light: s.light * (1 - 0.22 * j),
          }
        )
      flat(f, [u, 9.8, 0], [u, 9.8, out], [u, 9.7, out - 0.07], [u, 9.68, 0], shade)
    }
  }
}

/** Lead ball, cross and gilded cock on the point of the roof. */
export function finial(k: Kit) {
  k.cyl(0, 15.82, 0, 0.13, 0.24, 0.24, lead, 12)
  k.ball(0, 16.05, 0, 0.2, 0.19, 0.2, lead)
  k.cyl(0, 16.33, 0, 0.03, 0.12, 0.36, lead, 10)
  k.cyl(0, 17.1, 0, 0.018, 0.026, 1.4, iron, 8)
  for (const s of sides) {
    k.rod(0, 17.25, 0, 0, 17.25, s * 0.26, 0.016, iron, 6)
    k.ball(0, 17.25, s * 0.27, 0.035, 0.035, 0.035, 'metal:#c99a3c')
    k.rod(0, 17.25, 0, s * 0.14, 17.25, 0, 0.014, iron, 6)
  }
  k.ball(0, 17.8, 0, 0.05, 0.05, 0.05, 'metal:#d3a645')
  const cock: Vec2[] = [
    [-0.24, 18.02],
    [-0.27, 18.2],
    [-0.2, 18.27],
    [-0.12, 18.17],
    [-0.06, 18.05],
    [0.06, 18.05],
    [0.11, 18.2],
    [0.15, 18.27],
    [0.2, 18.2],
    [0.25, 18.17],
    [0.19, 18.13],
    [0.16, 17.98],
    [0.08, 17.9],
    [-0.08, 17.9],
    [-0.18, 17.98],
  ]
  k.at(0, 0, 0, Math.PI / 2, () => {
    for (const z of [-0.012, 0.012])
      for (let i = 0; i < cock.length; i++) {
        const [a, b] = [cock[i], cock[(i + 1) % cock.length]]
        k.tri([0, 18, z], [...a, z], [...b, z], 'metal:#dbae4c')
      }
  })
}
