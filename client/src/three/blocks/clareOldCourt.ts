import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { windowGlass } from '../wallPanel'
import { collegeGlazing } from './collegeGlazing'

// Old Court, shared by both gatehouses, the Hall, the Lodge and the Chapel.
// The string courses run level round the court as the ground falls to the Cam.
// Datum is the median of the south range. Each building retains its own footing.
// https://historicengland.org.uk/listing/the-list/list-entry/1320280
// https://www.cambridge2000.com/cambridge2000/html/0005/P5311030.html
export const cornice = 11.42
export const ketton = 'stone:#f2debb'
export const trim = 'stone:#fff5e8'
export const weathered = 'stone:#bba17e'
// Keep the warm Ketton colour on the Cam, using the lighter variant of
// the same coursed scan. The pale shafts and pilasters are distinct from
// the weathered hoods on both bright and overcast days.
export const courtStone = { ketton, trim, weathered }
export const riverStone = {
  ketton: 'portland:#fff0d8',
  trim: 'portland:#fff8ea',
  weathered: 'portland:#d7c3a5',
}
export const roof = 'slate:#bbad94'
export const iron = 'metal:#343234'
export const sides = [-1, 1] as const
type P = [number, number, number]

// Glazing bars and the silhouettes of the turned balusters share a single
// sheet of triangles. Keep the deeper stone mullions and strings in relief.
export function strip(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const a: P = [x - w / 2, y - h / 2, z],
    b: P = [x + w / 2, y - h / 2, z],
    c: P = [x + w / 2, y + h / 2, z],
    d: P = [x - w / 2, y + h / 2, z]
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

// One roof pitch in map space, with the texture running along the eave even
// where that eave runs north-south. Equal ridge endpoints make an end hip.
export function pitch(k: Kit, a: Vec2, b: Vec2, left: Vec2, right: Vec2, rise: number, finish = roof) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const dx = (b[0] - a[0]) / w,
    dz = (b[1] - a[1]) / w
  const uv = ([x, z]: Vec2): [number, number] => [
    (x - a[0]) * dx + (z - a[1]) * dz,
    Math.hypot(rise, (x - a[0]) * dz - (z - a[1]) * dx),
  ]
  const low = cornice - 0.015
  const high = cornice + rise
  const p: P = [a[0], low, a[1]],
    q: P = [b[0], low, b[1]],
    l: P = [left[0], high, left[1]],
    r: P = [right[0], high, right[1]]
  k.tri(p, q, r, finish, [[0, 0], [w, 0], uv(right)])
  if (left !== right) k.tri(p, r, l, finish, [[0, 0], uv(right), uv(left)])
}

// A returning pitch at the re-entrant corner under two joining ridges.
export function valley(k: Kit, foot: Vec2, a: Vec2, b: Vec2) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1],
    length = Math.hypot(dx, dz)
  const x = foot[0] - a[0],
    z = foot[1] - a[1]
  const along = (x * dx + z * dz) / length
  const slope = Math.hypot(2.555, (x * dz - z * dx) / length)
  k.tri([foot[0], cornice - 0.015, foot[1]], [a[0], cornice + 2.54, a[1]], [b[0], cornice + 2.54, b[1]], roof, [
    [along, 0],
    [0, slope],
    [length, slope],
  ])
}

export function rail(k: Kit, x: number, w: number, spans: number, { ketton, trim } = courtStone) {
  const y = cornice
  k.box(x, y - 0.24, 0.055, w, 0.28, 0.27, ketton)
  k.box(x, y - 0.075, 0.102, w, 0.15, 0.47, trim)
  k.box(x, y + 0.135, 0.004, w, 0.27, 0.29, ketton)
  k.box(x, y + 1.066, 0.02, w, 0.122, 0.34, trim)
  const step = (w - 0.34) / spans
  const n = Math.max(3, Math.round(step / 0.366))
  for (let j = 0; j <= spans; j++) {
    const u = x + (j - spans / 2) * step
    k.box(u, y + 0.638, 0.006, 0.34, 0.746, 0.3, trim)
    if (j === spans) break
    for (let i = 0; i < n; i++) {
      const v = u + 0.17 + ((i + 0.5) * (step - 0.34)) / n
      const edge = (dy: number, r: number): P => [v + r, y + dy, 0.089]
      const a = edge(0.26, -0.075),
        b = edge(0.26, 0.075)
      const c = edge(0.49, 0.107),
        d = edge(0.49, -0.107)
      const e = edge(0.865, 0.046),
        f = edge(0.865, -0.046)
      const g = edge(1.01, 0.09),
        h = edge(1.01, -0.09)
      k.tri(a, b, c, trim)
      k.tri(a, c, d, trim)
      k.tri(d, c, e, trim)
      k.tri(d, e, f, trim)
      k.tri(f, e, g, trim)
      k.tri(f, g, h, trim)
    }
  }
}

export function pediment(k: Kit, x: number, y: number, z: number, w: number, rise: number, finish = trim) {
  const a = Math.atan2(rise, w / 2)
  k.tri([x - w / 2, y, z], [x + w / 2, y, z], [x, y + rise, z], finish)
  for (const s of sides)
    k.box(x + (s * w) / 4, y + rise / 2, z, w / (2 * Math.cos(a)) + 0.05, 0.102, 0.21, finish, 0, 0, -s * a)
  k.box(x, y, z, w + 0.13, 0.108, 0.22, finish)
}

// The head of a blind panel, arch or window, springing at y.
export function arch(
  k: Kit,
  x: number,
  y: number,
  z: number,
  radius: number,
  rise: number,
  border: number,
  fill: string,
  rim = trim,
  stones = false,
  depth = 0
) {
  const n = stones ? 15 : 10
  const point = (i: number, t: number, d: number): P => [
    x + (radius + t) * Math.cos((i * Math.PI) / n),
    y + (rise + t) * Math.sin((i * Math.PI) / n),
    z + d,
  ]
  let along = 0
  for (let i = 0; i < n; i++) {
    k.tri([x, y, z], point(i, 0, 0), point(i + 1, 0, 0), fill)
    const a = point(i, 0, 0.03),
      b = point(i, border, 0.03),
      c = point(i + 1, border, 0.03),
      d = point(i + 1, 0, 0.03)
    const tint = stones && i % 2 === 0 ? weathered : rim
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
    if (depth) {
      const e = point(i, border, 0.03 - depth),
        f = point(i + 1, border, 0.03 - depth)
      const end = along + Math.hypot(c[0] - b[0], c[1] - b[1])
      k.tri(b, e, f, tint, [
        [along, 0],
        [along, depth],
        [end, depth],
      ])
      k.tri(b, f, c, tint, [
        [along, 0],
        [end, depth],
        [end, 0],
      ])
      along = end
    }
  }
}

export function dormer(k: Kit, x: number, round = false, river = false) {
  // The Master's Garden lights rise above the balustrade. Keep their
  // painted faces forward of the lead cheeks and below the existing ridge.
  const lift = river ? 0.706 : 0
  const y = cornice + 1.145 + lift
  k.box(x, y - 0.49 - lift / 2, -1.354, 1.715, 1.104 + lift, 1.848, river ? 'metal:#d5c7b1' : '#e4ded1')
  if (river) {
    strip(k, x, y - 0.493, -0.42, 1.707, 1.034, '#eeeae2')
    k.box(x, y - 0.01, -0.355, 1.881, 0.103, 0.232, '#e8e6df')
  }
  strip(k, x, y - 0.425, -0.408, 1.36, 0.89, river ? 'glass:#b4bfc1' : 'glass:#415061')
  strip(k, x, y - 0.425, -0.395, 0.068, 0.89, '#d8d7c9')
  if (round)
    arch(
      k,
      x,
      y,
      -0.34,
      0.813,
      river ? 0.61 : 0.44,
      0.126,
      '#f1ede5',
      river ? 'metal:#adaca7' : '#a4a3a3',
      false,
      2.014
    )
  else {
    // Fold a pair of lead slopes behind each triangular cheek.
    const peak: P = [x, y + (river ? 0.687 : 0.593), -0.316]
    const back = -2.496
    const left: P = [x - 0.966, y, -0.316]
    const right: P = [x + 0.966, y, -0.316]
    k.tri(left, right, peak, '#f1ede5')
    if (river) {
      for (const s of sides)
        k.box(x + s * 0.483, y + 0.3435, -0.309, 1.254, 0.089, 0.146, 'metal:#adaca7', 0, 0, -s * 0.618)
      k.tri([x + 0.966, y, back], [x - 0.966, y, back], [x, peak[1], back], 'metal:#888989')
    }
    for (const [a, b] of [
      [left, peak],
      [peak, right],
    ]) {
      const c: P = [b[0], b[1], back],
        d: P = [a[0], a[1], back]
      k.tri(a, b, c, 'metal:#878988')
      k.tri(a, c, d, 'metal:#878988')
    }
  }
}

// Carved chimney stacks are substantial features visible from the river.
// The arched recesses start well above the restored Collyweston slates.
export function stack(k: Kit, x: number, z: number, height = 17.7, finish = courtStone) {
  const { ketton, trim } = finish
  const inset = finish === riverStone ? 'portland:#efe2ca' : finish.weathered
  k.box(x, (height + cornice) / 2, z, 1.32, height - cornice, 1.32, ketton)
  for (const y of [13.88, height - 0.38, height]) k.box(x, y, z, 1.61, 0.19, 1.61, trim)
  if (finish === riverStone) k.box(x, height - 0.114, z, 1.693, 0.081, 1.693, 'metal:#888070')
  for (const s of sides)
    for (const t of sides)
      k.box(x + s * 0.62, (14.04 + height) / 2, z + t * 0.62, 0.23, height - 14.04, 0.23, trim)
  for (let i = 0; i < 4; i++)
    k.at(x, 0, z, (i * Math.PI) / 2, () => {
      const top = height - 0.875
      strip(k, 0, (top + 14.174) / 2, 0.672, 0.78, top - 14.174, inset)
      arch(k, 0, top, 0.672, 0.39, 0.31, 0.064, inset, trim)
    })
}

export function light(k: Kit, x: number, y: number, lights: number, h = 1.86) {
  const w = lights * 0.597
  const tone = lights === 2 ? 'glass:#414853' : 'glass:#525963'
  k.box(x, y, 0.021, w + 0.21, h + 0.226, 0.087, 'stone:#9d805e')
  strip(k, x, y, 0.079, w, h, tone)
  for (let i = 1; i < lights; i++) k.box(x + (i - lights / 2) * 0.597, y, 0.107, 0.123, h + 0.09, 0.123, ketton)
  for (let i = 0; i < lights; i++) strip(k, x + (i + 0.5 - lights / 2) * 0.597, y, 0.094, 0.022, h, '#928470')
  for (let j = 1; j < 5; j++) strip(k, x, y + h * (j / 5 - 0.5), 0.098, w, 0.025, '#918574')
  k.box(x, y - h / 2 - 0.083, 0.09, w + 0.33, 0.14, 0.242, trim)
  if (lights === 3) k.box(x, y + h / 2 + 0.107, 0.067, w + 0.34, 0.125, 0.202, ketton)
}

export function ranges(
  k: Kit,
  x: number,
  w: number,
  bays: number,
  firstLights: 2 | 3 = 2,
  stair?: 'left' | 'right' | 'centre',
  blank = 0
) {
  const step = (w - blank) / bays
  const door =
    stair === 'left' ? 0 : stair === 'right' ? bays - 1 : stair === 'centre' ? Math.floor(bays / 2) : -1
  const gate = x + blank / 2 + (door + 0.5 - bays / 2) * step
  const plinth = (u: number, width: number) => {
    if (width <= 0) return
    k.box(u, -0.082, 0.033, width, 1.59, 0.143, 'stone:#d6c5ab')
    k.box(u, 0.731, 0.062, width, 0.105, 0.204, trim)
  }
  if (door < 0) plinth(x, w)
  else {
    const left = x - w / 2,
      right = x + w / 2
    plinth((left + gate - 0.8) / 2, gate - 0.8 - left)
    plinth((right + gate + 0.8) / 2, right - gate - 0.8)
  }
  for (const y of [3.943, 7.507]) {
    k.box(x, y - 0.137, 0.058, w, 0.142, 0.228, weathered)
    k.box(x, y, 0.108, w, 0.143, 0.317, trim)
  }
  rail(k, x, w, bays)
  for (let i = 0; i < bays; i++) {
    const u = x + blank / 2 + (i + 0.5 - bays / 2) * step
    const n = i % 2 ? 5 - firstLights : firstLights
    if (i === door) staircase(k, u, stair === 'centre' || stair === 'left')
    else light(k, u, 2.282, n, 1.945)
    light(k, u, 5.802, n, 1.994)
    light(k, u, 9.292, n)
    dormer(k, u, n === 2 && i % 4 === (firstLights === 2 ? 2 : 1))
    if (i && i % 3 === 0) {
      k.box(u - step / 2, 5.89, 0.184, 0.071, 11.12, 0.078, iron)
      k.box(u - step / 2, 11.1, 0.2, 0.19, 0.215, 0.185, iron)
    }
  }
}

export function staircase(k: Kit, x: number, curved = false) {
  k.box(x, 1.115, 0.029, 1.56, 2.72, 0.091, '#55372a')
  arch(k, x, 2.475, 0.078, 0.78, 0.78, 0.216, '#311f1a', trim, true)
  for (const s of sides) {
    k.box(x + s * 0.891, 1.135, 0.069, 0.225, 2.775, 0.189, trim)
    k.box(x + s * 0.891, 2.419, 0.112, 0.38, 0.154, 0.255, trim)
    for (const y of [0.926, 1.962]) k.box(x + s * 0.367, y, 0.097, 0.534, 0.838, 0.063, '#865635')
  }
  k.box(x + 0.12, 1.371, 0.151, 0.078, 0.243, 0.094, 'metal:#c5995a')
  k.box(x, 0.14, 0.109, 1.778, 0.33, 0.246, trim)
  k.box(x, 3.472, 0.104, 2.08, 0.168, 0.289, trim)
  if (curved) arch(k, x, 3.54, 0.265, 1.01, 0.45, 0.135, weathered, trim, false, 0.293)
  else pediment(k, x, 3.577, 0.218, 2.13, 0.414)
}

// Closed at the mapped gate line on both sides, as in the collision plan.
// The two courses of the west arch straddle the Lodge boundary.
export function gate(k: Kit, east: boolean, inside: boolean) {
  const { ketton, trim, weathered } = east || inside ? courtStone : riverStone
  const r = east ? 1.76 : 1.48
  const y = east ? 2.66 : 2.41
  const head = y + r + 0.62
  k.box(0, (y - 0.54) / 2, 0.026, 2 * r, y + 0.54, 0.11, '#816148')
  arch(k, 0, y, 0.081, r, r, 0.406, '#71503d', ketton, true, 0.124)
  for (let i = -6; i <= 6; i++) {
    const x = (i * r) / 7
    const top = y + Math.sqrt(r * r - x * x)
    k.box(x, (top - 0.37) / 2, 0.115, i ? 0.046 : 0.097, top + 0.37, 0.04, iron)
  }
  for (const level of [0.58, 1.74, y]) k.box(0, level, 0.135, 2 * r, 0.065, 0.045, iron)
  for (const s of sides) {
    k.box((s * r) / 2, 0.173, 0.126, r - 0.113, 0.674, 0.057, '#63412e')
    k.box(s * 0.176, 1.362, 0.181, 0.093, 0.34, 0.077, 'metal:#cca763')
    for (const level of [0.683, 1.634]) {
      k.box(s * r * 0.735, level, 0.155, r * 0.49, 0.095, 0.057, iron)
      k.box(s * r * 0.478, level, 0.16, 0.129, 0.129, 0.055, iron, 0, 0, Math.PI / 4)
    }
  }
  for (const s of sides) {
    const x = s * (r + 0.895)
    k.box(s * (r + 0.202), y / 2 - 0.12, 0.052, 0.412, y + 0.245, 0.175, ketton)
    k.box(x, head / 2 - 0.21, 0.064, 0.514, head + 0.41, 0.215, ketton)
    if (east || !inside)
      for (let i = 0; i < 5; i++) k.box(x, 1.081 + i * 0.687, 0.117, 0.604, 0.279, 0.218, weathered)
    k.box(x, 0.252, 0.092, 0.796, 1.17, 0.237, trim)
    k.box(x, 0.862, 0.107, 0.828, 0.13, 0.243, weathered)
    k.box(x, head - 0.395, 0.154, 0.82, 0.227, 0.352, trim)
  }
  k.box(0, head - 0.134, 0.136, 2 * r + 2.64, 0.31, 0.38, ketton)
  k.box(0, head + 0.038, 0.171, 2 * r + 2.83, 0.131, 0.523, trim)
  // Pendant over the central joint in the ironwork.
  k.box(0, y + r + 0.215, 0.158, 0.282, 0.484, 0.205, trim)
  k.box(0, y + r + 0.092, 0.376, 0.082, 0.082, 0.515, iron)
  k.box(0, y + r - 0.174, 0.594, 0.281, 0.431, 0.255, '#b9afa0')
  k.box(0, y + r + 0.061, 0.594, 0.372, 0.098, 0.314, iron)
  k.box(0, y + r - 0.409, 0.594, 0.289, 0.086, 0.286, iron)
}

// The octagonal lantern over the ante-chapel and the smaller bell turret
// above the Hall share a lead dome, but have different drum proportions.
export function lantern(k: Kit, x: number, z: number, chapel: boolean) {
  const radius = chapel ? 2.637 : 1.294
  const y = chapel ? 13.29 : 14.016
  const h = chapel ? 3.86 : 3.391
  const face = 0.92388 * radius
  const width = 0.76537 * radius
  const white = 'portland:#e9e6df'
  const lead = 'metal:#89939b'
  k.cyl(x, (y + cornice) / 2, z, radius + 0.048, radius + 0.048, y - cornice + 0.18, lead, 8)
  k.cyl(x, y + h / 2, z, radius, radius, h, white, 8)
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4
    k.at(x, y, z, a, () =>
      k.at(0, 0, face, 0, () => {
        const w = width * (chapel ? 0.54 : 0.71)
        const top = h - (chapel ? 0.986 : 0.72)
        k.box(0, (top + 0.225) / 2, 0.023, w, top - 0.225, 0.082, chapel ? 'glass:#627486' : '#2d353d')
        arch(k, 0, top, 0.064, w / 2, w / 2, 0.083, chapel ? 'glass:#546674' : '#2d353d', white)
        if (chapel) {
          for (let j = -1; j <= 1; j++)
            strip(k, (j * w) / 4, (top + 0.225) / 2, 0.082, 0.041, top - 0.225, '#f1ede3')
          for (let j = 1; j <= 6; j++) strip(k, 0, 0.224 + (j * (top - 0.225)) / 6, 0.086, w, 0.047, '#f1ede3')
        }
        k.box(-width / 2, h / 2, 0.04, 0.151, h, 0.197, white)
      })
    )
  }
  k.cyl(x, y + h, z, radius + 0.205, radius + 0.205, 0.217, white, 8)
  const cap = chapel ? 1.94 : 1.061
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 8,
      b = a + Math.PI / 8
    k.cyl(
      x,
      y + h + 0.1 + (cap * (Math.sin(a) + Math.sin(b))) / 2,
      z,
      radius * Math.cos(b),
      radius * Math.cos(a),
      cap * (Math.sin(b) - Math.sin(a)),
      lead,
      8
    )
    if (chapel)
      for (let j = 0; j < 8; j++) {
        const dx = radius * Math.sin((j * Math.PI) / 4),
          dz = radius * Math.cos((j * Math.PI) / 4)
        k.rod(
          x + dx * Math.cos(a),
          y + h + 0.1 + cap * Math.sin(a),
          z + dz * Math.cos(a),
          x + dx * Math.cos(b),
          y + h + 0.1 + cap * Math.sin(b),
          z + dz * Math.cos(b),
          0.056,
          'metal:#636f77',
          6
        )
      }
  }
  const apex = y + h + cap
  k.cyl(x, apex + 0.42, z, 0.036, 0.067, 0.927, 'metal:#ae884a', 8)
  k.ball(x, apex + 0.325, z, 0.178, 0.23, 0.178, 'metal:#dfb057')
  if (!chapel) {
    k.box(x, apex + 1.051, z, 0.056, 1.416, 0.056, iron)
    k.box(x + 0.432, apex + 1.47, z, 0.82, 0.301, 0.046, 'metal:#dfbb71')
  }
}

// The Backs elevation has small-pane sashes between giant pilasters in
// place of the alternating stone mullions around the court itself.
// https://stories.clare.cam.ac.uk/the-campaign-for-old-court/index.html
export function sash(k: Kit, x: number, y: number, w: number, h: number, riverBay?: number) {
  const { trim, weathered } = riverBay === undefined ? courtStone : riverStone
  k.box(x, y, 0.045, w + 0.266, h + 0.194, 0.142, weathered)
  k.box(x, y, 0.104, w + 0.118, h + 0.096, 0.072, '#ddd4c3')
  if (riverBay === undefined) strip(k, x, y, 0.155, w, h, 'glass:#46505b')
  else {
    // The upper rooms look out over the open river. Use a warmer, lighter
    // reflection than on the shaded garden storey. Keep the odd blind.
    const seed = riverBay * 13 + Math.round(7 * y)
    if (y < 3 || seed % 5 === 0)
      collegeGlazing(k, x, y, 0.165, w, h, { style: 'sash', seed, curtain: y < 3 ? 'parted' : 'drawn' })
    else {
      const tint = ['glass:#bcb7a9', 'glass:#9ca5a7', 'glass:#a2a196', 'glass:#b6bdbf'][seed % 4]
      windowGlass(k, x, y + h / 4, 0.156, w, h / 2, seed, false, tint)
      windowGlass(k, x, y - h / 4, 0.156, w, h / 2, seed, true, tint)
    }
  }
  for (const s of sides) strip(k, x + (s * w) / 6, y, 0.176, 0.027, h, '#e0d7c2')
  const rows = h > 2.44 ? 8 : 6
  for (let j = 1; j < rows; j++)
    strip(k, x, y + (j / rows - 0.5) * h, 0.181, w, j === rows / 2 ? 0.056 : 0.024, '#e0d7c2')
  k.box(x, y - h / 2 - 0.084, 0.116, w + 0.344, 0.118, 0.253, trim)
}

export function riverfront(k: Kit, x: number, w: number, bays: number, ordinal: number) {
  const { ketton, trim, weathered } = riverStone
  // Darkened recesses below the cornice and the sash hoods remain
  // visible even in overcast light. Keep the exposed pilasters pale.
  // https://www.geograph.org.uk/photo/712555 and /photo/7790512
  const sheltered = limestone('#af9b7e', 0.38)
  rail(k, x, w, bays, riverStone)
  k.box(x, cornice - 0.154, 0.151, w, 0.086, 0.298, 'metal:#928a7e')
  k.box(x, 10.962, 0.035, w, 0.185, 0.13, sheltered)
  k.box(x, 1.382, 0.026, w, 4.417, 0.09, weathered)
  k.box(x, 7.37, -0.036, w, 7.468, 0.108, limestone('#cdbda1', 0.13))
  k.box(x, 3.473, 0.096, w, 0.195, 0.262, weathered)
  k.box(x, 3.648, 0.137, w, 0.161, 0.334, trim)
  k.box(x, 0.382, 0.061, w, 0.136, 0.197, trim)
  const step = w / bays
  for (let i = 0; i < bays; i++) {
    const u = x + (i + 0.5 - bays / 2) * step
    const bay = ordinal + i
    sash(k, u, 1.911, 1.169, 2.091, bay)
    sash(k, u, 5.322, 1.201, 2.781, bay)
    sash(k, u, 9.309, 1.173, 1.785, bay)
    arch(k, u, 7.09, 0.179, 0.932, 0.419, 0.142, sheltered, ketton, false, 0.216)
    k.box(u, 7.034, 0.138, 2.123, 0.135, 0.32, trim)
    k.box(u, 7.051, 0.229, 0.343, 0.657, 0.265, ketton)
    const pier = u - step / 2 + 0.032
    k.ball(pier + 0.085, cornice + 1.272, 0.021, 0.146, 0.157, 0.146, weathered)
    k.box(pier, 7.304, 0.045, 0.57, 7.204, 0.208, trim)
    k.box(pier, 3.931, 0.111, 0.753, 0.291, 0.307, ketton)
    k.box(pier, 10.643, 0.113, 0.774, 0.287, 0.352, ketton)
    if (bay !== 0) k.box(pier + 0.337, 5.451, 0.167, 0.064, 11.336, 0.076, iron)
    k.at(u, 0, -0.5, 0, () => dormer(k, 0, bay % 3 === 0, true))
  }
}
