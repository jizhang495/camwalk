import type { Kit } from './kit'
import { panel, sheet, stroke } from './blocks/botolphMasonry'
import { coat, face, panel as surface } from './regional/homeFinish'
import { block, column, curve, punched, ring, sweep } from './regional/judgeParts'
import { bevel, ellipse } from './regional/millPanels'

// West front of 6–11 Market Hill. The first edge is the full width of
// the seven metal lights. The white building with green awnings in Dixon's
// 2013 view is No. 12, repainted red by Smb1001's October 2022 photograph.
const cream = 'honedStone:#ede9d9',
  pale = 'honedStone:#f9f4e6',
  weathered = 'honedStone:#aca598',
  lead = 'metal:#68696b',
  ivory = '#f7f3e9',
  bronze = 'enamel:#61574e',
  sides = [-1, 1]

function steelLight(k: Kit, x: number, y: number, h: number, i: number, high: boolean) {
  const frame = high ? bronze : 'enamel:#4e4b4c',
    glass = high ? ['glass:#aca292', 'glass:#a0978c'] : ['glass:#747585', 'glass:#778192']
  const rows = high ? 6 : 9
  // Each metal frame has three strips of glass. The bars mask small
  // changes of angle so the reflection breaks up at the mullions.
  for (let j = -1; j <= 1; j++) {
    const l = x + (j < 0 ? -0.557 : (j - 0.5) * 0.332),
      r = x + (j > 0 ? 0.557 : (j + 0.5) * 0.332),
      z = 0.062 + 0.004 * (((i + j + 1) % 3) - 1)
    sheet(k, [l, y, z], [r, y, 0.062], [r, y + h, 0.062], [l, y + h, z], glass[i % 2], 1.12, 0.78)
  }
  // Short warm strips beyond the upper glazing (Geograph 5716519).
  if (high) {
    if (i === 0 || i === 2 || i === 5)
      stroke(k, x - 0.43, y + 0.217, x - 0.251, y + 0.694, 0.071, 0.043, '!#ead8a6')
    if (i !== 1 && i !== 6) panel(k, x + 0.092, y + 1.664, 0.07, 0.819, 0.051, '!#f1e3bc')
  }
  for (const s of sides) {
    k.box(x + s * 0.527, y + h / 2, 0.081, 0.055, h, 0.063, frame)
    panel(k, x, y + h / 2 + s * (h / 2 - 0.033), 0.098, 1.046, 0.066, frame)
    panel(k, x + s * 0.166, y + h / 2, 0.089, 0.03, h, frame)
  }
  for (let j = 1; j < rows; j++) panel(k, x, y + (j * h) / rows, 0.094, 1.028, j % 3 ? 0.028 : 0.046, frame)
  k.box(x, y - 0.038, 0.162, 1.147, 0.078, 0.251, cream)
}

function northRange(k: Kit, w: number) {
  const lights = [
    { y: 4.074, w: 1.114, h: 3.147 },
    { y: 8.945, w: 1.114, h: 2.141 },
  ]
  // N Chadwick, Geograph 5716519. One inset panel per group, with
  // two, three and two lights either side of the solid spandrels.
  const centres: number[] = []
  for (const [centre, n] of [
    [w * 0.202, 2],
    [w / 2, 3],
    [w * 0.798, 2],
  ]) {
    for (let i = 0; i < n; i++) centres.push(centre + (i - (n - 1) / 2) * 1.277)
    const span = n * 1.277 - 0.157
    bevel(k, centre, 8.093, 0.275, span, 1.083, 0.084, 0.049, pale)
    panel(k, centre, 8.093, 0.226, span - 0.168, 0.915, 'honedStone:#e1dbc9', 1.1, 0.83)
    bevel(k, centre, 8.093, 0.25, span - 0.304, 0.779, 0.032, 0.022, cream)
    panel(k, centre, 8.49, 0.252, span - 0.306, 0.021, weathered)
  }
  for (const [i, x] of centres.entries()) {
    const left = i ? (x + centres[i - 1]) / 2 : 0,
      right = i === centres.length - 1 ? w : (x + centres[i + 1]) / 2
    punched(k, [left, right], [3.79, 12.146], 0.206, x, lights, cream, 0.155, 'honedStone:#cec8b9')
    for (const [row, light] of lights.entries()) steelLight(k, x, light.y, light.h, i, row === 1)
  }
  block(k, [0, w], [3.79, 12.146], [0.001, 0.206], cream, 'lr')
  for (const x of [0.041, 0.202, 0.348, 0.456, 0.544, 0.652, 0.798, 0.959]) {
    const u = w * x
    const h = Math.abs(x - 0.5) < 0.1 || x === 0.202 || x === 0.798 ? 0.789 : 1.386
    k.box(u, 11.968 - h / 2, 0.274, 0.329, h, 0.127, cream)
    for (let j = -2; j <= 2; j++) panel(k, u + 0.054 * j, 11.932 - h / 2, 0.34, 0.021, h - 0.174, weathered)
    k.box(u, 11.913, 0.299, 0.396, 0.104, 0.184, pale)
    k.box(u, 12.022, 0.308, 0.449, 0.117, 0.24, cream)
  }
  // The four deep pilasters flank the three sets of windows.
  for (const t of [0.033, 0.348, 0.652, 0.967]) {
    const x = t * w
    block(k, [x - 0.189, x + 0.189], [3.785, 11.966], [0.197, 0.239], cream)
  }
  // Staining on the exposed parapet stops at the drip of the cornice.
  block(k, [0, w], [12.112, 13.207], [-0.06, 0.256], cream, 'lrt')
  surface(k, 0, w, 12.112, 13.207, 0.256, coat('portland:#dedcd1'), 0, 1.25, 0.76)
  sweep(
    k,
    0,
    w,
    [
      [0.198, 12.025],
      [0.471, 12.061],
      [0.482, 12.162],
      [0.512, 12.183],
      [0.512, 12.266],
      [0.245, 12.296],
    ],
    [weathered, pale, weathered, cream, lead]
  )
  const count = Math.round(w / 1.313)
  for (let i = 1; i < count; i++) panel(k, (w * i) / count, 12.754, 0.26, 0.013, 0.908, weathered)
  k.box(w / 2, 13.23, 0.132, w, 0.091, 0.419, weathered)
}

// A band of solid voussoirs. Use the same circular segment and number
// of steps as the cut into the wall, down to the sides of the reveal.
function arch(k: Kit, x: number, y: number, z: number, r: number, rise: number, band: number, stone: string) {
  const steps = r < 0.6 ? 8 : 16
  const inner = curve(x, y, r, rise, steps),
    outer = curve(x, y, r + band, rise + band, steps)
  for (let i = 0; i < steps; i++) {
    sheet(k, [...inner[i], z], [...inner[i + 1], z], [...outer[i + 1], z], [...outer[i], z], stone, 0.84, 1)
    if (i) stroke(k, ...inner[i], ...outer[i], z + 0.003, 0.011, r < 0.6 ? '#c79376' : '#a98d6c')
    if (r > 1) {
      stroke(k, ...inner[i], ...inner[i + 1], z + 0.011, 0.043, shadow)
      stroke(k, ...outer[i], ...outer[i + 1], z + 0.015, 0.038, moulding)
    }
  }
}

function redRange(k: Kit, w: number) {
  const brick = 'brick:#ffdec2:#cb8769:0.47'
  const lights = [
    { y: 4.105, w: 1.075, h: 2.167, rise: 0.081, steps: 8 },
    { y: 7.578, w: 1.075, h: 1.908, rise: 0.081, steps: 8 },
  ]
  const pitch = w * 0.219
  block(k, [0, w], [3.79, 10.948], [0.001, 0.242], brick, 'lr')
  for (let i = 0; i < 4; i++) {
    const x = w / 2 + (i - 1.5) * pitch
    const l = i ? x - pitch / 2 : 0,
      r = i === 3 ? w : x + pitch / 2
    punched(k, [l, r], [3.79, 10.948], 0.242, x, lights, brick, 0.178, 'brick:#c29180')
    for (const [row, { y, h, rise }] of lights.entries()) {
      const top = y + h - rise,
        half = (h - rise) / 2
      // The clear bottom sash is much darker on the first floor.
      const lower = row ? 'glass:#838ca3' : 'glass:#403c4a',
        upper = row ? 'glass:#74869a' : 'glass:#515060'
      panel(k, x, y + half / 2, 0.065, 1.075, half, lower, 0.95, 0.8)
      panel(k, x, y + 1.5 * half + rise / 2, 0.086, 1.075, half + rise, upper, 1.05, 0.84)
      for (const s of sides) k.box(x + s * 0.509, y + half, 0.103, 0.059, 2 * half, 0.09, ivory)
      // Eight small panes at the top storey and six below (53.jpg).
      const n = row ? 4 : 3
      for (let j = 1; j < n; j++)
        panel(k, x + (j / n - 0.5) * 0.968, top - half / 2 + 0.023, 0.11, 0.031, half + 0.074, ivory)
      panel(k, x, top - half / 2 + 0.027, 0.113, 1, 0.026, ivory)
      k.box(x, y + half, 0.126, 1.035, 0.062, 0.075, ivory)
      const head = curve(x, top, 0.538, rise, 8)
      for (let j = 1; j < head.length; j++) stroke(k, ...head[j - 1], ...head[j], 0.127, 0.072, ivory)
      k.box(x, y, 0.18, 1.161, 0.104, 0.342, cream)
      k.box(x, y - 0.085, 0.173, 1.074, 0.059, 0.237, '#924f3d')
      arch(k, x, top, 0.247, 0.538, rise, 0.238, '#b76449')
      k.box(x, top + 0.278, 0.263, 0.173, 0.257, 0.088, 'honedStone:#cbaf91')
      k.box(x, top + 0.409, 0.263, 0.243, 0.054, 0.111, weathered)
    }
  }
  k.cyl(0.334, 7.043, 0.317, 0.054, 0.054, 6.469, lead, 8)
  for (const y of [4.256, 6.994, 9.641]) k.box(0.334, y, 0.314, 0.163, 0.061, 0.149, lead)
  k.box(0.334, 10.162, 0.334, 0.249, 0.185, 0.193, lead)
  // The 13.2 m survey shell backs all three ranges. The visible front
  // slope is shortened to meet it without cutting into the mapped roof.
  k.box(w / 2, 10.472, 0.279, w, 0.128, 0.247, cream)
  k.box(w / 2, 10.59, 0.283, w, 0.109, 0.328, pale)
  k.box(w / 2, 10.913, 0.341, w, 0.106, 0.431, 'metal:#adadac')
  const slope = Math.hypot(2.283, 0.474)
  face(
    k,
    [
      [0, 10.955, 0.513],
      [w, 10.955, 0.513],
      [w, 13.238, 0.039],
      [0, 13.238, 0.039],
    ],
    coat('slate:#989896'),
    [
      [0, 0],
      [w, 0],
      [w, slope],
      [0, slope],
    ],
    [0.97, 1, 0.83, 0.91]
  )
  k.tri([0, 10.955, 0.513], [0, 13.238, 0.039], [0, 10.955, 0.039], brick, [
    [0, 0],
    [0.474, 2.283],
    [0.474, 0],
  ])
  k.tri([w, 10.955, 0.513], [w, 10.955, 0.039], [w, 13.238, 0.039], brick, [
    [0, 0],
    [0.474, 0],
    [0.474, 2.283],
  ])
  k.box(w / 2, 13.262, 0.031, w, 0.085, 0.116, 'metal:#a5a4a0')
  const stack = w * 0.887
  k.box(stack + 0.441, 12.087, 0.315, 0.126, slope, 0.047, 'metal:#b1b4b6', -Math.atan2(0.474, 2.283))
  k.box(stack, 12.575, 0.216, 0.841, 0.202, 0.076, lead)
  k.box(stack, 13.137, -0.269, 0.758, 1.281, 0.982, brick)
  k.box(stack, 13.762, -0.269, 0.828, 0.131, 1.027, '#a35f4a')
  for (const s of sides) k.cyl(stack + 0.185 * s, 13.938, -0.237, 0.106, 0.143, 0.264, '#98503e', 8)
}

// Mr Ignavy, 4 August 2022, looking towards No. 5. A single carved
// surround encloses two segmental fans and two pairs of upper lights.
const bath = 'honedStone:#e3c99e',
  moulding = 'honedStone:#f8e2c1',
  shadow = 'honedStone:#9c815f'

function flower(k: Kit, x: number, y: number, z: number) {
  ellipse(k, x, y, z, 0.127, 0.127, shadow)
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5
    ellipse(k, x + 0.065 * Math.sin(a), y + 0.065 * Math.cos(a), z + 0.003, 0.045, 0.045, moulding, 6)
  }
  k.ball(x, y, z + 0.011, 0.036, 0.036, 0.031, bath)
}

function fan(k: Kit, x: number, w: number) {
  const lower = { y: 4.031, w: 2.077, h: 2.411, rise: 0.589, steps: 16 },
    upper = { y: 7.525, w: 1.835, h: 1.815 }
  const wall = 'portland:#fff4d9'
  punched(k, [x - w / 4, x + w / 4], [3.785, 10.545], 0.268, x, [lower, upper], wall, 0.197, shadow)
  const spring = lower.y + lower.h - lower.rise,
    radius = lower.w / 2
  panel(k, x, spring + lower.rise / 2, 0.074, lower.w, lower.rise, 'glass:#777282', 0.97, 0.54)
  const pane = lower.w / 3
  for (let i = -1; i <= 1; i++)
    panel(k, x + i * pane, 4.942, 0.077, pane, 1.822, i ? 'glass:#8993a5' : 'glass:#9ca3b2', 1.06, 0.81)
  panel(k, x, 4.853, 0.132, 0.714, 0.043, ivory)
  arch(k, x, spring, 0.284, radius, lower.rise, 0.16, moulding)
  const frame = curve(x, spring, radius, lower.rise, 16)
  // A triangular pair of braces and small lead loops show above the transom.
  for (let i = 1; i < frame.length; i++) stroke(k, ...frame[i - 1], ...frame[i], 0.131, 0.069, ivory)
  for (const s of sides) {
    const u = x + s * 0.361
    k.box(u, 4.932, 0.126, 0.061, 1.831, 0.089, ivory)
    k.box(x + s * 1.003, 4.927, 0.123, 0.068, 1.826, 0.104, ivory)
    panel(k, u, spring + 0.263, 0.134, 0.043, 0.526, ivory)
    stroke(k, x, spring + 0.428, x + s * 0.481, spring, 0.131, 0.037, ivory)
    ring(k, x + s * 0.633, spring + 0.176, 0.119, 0.126, 0.143, '#c6bb9f', 10)
    stroke(k, u, spring + 0.394, x + s * 0.524, spring + 0.273, 0.119, 0.017, '#c6bb9f')
    k.box(x + s * 1.102, 4.931, 0.273, 0.138, 1.853, 0.141, moulding)
    k.box(x + s * 1.102, spring, 0.3, 0.191, 0.154, 0.196, bath)
  }
  k.box(x, spring, 0.133, lower.w, 0.058, 0.078, ivory)
  k.box(x, lower.y, 0.218, lower.w + 0.141, 0.122, 0.343, shadow)
  // White transoms behind a pair of narrow stone columns.
  for (const s of sides) {
    const u = x + 0.458 * s
    // A darker leaded upper light over the two larger blue-grey panes.
    panel(k, u, 8.039, 0.081, 0.918, 1.028, 'glass:#8c93a4', 0.87, 1.1)
    panel(k, u, 8.948, 0.075, 0.918, 0.791, 'glass:#656773', 1.06, 0.64)
    for (const v of sides) panel(k, u + v * 0.418, 8.435, 0.128, 0.077, 1.804, ivory)
    for (const y of [7.562, 7.971, 8.553, 9.254]) panel(k, u, y, 0.131, 0.861, 0.056, ivory)
    for (let j = -1; j <= 1; j++) {
      const v = u + j * 0.217
      ring(k, v, 8.941, 0.116, 0.089, 0.107, '#b9b4a2', 8)
      panel(k, v, 8.733, 0.114, 0.014, 0.224, '#aaa892')
    }
  }
  k.box(x, 7.469, 0.227, 2.276, 0.086, 0.363, moulding)
  for (const dx of [-0.939, 0, 0.939]) {
    const u = x + dx
    k.box(u, 7.611, 0.252, 0.227, 0.216, 0.25, moulding)
    column(k, u, 0.24, 7.663, 9.25, 0.086, moulding)
    k.box(u, 9.281, 0.254, 0.255, 0.09, 0.264, moulding)
    for (const s of sides) ring(k, u + s * 0.069, 9.211, 0.39, 0.024, 0.049, bath, 8)
  }
}

function crown(k: Kit, w: number) {
  const x = w / 2,
    r = x - 0.319,
    base = 10.52,
    rise = 1.517
  // Continue the slate courses behind the carved crest. A thin coping
  // separates this return from the sky above the surveyed roof.
  block(k, [0, w], [base, 13.211], [-0.034, 0.035], 'slate:#d2d4d6', 'lrt')
  surface(k, 0, w, base, 13.211, 0.035, coat('slate:#94999c'), 0.468, 0.96, 0.84)
  k.box(x, 13.217, 0.044, w, 0.069, 0.131, 'metal:#a7a6a2')
  for (let i = 1; i < 20; i++) k.box((w * i) / 20, 10.891, 0.111, 0.086, 0.802, 0.088, bath)
  k.box(x, 11.352, 0.127, w, 0.123, 0.24, shadow)
  k.box(x, 11.467, 0.148, w, 0.114, 0.277, moulding)
  const head = curve(x, base, r, rise, 16)
  for (let i = 1; i < head.length; i++) {
    const [l, a] = head[i - 1],
      [u, b] = head[i]
    k.tri([x, base, 0.273], [u, b, 0.273], [l, a, 0.273], 'portland:#fff7e4')
  }
  arch(k, x, base, 0.291, r, rise, 0.153, moulding)
  for (const s of sides) {
    const u = x + s * (x - 0.183)
    k.box(u, 10.989, 0.203, 0.305, 0.974, 0.248, bath)
    k.box(u, 11.473, 0.196, 0.367, 0.124, 0.311, moulding)
    k.box(u, 11.61, 0.212, 0.206, 0.18, 0.207, bath)
    for (const [offset, foot] of [
      [0.906, 11.817],
      [0.31, 10.571],
    ]) {
      const v = x + s * offset
      k.box(v, foot - 0.013, 0.344, 0.218, 0.147, 0.236, bath)
      column(k, v, 0.363, foot, 12.466, 0.078, moulding)
    }
    // Raised scrolls at the two shoulders, resting on the curved lip.
    const shoulder = x + s * 1.03
    k.box(shoulder, 11.906, 0.285, 0.262, 0.38, 0.254, bath)
    ellipse(k, shoulder, 12.087, 0.394, 0.16, 0.16, bath)
    ring(k, shoulder, 12.087, 0.419, 0.081, 0.127, moulding)
  }
  k.box(x, 12.442, 0.326, 2.273, 0.113, 0.301, moulding)
  k.box(x, 12.532, 0.371, 1.775, 0.068, 0.237, shadow)
  ellipse(k, x, 12.268, 0.308, 0.816, 0.816, bath, 20)
  ring(k, x, 12.268, 0.347, 0.744, 0.884, moulding, 16, Math.PI)
  k.box(x, 12.073, 0.377, 0.502, 0.693, 0.189, bath)
  bevel(k, x, 12.064, 0.493, 0.389, 0.549, 0.057, 0.021, moulding)
  flower(k, x, 12.088, 0.496)
  k.box(x, 13.145, 0.252, 0.352, 0.103, 0.358, moulding)
  k.ball(x, 13.314, 0.263, 0.109, 0.153, 0.106, bath)
}

function southRange(k: Kit, w: number) {
  for (const f of [0.25, 0.75]) fan(k, w * f, w)
  block(k, [0, w], [3.785, 10.545], [0.001, 0.268], bath, 'lr')
  for (const x of [0.147, w / 2, w - 0.147]) {
    k.box(x, 7.154, 0.256, 0.248, 6.649, 0.186, bath)
    k.box(x, 5.917, 0.291, 0.326, 0.144, 0.198, moulding)
    flower(k, x, 6.991, 0.357)
    ring(k, x, 6.991, 0.371, 0.139, 0.179, moulding)
    k.box(x, 7.235, 0.291, 0.321, 0.082, 0.198, moulding)
    k.box(x, 9.547, 0.297, 0.331, 0.158, 0.203, moulding)
  }
  for (const y of [6.711, 7.346, 9.509, 9.825, 10.434]) {
    k.box(w / 2, y, 0.251, w, 0.119, 0.236, moulding)
    k.box(w / 2, y - 0.095, 0.276, w, 0.071, 0.148, shadow)
  }
  for (const y of [7.394, 9.867, 10.497]) k.box(w / 2, y, 0.294, w, 0.054, 0.259, moulding)
  for (let i = 0; i < 31; i++) k.box(((i + 0.5) * w) / 31, 9.667, 0.296, 0.121, 0.142, 0.159, bath)
  crown(k, w)
}

export function marketHillStore(k: Kit, section: number, w: number) {
  // End the lower fascia at 3.70 m. These slight overlaps at the bends
  // close the cornice between the three differently oriented edges.
  k.box(w / 2, 3.762, 0.172, w + 0.046, 0.124, 0.373, section === 2 ? bath : cream)
  k.box(w / 2, 3.859, 0.233, w + 0.047, 0.074, 0.339, 'metal:#93928d')
  if (section === 0) northRange(k, w)
  else if (section === 1) redRange(k, w)
  else southRange(k, w)
}
