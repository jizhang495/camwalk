import type { Vec2 } from '../geo'
import { arms, leaf, rose } from './cavendishCarving'
import { panel, sheet, type Point } from './blocks/botolphMasonry'
import { streetThreshold } from './coreFrontage'
import type { Kit } from './kit'
import { length, yawOf } from './roadPlan'

// The gate crosses the kink in the surveyed wall. Its two endpoints are
// 2.35 m along the adjoining wings from the shared entrance vertex.
export const gate: Vec2 = [83.42, 58.7]
export const north: Vec2 = [76.52, 44.42],
  south: Vec2 = [94.45, 77.95]
export function along(d: number): Vec2 {
  const end = d < 0 ? north : south
  const t = Math.abs(d) / length(gate, end)
  return [gate[0] + (end[0] - gate[0]) * t, gate[1] + (end[1] - gate[1]) * t]
}
export const portal: [Vec2, Vec2] = [along(-2.35), along(2.35)]
const [start, end] = portal
const yaw = yawOf(start, end)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
const centre: Vec2 = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2]

// Cut only the visible skins on Free School Lane, including both copies
// of the party wall behind the gate. Collision and route endpoints stay put.
export function cavendishWallSegments(
  id: string,
  a: Vec2,
  b: Vec2,
  visit: (a: Vec2, b: Vec2, base: number) => void
) {
  if (id !== 'w119569820' && id !== 'w131662305') return visit(a, b, 0)
  const local = ([x, z]: Vec2): Vec2 => [
    (x - centre[0]) * c - (z - centre[1]) * s,
    (x - centre[0]) * s + (z - centre[1]) * c,
  ]
  const [x, z] = local(a),
    [u, v] = local(b)
  // Clip each segment to the passage footprint in the frame of the arch.
  let lo = 0,
    hi = 1
  for (const [p, q, min, max] of [
    [x, u, -1.57, 1.57],
    [z, v, -8.9, 0.2],
  ]) {
    if (p === q) {
      if (p < min || p > max) return visit(a, b, 0)
      continue
    }
    const first = (min - p) / (q - p),
      last = (max - p) / (q - p)
    lo = Math.max(lo, Math.min(first, last))
    hi = Math.min(hi, Math.max(first, last))
    if (hi <= lo) return visit(a, b, 0)
  }
  const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  if (lo > 0) visit(a, at(lo), 0)
  visit(at(lo), at(hi), 4.25)
  if (hi < 1) visit(at(hi), b, 0)
}

const ashlar = 'portland:#fffdf7',
  pale = 'portland:#ffffff',
  honey = 'portland:#fff1d8'
const shade = 'portland:#d0bda7',
  lead = 'metal:#393639',
  timber = '#3d3128'
const spring = 2.965,
  radius = 1.393
const sides = [-1, 1]

// Half of the four-centred arch from crown to spring. The profile follows
// the inner arris in Jim Barton's 3 February 2017 view, Geograph 5275246.
function arch(t: number, offset: number, z: number): Point {
  const r = 1 - t
  return [
    (radius + offset) * t * (1.92 * r * r + 3 * t * r + t * t),
    spring + (1.075 + offset) * r * (r * r + 2.16 * t * r + 1.47 * t * t),
    z,
  ]
}

// Mirror the stones as well as their winding. The smooth bands have
// independent depths so the reveals cast real shadows along the arrises.
function pair(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  const mirror = ([x, y, z]: Point): Point => [-x, y, z]
  const gain = tint === pale ? 1.34 : tint === ashlar || tint === honey ? 1.15 : 1
  sheet(k, a, b, c, d, tint, gain)
  sheet(k, mirror(b), mirror(a), mirror(d), mirror(c), tint, gain)
}

// Rounded rolls set between two narrow shaded hollows. The portal straddles
// a kink in the wall, so the back of the outer moulding clears both shells.
const profile = [
  [0, -0.49, 'portland:#b9a688'],
  [0, 0.035, honey],
  [0.018, 0.085, honey],
  [0.038, 0.106, pale],
  [0.061, 0.113, pale],
  [0.082, 0.113, honey],
  [0.1, 0.105, honey],
  [0.118, 0.075, shade],
  [0.161, 0.098, honey],
  [0.212, 0.135, honey],
  [0.253, 0.174, pale],
  [0.277, 0.192, pale],
  [0.299, 0.195, pale],
  [0.318, 0.186, honey],
  [0.346, 0.162, honey],
  [0.356, 0.126, shade],
  [0.395, 0.12, honey],
  [0.46, 0.128, honey],
  [0.489, 0.2, honey],
  [0.511, 0.226, pale],
  [0.54, 0.238, pale],
  [0.572, 0.236, honey],
  [0.634, 0.155, ashlar],
] as const

function orders(k: Kit, width: number) {
  // The stops are cut from a single inclined plane on each jamb. Let the
  // rolls die into it at different heights, keeping the foot free of facets.
  const toe = (x: number): Point => [x, 0.321, 0.244]
  const heel = (x: number, z: number): Point => [x, 0.321 + (0.244 - Math.max(z, 0.035)) * 1.08, z]
  for (let j = 1; j < profile.length; j++) {
    const [from, z, tint] = profile[j - 1],
      [to, v] = profile[j]
    const a = radius + from,
      b = radius + to
    pair(k, [a, spring, z], heel(a, z), heel(b, v), [b, spring, v], tint)
    if (j > 1) pair(k, heel(a, z), toe(a), toe(b), heel(b, v), 'portland:#e6d7c2')
    for (let i = 0; i < 16; i++) {
      const t = i / 16,
        u = (i + 1) / 16
      pair(k, arch(t, from, z), arch(u, from, z), arch(u, to, v), arch(t, to, v), tint)
    }
  }
  const outer = profile.at(-1)![0],
    start = radius + outer
  pair(k, heel(radius, -0.49), [radius, 0.321, -0.49], toe(radius), heel(radius, 0.035), shade)
  for (let i = 0; i < 16; i++) {
    const p = arch(i / 16, outer, 0.155),
      q = arch((i + 1) / 16, outer, 0.155)
    pair(k, p, q, [q[0], 6.25, 0.155], [p[0], 6.25, 0.155], ashlar)
  }
  for (const s of sides) {
    k.box((s * (width / 2 + start)) / 2, 3.055, -0.024, width / 2 - start, 6.39, 0.358, ashlar)
    const x = s * start
    const corner: Point = [x, 0.321, 0.155]
    const cap = heel(x, 0.155)
    const ends: Point[] = s > 0 ? [toe(x), corner] : [corner, toe(x)]
    k.tri(
      cap,
      ends[0],
      ends[1],
      shade,
      [cap, ...ends].map(([, y, z]) => [z, y])
    )
    const mid = s * (radius + outer / 2)
    k.box(mid, 0.084, -0.126, outer, 0.474, 0.734, honey)
    panel(k, mid, 0.126, 0.244, outer, 0.39, honey, 0.49, 1.17)
  }
}

// Hood mould following the inflected curve above the pointed entrance.
// The running bevel folds towards the keystone rather than tracing an ellipse.
function hood(t: number, offset: number, z: number): Point {
  const r = 1 - t
  return [
    t * (0.84 * r * r + 5.99 * r * t + 2.161 * t * t) + offset * t,
    6.035 - t * (4.17 * r * r + 4.23 * r * t + 2.856 * t * t) + offset * (1 - t),
    z,
  ]
}
function mould(k: Kit) {
  const steps = [
    [-0.124, 0.159, honey],
    [-0.068, 0.25, pale],
    [-0.044, 0.285, honey],
    [-0.018, 0.288, shade],
    [-0.01, 0.329, honey],
    [0.006, 0.343, 'portland:#e9dfcf'],
    [0.058, 0.346, pale],
    [0.066, 0.322, ashlar],
    [0.106, 0.161, ashlar],
  ] as const
  for (let j = 1; j < steps.length; j++) {
    const [a, z, tint] = steps[j - 1],
      [b, u] = steps[j]
    for (let i = 0; i < 20; i++) {
      const t = i / 20,
        v = (i + 1) / 20
      pair(k, hood(t, a, z), hood(v, a, z), hood(v, b, u), hood(t, b, u), tint)
    }
  }
  // A shallow running leaf pattern is visible on the front arris in the
  // oblique view of the east wing. Each pair stays within one stone facet.
  for (let i = 1; i < 19; i++) {
    const t = i / 20
    for (const a of [t, t + 0.025])
      pair(
        k,
        hood(a, 0.008, 0.343),
        hood(a + 0.016, 0.015, 0.354),
        hood(a + 0.024, 0.055, 0.346),
        hood(a + 0.009, 0.049, 0.361),
        pale
      )
  }
  for (const s of sides) {
    // In both frontal photographs the second crocket sits clear of the
    // shield. The lowest one is still well above the arch spring.
    for (const t of [0.105, 0.308, 0.504, 0.712]) {
      const [x, y] = hood(t, 0.131, 0.238)
      leaf(k, s * x, y, 0.242, t < 0.3 ? 0.152 : 0.132, s)
    }
    k.cyl(s * 2.168, 3.06, 0.25, 0.174, 0.081, 0.235, honey, 10)
    leaf(k, s * 2.168, 3.16, 0.317, 0.187, s, 'foot')
  }
}

// The narrow tracks run into the arch. The inset central strip uses
// small setts rather than extending the much larger footway flags.
function paving(k: Kit, step: number) {
  const near = -0.408,
    far = -8.89
  const rise = Math.max(0.04, k.ground(0, far) - k.ground(0, 0) + 0.076)
  function strip(l: number, r: number, tint: string, repeat: number) {
    const a: Point = [l, step - 0.003, near],
      b: Point = [r, step - 0.003, near]
    const c: Point = [r, step + rise, far],
      d: Point = [l, step + rise, far]
    const uv = ([x, , z]: Point): [number, number] => [x * repeat, -z * repeat]
    // Ease the reflected daylight into the vault and out at the other end.
    const key = (p: Point, q: Point, t: number): Point => [
      p[0],
      p[1] + (q[1] - p[1]) * t,
      p[2] + (q[2] - p[2]) * t,
    ]
    const levels = [
      [0, 0.87],
      [0.25, 0.41],
      [0.64, 0.29],
      [1, 1.18],
    ]
    for (let i = 1; i < levels.length; i++) {
      const [t, nearLight] = levels[i - 1],
        [u, farLight] = levels[i]
      const left = key(a, d, t),
        right = key(b, c, t),
        end = key(b, c, u),
        start = key(a, d, u)
      k.tri(left, right, end, tint, [uv(left), uv(right), uv(end)], [nearLight, nearLight, farLight])
      k.tri(left, end, start, tint, [uv(left), uv(end), uv(start)], [nearLight, farLight, farLight])
    }
  }
  strip(-0.714, 0.714, 'setts:#b3aaa0', 1)
  for (const s of sides) {
    const x = s * 0.731
    strip(x - 0.017, x + 0.017, 'stone:#70675c', 1)
    strip(s * 1.074 - 0.326, s * 1.074 + 0.326, 'flags:#9b9084', 1.35)
  }
}

// The photograph looking east into the passage in September 2005 shows a
// second pointed opening with a wall across the court. The 2017 hoarding
// across that sightline was a temporary construction screen.
function passage(k: Kit) {
  const face = { x: centre[0], z: centre[1], yaw }
  const step =
    Math.max(...[-1.32, 0, 1.32].map((u) => streetThreshold(k, 'w119569820', face, u, 0.188))) + 0.018
  k.box(0, step - 0.106, -0.122, 2.79, 0.212, 0.63, 'flags:#938c82')
  paving(k, step)
  k.box(0, 4.215, -4.352, 3.14, 0.182, 8.49, '#342c28')
  for (let i = 0; i < 7; i++) k.box(0, 4.013, -0.65 - i * 1.119, 2.83, 0.234, 0.146, '#251e1b')
  for (const s of sides) {
    k.box(s * 1.517, 1.978, -4.447, 0.252, 4.42, 8.817, 'stone:#796553')
    k.box(s * 1.367, 0.214, -4.437, 0.074, 0.58, 8.834, 'stone:#5c5347')
    // Interior faces of the paired timber doors folded into their reveals.
    k.box(s * 1.316, 1.566, -0.763, 0.101, 2.993, 1.432, timber)
    for (const y of [0.372, 1.365, 2.811]) k.box(s * 1.251, y, -0.763, 0.067, 0.104, 1.403, '#524537')
    for (const z of [-0.147, -1.395]) k.box(s * 1.249, 1.555, z, 0.066, 2.985, 0.084, '#574a3b')
    // The north fittings recede further than the pair on the south wall.
    // Keep the first light clear of the edge of the folded door.
    for (const z of s < 0 ? [-2.79, -4.65] : [-2.076, -4.188]) {
      k.cyl(s * 1.364, 3.156, z, 0.166, 0.166, 0.066, lead, 14, 0, 0, Math.PI / 2)
      k.ball(s * 1.334, 3.156, z, 0.034, 0.132, 0.132, 'light:#fff2d4')
      k.box(s * 1.344, 1.727, z, 0.103, 1.21, 0.844, '#2c2825')
      // Narrow highlights on the sides of the passage, darker below the rail.
      const daylight = s < 0 ? '#969396' : '#84756e'
      k.at(s * 1.262, 1.727, z, (-s * Math.PI) / 2, () => {
        panel(k, 0, 0, 0, 0.712, 1.056, 'glass:' + daylight, 0.07, z < -3 ? 0.92 : 0.54)
        panel(k, s * 0.237, 0.174, 0.005, 0.096, 0.683, 'glass:#fde9cf', 0.16, 1.72)
        panel(k, s * 0.135, 0.111, 0.005, 0.036, 0.806, 'glass:#c7c1c2', 0.13, 1.3)
        panel(k, -s * 0.195, 0.372, 0.005, 0.287, 0.279, 'glass:#fff4db', 0.42, 1.78)
      })
      k.box(s * 1.257, 1.926, z, 0.036, 0.048, 0.713, timber)
      k.box(s * 1.285, 1.101, z, 0.173, 0.096, 0.921, '#594637')
    }
    // Carry the pier to the ceiling on both sides of the far opening.
    k.box(s * 1.301, 2.062, -6.863, 0.28, 4.17, 0.288, 'stone:#796653')
  }
  // The small return arch and its soffit frame the daylight at the far end.
  for (let i = 0; i < 12; i++) {
    const edge = (j: number, z: number): Point => {
      const [x, y] = arch(j / 12, -0.228, z)
      return [x, y - 0.457, z]
    }
    const a = edge(i, -6.711),
      b = edge(i + 1, -6.711)
    pair(k, a, b, [b[0], 4.147, b[2]], [a[0], 4.147, a[2]], 'stone:#796653')
    pair(k, a, edge(i, -7.03), edge(i + 1, -7.03), b, 'stone:#ad946e')
  }
  // In the 2005 view the right window sits above the low string course,
  // with the top of the opening just below the crown of the return arch.
  const back = 'portland:#fff9ed'
  panel(k, 0, 2.056, -8.556, 2.83, 4.168, back, 1.33, 2.56)
  for (const y of [0.317, 1.285, 2.928]) k.box(0, y, -8.45, 2.831, 0.116, 0.179, ashlar)
  panel(k, 0.973, 2.105, -8.529, 0.868, 1.54, 'glass:#5d6664', 0.42, 1.69)
  for (const x of [0.533, 1.395]) k.box(x, 2.105, -8.445, 0.062, 1.533, 0.206, ashlar)
  for (const x of [0.755, 0.967, 1.18]) panel(k, x, 2.105, -8.49, 0.027, 1.531, lead)
  panel(k, 0.968, 2.332, -8.48, 0.826, 0.041, lead)
  for (const s of sides) {
    k.cyl(s * 0.728, 0.566, -7.131, 0.039, 0.046, 1.091, lead, 8)
    k.box(s * 0.95, 1.087, -7.131, 0.545, 0.063, 0.068, lead)
  }
}

export function cavendishGate(k: Kit, w: number) {
  passage(k)
  orders(k, w)
  mould(k)
  for (const s of sides) arms(k, s)
  rose(k)
  // Continue the narrow carved stem into the blind arcade above the hood.
  k.cyl(0, 6.284, 0.252, 0.042, 0.083, 0.52, pale, 8)
  for (const side of sides) {
    leaf(k, 0.029 * side, 6.122, 0.29, 0.11, side, 'stem')
    leaf(k, 0.033 * side, 6.35, 0.274, 0.115, side, 'stem')
  }
}

// The wall box sits just above the lower string, within a raised cast rim.
export function wallBox(k: Kit, x: number) {
  const red = '#ea241c'
  k.box(x, 1.385, 0.18, 0.339, 0.901, 0.111, red)
  k.box(x, 1.739, 0.237, 0.305, 0.125, 0.039, '#c02118')
  k.box(x, 1.752, 0.259, 0.268, 0.106, 0.012, red)
  for (const y of [1.843, 1.662, 0.949]) k.box(x, y, 0.246, 0.337, 0.031, 0.061, '#c91c14')
  for (const s of sides) k.box(x + s * 0.143, 1.298, 0.241, 0.022, 0.671, 0.03, red)
  k.box(x, 1.608, 0.245, 0.235, 0.052, 0.029, '#341d18')
  k.box(x, 1.399, 0.244, 0.12, 0.204, 0.023, '#f6eddf')
  for (let i = 0; i < 4; i++) panel(k, x, 1.459 - i * 0.032, 0.257, 0.08, 0.007, '#685957')
  k.cyl(x, 1.206, 0.246, 0.019, 0.019, 0.031, lead, 7, Math.PI / 2)
}

// Alternate block lengths on the two courses below the oriel. Rain collects
// at the re-entrant corner on the first facet and below the adjacent sill.
export function plinth(k: Kit, left: number, right: number, z: number, damp: 'left' | 'right' | false) {
  // The wet corner darkens the same stone across its bed joints. Fade
  // through the block itself so there is no separate hard-edged patch.
  for (let row = 0; row < 2; row++) {
    const low = -0.047 + 0.412 * row
    let start = left
    for (let i = 0; start < right; i++) {
      const end = Math.min(right, start + (i === 0 && !row ? 0.466 : i % 2 ? 0.784 : 0.92))
      const finish = (row + i) % 3 === 1 ? 'portland:#f6f3eb' : pale
      if (damp && (damp === 'left' ? !i : end === right)) {
        const a: Point = [start, low, z],
          b: Point = [end, low, z]
        const c: Point = [end, low + 0.412, z],
          d: Point = [start, low + 0.412, z]
        const wet = [0.18, 0.51, 1.19],
          dry = [0.96, 1.37, 1.55]
        const [l, r] = damp === 'left' ? [wet, dry] : [dry, wet]
        const stone = row ? 'portland:#eeeee3' : 'portland:#d4d9be'
        k.tri(a, b, c, stone, undefined, [l[row], r[row], r[row + 1]])
        k.tri(a, c, d, stone, undefined, [l[row], r[row + 1], l[row + 1]])
      } else {
        panel(
          k,
          (start + end) / 2,
          low + 0.206,
          z,
          end - start,
          0.412,
          finish,
          row ? 1.13 : 0.83,
          row ? 1.38 : 1.15
        )
      }
      if (i) panel(k, start, low + 0.206, z + 0.004, 0.009, 0.412, shade, 0.75)
      start = end
    }
  }
  panel(k, (left + right) / 2, 0.365, z + 0.003, right - left, 0.01, shade, 0.76)
}

// Deep, splayed limestone reveals with the painted timber set back into
// the bay. Set the shared dark glass behind the bar and meeting rail.
export function orielLights(k: Kit, w: number, facet: number) {
  const front = facet === 1
  const cells = front ? 2 : 1,
    width = w / cells,
    opening = front ? 0.405 : 0.367,
    jamb = (width - opening) / 2,
    trim = '#fffaf2'
  k.box(0, 4.664, -0.136, w, 9.48, 0.043, ashlar)
  k.box(0, 0.43, -0.021, w, 1.136, 0.083, 'portland:#dcd0bd')
  plinth(k, -w / 2, w / 2, 0.041, facet === 0 && 'left')
  k.box(0, 0.82, 0.041, w, 0.099, 0.147, pale)
  for (const [bottom, head] of [
    [1.247, 3.393],
    [5.284, 8.765],
  ]) {
    const y = (head + bottom) / 2
    for (let j = 0; j < cells; j++) {
      const x = width * (j + 0.5) - w / 2
      const mid = bottom + 0.51 * (head - bottom)
      const glass = facet === 0 ? 'glass:#514e51' : j ? 'glass:#615e62' : 'glass:#77797e'
      panel(k, x, y, -0.106, opening, head - bottom, glass, 0.75, 1.55)
      for (const s of sides) {
        const mouth = x + (s * opening) / 2
        const back = mouth - s * 0.045
        k.box(mouth + (s * jamb) / 2, y, -0.04, jamb, head - bottom, 0.168, ashlar)
        const edge = (at: number, z: number, h: number): Point => [at, h, z]
        const a = edge(back, -0.102, bottom),
          b = edge(mouth, 0.044, bottom)
        const u = edge(mouth, 0.044, head),
          v = edge(back, -0.102, head)
        if (s > 0) sheet(k, a, b, u, v, ashlar, 0.85, 0.69)
        else sheet(k, b, a, v, u, ashlar, 1.1, 0.82)
        k.box(back - s * 0.017, y, -0.088, 0.038, head - bottom, 0.042, trim)
      }
      k.box(x, bottom + 0.089, -0.078, opening - 0.09, 0.173, 0.051, trim)
      for (const h of [mid, head - 0.043]) k.box(x, h, -0.078, opening - 0.09, 0.057, 0.051, trim)
      k.box(x, mid - 0.041, -0.086, opening - 0.151, 0.024, 0.016, lead)
      k.box(x, head - 0.026, -0.017, opening, 0.052, 0.13, 'portland:#a39887')
    }
    k.box(0, bottom - 0.063, -0.029, w, 0.126, 0.184, pale, 0.051)
    k.box(0, head + 0.076, -0.014, w, 0.152, 0.193, ashlar)
  }
  k.box(0, 1.049, -0.045, w, 0.149, 0.176, ashlar)
  // Follow the masonry joints around the angled corner.
  for (let i = 0; i < 5; i++) {
    const y = 3.716 + i * 0.305
    const a = front && i % 2 === 0 ? 0.19 * w : 0
    for (const side of front ? [-1, 1] : [1]) {
      const left = side < 0 ? -w / 2 : front ? a : -w / 2
      const right = side < 0 ? a : w / 2
      panel(
        k,
        (left + right) / 2,
        y,
        0.026,
        right - left - 0.006,
        0.299,
        (facet + i + side) % 3 === 1 ? 'portland:#e6e0db' : pale,
        1.08,
        1.16
      )
    }
  }
}
