import type { Kit } from './kit'
import { masonry, opening, panel, sheet, type Opening, type Point } from './blocks/botolphMasonry'
import { windowGlass } from './wallPanel'

// 16–17 Sidney Street, w1047150808, from No. 18 towards Next. The higher
// of the two ball finials belongs here. Hugh Venables, 19 August 2015,
// https://www.geograph.org.uk/photo/4630971. SouthernSidney sets the
// gable cheeks and uses the same brick for the face above the spring.
export const sidney16Brick = 'brick:#c8b89e:#968574:0.86'
const stone = 'honedStone:#b8a682',
  darkStone = 'honedStone:#84745c',
  white = '#edefe9',
  iron = 'enamel:#28292b',
  lead = 'metal:#605d58',
  face = 0.142,
  spring = 10.235

// The front cross-ridge is quite distinct from the much lower shop roof
// behind it. EA 1 m returns reach 13.8–14 m at 5.3 m in, then fall to
// 10.3 m at 10 m. Stop short of the step in the party wall with No. 18.
function roof(k: Kit, w: number) {
  const mid = w * 0.584,
    half = w * 0.265
  const top: Point = [mid, 13.763, -5.3]
  const finish = 'plainClay:#84665a'
  const slope = Math.hypot(5.3, top[1] - 10.34)
  const ridge = (x: number): Point => [x, top[1], top[2]]
  const eave = (x: number): Point => [x, 10.34, 0]
  const tile = (a: Point, b: Point, c: Point) =>
    k.tri(
      a,
      b,
      c,
      finish,
      [a, b, c].map(([x, , z]): [number, number] => [x, (-z * slope) / 5.3])
    )
  // The existing gable cheeks reach 2.132 m back. Continue just the
  // triangular pieces between their ends and the two valleys.
  const t = 2.132 / 5.3
  for (const s of [-1, 1]) {
    const x = s < 0 ? 1.68 : w
    const end = ridge(s < 0 ? x : w - 0.065)
    const valley = eave(mid + s * half)
    tile(eave(x), end, top)
    tile(eave(x), top, valley)
    const inner: Point = [mid, top[1], -2.132]
    const outer: Point = [mid + s * half * (1 - t), 10.34 + t * (top[1] - 10.34), -2.132]
    k.tri(inner, outer, top, finish, [
      [-2.132, 0],
      [-2.132, -Math.hypot(half, 3.412) * (1 - t)],
      [-5.3, 0],
    ])
  }
  const wing: Point = [0.01, 10.34 + ((top[1] - 10.34) * 4.29) / 5.3, -4.29]
  const join: Point = [1.68, wing[1], wing[2]]
  tile(eave(0.01), eave(1.68), join)
  tile(eave(0.01), join, wing)
  const back: Point = [w - 0.12, 10.3, -9.95]
  const rear: Point = [1.68, 10.3, -9.95]
  const a = ridge(1.68),
    b = ridge(w - 0.065)
  const run = Math.hypot(4.65, top[1] - back[1])
  k.tri(a, b, back, finish, [
    [a[0], run],
    [b[0], run],
    [back[0], 0],
  ])
  k.tri(a, back, rear, finish, [
    [a[0], run],
    [back[0], 0],
    [rear[0], 0],
  ])
  k.tri(eave(w), b, back, sidney16Brick, [
    [0, 10.34],
    [5.3, top[1]],
    [9.95, 10.3],
  ])
  k.tri(join, a, rear, sidney16Brick, [
    [4.29, wing[1]],
    [5.3, top[1]],
    [9.95, 10.3],
  ])
  k.tri(join, [1.68, 10.25, -4.29], rear, sidney16Brick, [
    [4.29, wing[1]],
    [4.29, 10.25],
    [9.95, 10.3],
  ])
  k.box(w - 0.091, 10.288, -4.975, 0.063, 0.108, 9.95, lead, 0.012)
  k.box(w / 2, 10.292, -0.005, w, 0.104, 0.121, lead)
  k.box(w / 2 + 0.78, 10.264, -9.943, w - 1.8, 0.083, 0.055, lead)
  k.rod(a[0], a[1], a[2], b[0], b[1], b[2], 0.087, finish, 8)
  // Capped stack just inside the party line with Next. No visible pots.
  k.box(8.59, 14.054, -5.32, 0.624, 1.414, 0.742, sidney16Brick)
  for (const y of [14.38, 14.786]) k.box(8.59, y, -5.32, 0.705, 0.116, 0.824, sidney16Brick)
  k.box(8.59, 14.855, -5.32, 0.73, 0.04, 0.853, lead)
}

// White casements set back behind a stone transom, with finer lead lines
// in the individual lights. The top row is shorter under the gable.
function casement(k: Kit, x: number, w: number, o: Opening, i: number) {
  const upper = o.sill > 8
  const split = upper ? 9.124 : 5.651
  const z = -o.depth
  const inset = o.w > 1 ? 0.044 : 0
  const glass = ['#879591', '#77817d', '#91958e', '#787a77']
  for (const [low, high, rows] of [
    [o.sill, split, upper ? 4 : 5],
    [split, o.head, upper ? 3 : 4],
  ]) {
    const y = (low + high) / 2,
      h = high - low
    windowGlass(k, x, y, z, w, h, 0, !upper, 'glass:' + glass[(i + rows) % 4])
    for (const s of [-1, 1]) {
      panel(k, x + s * (w / 2 - inset - 0.059), y, z + 0.037, 0.041, h, white)
      panel(k, x, y + s * (h / 2 - 0.056), z + 0.037, w - 2 * inset - 0.157, 0.041, white)
      panel(k, x + (s * w) / 6, y, z + 0.016, 0.014, h - 0.13, '#9b998d')
    }
    for (let j = 1; j < rows; j++) panel(k, x, low + (j * h) / rows, z + 0.019, w - 0.13, 0.014, '#a29e90')
  }
  k.box(x, split, -0.038, w, 0.095, 0.143, stone)
}

function flatWindow(k: Kit, o: Opening, count: number) {
  const { x, w, sill, head } = o
  const step = w / count
  for (let i = 0; i < count; i++) {
    const a = x - w / 2 + i * step
    casement(k, a + step / 2, step, o, i)
    if (i) k.box(a, (head + sill) / 2, -0.036, 0.077, head - sill, 0.142, stone)
  }
  for (const s of [-1, 1])
    k.box(
      x + s * (w / 2 + 0.055),
      (head + sill) / 2,
      0.014,
      count === 1 ? 0.113 : 0.191,
      head - sill,
      0.082,
      stone
    )
  k.box(x, head + 0.123, 0.018, w + 0.287, 0.248, 0.105, stone)
  k.box(x, sill - 0.068, 0.027, w + 0.273, 0.137, 0.181, darkStone)
}

// A pair of lights in the middle and a narrower one on each return.
// Carry the hood moulding and dentils around both turns.
function oriel(k: Kit, o: Opening) {
  const { x, w, sill, head } = o
  const corners = [
    [-w / 2, 0],
    [-0.726, 0.387],
    [0.726, 0.387],
    [w / 2, 0],
  ]
  // Close the exposed soffit and the top of the canted projection.
  for (const [y, up] of [
    [sill - 0.14, -1],
    [7.764, 1],
  ]) {
    const a = (up * w) / 2,
      b = -up * 0.726
    k.tri([x + a, y, 0], [x - a, y, 0], [x + b, y, 0.387], darkStone)
    k.tri([x + a, y, 0], [x + b, y, 0.387], [x - b, y, 0.387], darkStone)
  }
  for (let i = 0; i < 3; i++) {
    const [a, z] = corners[i],
      [b, d] = corners[i + 1]
    const span = Math.hypot(b - a, d - z)
    k.at(x + (a + b) / 2, 0, (z + d) / 2, Math.atan2(z - d, b - a), () => {
      const n = i === 1 ? 2 : 1
      const step = span / n
      for (let j = 0; j < n; j++) casement(k, (j + 0.5) * step - span / 2, step, o, i + j)
      for (let j = 0; j <= n; j++) {
        if (j === 0 && i) continue
        k.box(j * step - span / 2, (sill + head) / 2, -0.011, 0.112, head - sill, 0.239, stone)
      }
      k.box(0, sill - 0.067, -0.026, span + 0.06, 0.144, 0.285, stone)
      k.box(0, head + 0.129, -0.042, span + 0.051, 0.262, 0.269, stone)
      k.box(0, 7.055, 0.019, span + 0.077, 0.069, 0.311, darkStone)
      for (let j = 0; j < n * 4; j++)
        k.box(((j + 0.5) / (n * 4) - 0.5) * span, 7.069, 0.156, 0.101, 0.104, 0.133, stone)
      k.box(0, 7.161, 0.021, span + 0.119, 0.095, 0.436, stone)
      k.box(0, 7.409, 0.012, span + 0.081, 0.407, 0.326, 'honedStone:#9c8c6f')
      k.box(0, 7.666, 0.038, span + 0.126, 0.111, 0.457, stone)
      k.box(0, 7.743, 0.029, span + 0.145, 0.05, 0.494, lead)
    })
  }
}

// The stone surround steps down around two scrolls and a plain shield.
// The photographs don't resolve a device on its face.
function crest(k: Kit, mid: number) {
  for (let i = 0; i < 5; i++) k.box(mid, 10.261 + 0.241 * i, 0.052, 2.526 - i * 0.496, 0.241, 0.132, stone)
  for (const s of [-1, 1]) {
    k.box(mid + s * 0.615, 10.618, 0.162, 0.125, 0.735, 0.133, darkStone, 0, 0, s * 0.258)
    for (const [dx, y] of [
      [0.78, 10.305],
      [0.539, 10.971],
    ]) {
      k.cyl(mid + s * dx, y, 0.171, 0.126, 0.126, 0.158, darkStone, 10, Math.PI / 2)
      k.cyl(mid + s * dx, y, 0.255, 0.071, 0.071, 0.046, stone, 8, Math.PI / 2)
    }
    k.box(mid + s * 0.188, 10.331, 0.196, 0.455, 0.067, 0.194, darkStone, 0, 0, s * 0.526)
    k.box(mid + s * 0.39, 10.765, 0.199, 0.061, 0.666, 0.197, darkStone)
  }
  k.tri([mid - 0.389, 10.458, 0.269], [mid, 10.227, 0.269], [mid + 0.389, 10.458, 0.269], stone)
  panel(k, mid, 10.758, 0.269, 0.778, 0.6, stone, 0.82, 1.05)
  k.box(mid, 11.083, 0.193, 0.826, 0.091, 0.237, stone)
  const peak = spring + 3.412
  k.tri([mid - 0.357, peak - 0.49, 0.017], [mid + 0.357, peak - 0.49, 0.017], [mid, peak, 0.017], stone)
  k.box(mid, peak + 0.024, -0.088, 0.493, 0.528, 0.432, stone)
  k.box(mid, peak + 0.322, -0.088, 0.626, 0.105, 0.539, darkStone)
  k.ball(mid, peak + 0.54, -0.088, 0.183, 0.185, 0.183, stone)
}

function upper(k: Kit, w: number) {
  const mid = w * 0.084
  const side = -w * 0.386
  const lower = opening(side, 0.732, 4.514, 6.789, 0.106)
  const single = opening(side, 0.732, 8.219, 9.901, 0.106)
  const bay = opening(mid, 2.732, 4.514, 6.789, 0.106)
  const wide = opening(mid, 2.582, 8.219, 9.901, 0.106)
  masonry(k, w, 4.37, spring, sidney16Brick, [lower, single, bay, wide], '#9d917b')
  flatWindow(k, lower, 1)
  flatWindow(k, single, 1)
  flatWindow(k, wide, 4)
  oriel(k, bay)
  crest(k, mid)
  for (const s of [-1, 1]) {
    const edge = mid + s * w * 0.265
    const wing = w / 2 - s * edge
    k.box(edge + (s * wing) / 2, spring - 0.014, 0.024, wing, 0.122, 0.218, darkStone)
    k.box(edge + (s * wing) / 2, spring + 0.053, 0.053, wing, 0.041, 0.245, lead)
    const corner = edge - s * 0.401
    k.tri([edge, spring, 0.021], [corner, spring, 0.021], [corner, spring + 0.523, 0.021], stone)
    for (let i = 0; i < 18; i++) {
      const width = i % 2 ? 0.208 : 0.317
      k.box(edge + s * (0.206 - width / 2), 4.535 + i * 0.323, 0.022, width, 0.318, 0.069, stone)
    }
    const x = edge + s * 0.529
    k.cyl(x, 6.889, 0.118, 0.063, 0.063, 5.093, white, 8)
    for (const y of [5.19, 6.885, 8.935]) {
      k.box(x, y, 0.058, 0.298, 0.066, 0.124, white)
      k.cyl(x, y, 0.118, 0.083, 0.083, 0.078, white, 8)
    }
    k.box(x, 9.521, 0.118, 0.239, 0.232, 0.219, white)
    k.box(x, 9.665, 0.118, 0.308, 0.061, 0.263, white)
    k.rod(x, 9.681, 0.118, x, 9.831, -0.009, 0.061, white)
  }
  k.box(0, 8.104, 0.017, w, 0.087, 0.129, lead)
}

// Narrow glazed shop at ground level. Mr Ignavy, Geograph 6702665,
// shows the timber screen, lamps and yellow blade from the other side.
// Omit the temporary lettering and the former tenant's name.
function shop(k: Kit, w: number) {
  const left = w * 0.069,
    right = w * 0.936
  const a = w * 0.368,
    b = w * 0.599
  const mid = (a + b) / 2
  const enamel = 'enamel:#dce5e7',
    yellow = 'enamel:#e9bd2a'
  k.box(w / 2, -0.033, 0.072, w, 0.256, 0.154, iron)
  k.box(left / 2, 1.649, 0.069, left, 3.134, 0.165, enamel)
  k.box((w + right) / 2, 1.649, 0.069, w - right, 3.134, 0.165, enamel)
  // Keep the white fascia unlettered. The lower sign track is black
  // in the opposite view, with separate recessed lamps behind.
  k.box(w / 2, 3.729, 0.051, w, 1.035, 0.128, 'enamel:#909a9d')
  for (let i = 0; i < 5; i++) {
    const step = (w - 0.927) / 5
    k.box(0.927 + (i + 0.5) * step, 3.732, 0.143, step - 0.009, 0.979, 0.056, enamel)
  }
  k.box(w / 2, 3.235, 0.135, w, 0.034, 0.093, 'metal:#a7a69b')
  k.box((left + right) / 2, 3.204, 0.079, right - left, 0.045, 0.146, iron)
  k.box(0.394, 3.731, 0.143, 0.788, 1.012, 0.056, yellow)
  k.box(0.823, 3.731, 0.143, 0.069, 1.012, 0.056, enamel)
  k.box(0.89, 3.731, 0.143, 0.056, 1.012, 0.056, yellow)
  k.box(0.091, 3.726, 0.571, 0.094, 1.011, 0.839, yellow)
  k.box(w / 2, 4.282, 0.112, w, 0.086, 0.263, darkStone)
  k.box(w / 2, 4.362, 0.119, w, 0.088, 0.322, stone)

  // Retain the pendant lights, screens and pale counter at the windows.
  for (const [lo, hi] of [
    [left, a],
    [b, right],
  ]) {
    const x = (lo + hi) / 2,
      width = hi - lo
    k.box(x, 1.092, 0.068, width, 0.078, 0.087, 'matte:#99704f')
    // Pale lattice partitions at the two outer jambs. Leave a dark
    // central space behind the lights, as seen from Market Street.
    const edge = lo === left ? lo + 0.424 : hi - 0.424
    panel(k, edge, 1.55, 0.024, 0.848, 2.905, '#938771', 0.55, 0.23)
    for (const s of [-1, 0, 1]) panel(k, edge + s * 0.409, 1.55, 0.033, 0.024, 2.905, iron)
    for (let j = 1; j < 6; j++) panel(k, edge, 0.104 + j * 0.481, 0.035, 0.848, 0.026, iron)
    for (const y of [1.59, 2.06]) panel(k, x, y, 0.019, width, 0.047, '#4d4030')
    const lamps = lo === left ? [-0.218, 0.218] : [-0.34, -0.087, 0.263]
    for (const s of lamps) {
      const u = x + s * width
      k.cyl(u, 2.503, 0.071, 0.008, 0.008, 1.423, iron, 6)
      k.cyl(u, 1.743, 0.071, 0.041, 0.034, 0.115, '#966851', 8)
      for (const side of [-1, 1])
        sheet(
          k,
          [u, 1.402, 0.118],
          [u + side * 0.102, 1.402, 0.05],
          [u + side * 0.056, 1.701, 0.05],
          [u, 1.701, 0.103],
          '#d6b383',
          0.8,
          0.39
        )
      panel(k, u, 1.526, 0.121, 0.165, 0.023, '#975e49')
      panel(k, u, 1.404, 0.123, 0.197, 0.025, '!#d5bd8c')
      for (const offset of [-0.06, 0.06]) panel(k, u + offset, 2.82, 0.043, 0.069, 0.024, '!#dfc699')
    }
    panel(k, x, 1.65, 0.131, width, 3.12, 'plateGlass:#a6b9c1')
    k.box(x, 1.649, 0.133, 0.022, 3.126, 0.03, lead)
  }
  k.box((left + right) / 2, 3.077, 0.108, right - left, 0.199, 0.024, 'enamel:#171716')
  // The pale green counter beside the entry appears in both views.
  const counter = a - 0.479
  k.box(counter, 0.591, 0.057, 0.889, 0.913, 0.09, 'enamel:#b2c8ba')
  k.box(counter, 1.083, 0.089, 0.933, 0.071, 0.061, lead)
  for (let i = 1; i < 6; i++) panel(k, counter, 0.146 + i * 0.147, 0.109, 0.871, 0.012, '#7e9d92')
  const screen = right - b
  for (let i = 0; i <= 3; i++) k.box(b + (i * screen) / 3, 0.583, 0.07, 0.059, 0.973, 0.08, 'matte:#c29d6e')
  for (let j = 0; j < 14; j++)
    panel(k, b + screen / 2, 0.156 + j * 0.066, 0.094, screen, 0.033, '#c8a97e', 0.71, 1.18)

  // Closed glass leaves under the original transom.
  for (const x of [left, a, b, right]) k.box(x, 1.651, 0.123, 0.064, 3.129, 0.057, iron)
  k.box(mid, 1.134, 0.123, 0.026, 2.109, 0.057, iron)
  k.box(mid, 2.246, 0.097, b - a, 0.124, 0.107, iron)
  panel(k, mid, 1.65, 0.105, b - a, 3.12, 'plateGlass:#b2bec1')
  for (const s of [-1, 1]) {
    const x = mid + (s * (b - a)) / 4
    panel(k, x, 2.861, 0.041, 0.226, 0.029, '!#efdfbf')
    panel(k, x, 1.287, 0.117, (b - a) / 2 - 0.062, 0.031, '#bbbcb6')
    k.box(mid + s * 0.121, 1.145, 0.137, 0.026, 0.592, 0.059, lead)
  }
}

// The branch closed in September 2026. Keep the fixed joinery as an
// estimate of the vacant unit. https://www.varsity.co.uk/news/32507
function formerRestaurant(k: Kit, w: number) {
  const timber = '#c69b6e',
    pale = '#ded1b7'
  const left = 1.96,
    right = w * 0.936
  // Notch back at the change of party wall on the No. 18 side.
  const c = (right + left) / 2
  for (const [lo, hi, depth] of [
    [w * 0.069, left, 4.073],
    [left, right, 8.34],
  ]) {
    const x = (hi + lo) / 2
    k.box(x, 0.078, -depth / 2, hi - lo, 0.054, depth, '#936f54')
    k.box(x, 3.216, -depth / 2, hi - lo, 0.042, depth, pale)
    k.box(x, 1.65, -depth, hi - lo, 3.1, 0.056, pale)
    const start = lo === left ? 4.073 : 0
    k.box(lo, 1.65, -(start + depth) / 2, 0.06, 3.1, depth - start, pale)
  }
  k.box(right, 1.65, -4.17, 0.06, 3.1, 8.34, pale)
  for (const x of [3.1, 5.49, 7.88]) k.box(x, 3.164, -4.174, 0.114, 0.064, 6.62, '#c2c0b6')
  // Empty service counter, unlit shelves and a separate staff door.
  const mid = c + 0.514
  k.box(mid, 0.183, -6.468, 4.26, 0.156, 0.55, iron)
  k.box(mid, 0.638, -6.468, 4.38, 0.755, 0.636, 'weatheredOak:#b89165')
  k.box(mid, 1.038, -6.468, 4.43, 0.052, 0.697, pale)
  for (let j = -3; j <= 3; j++) k.box(mid + j * 0.698, 0.638, -6.139, 0.034, 0.755, 0.028, timber)
  for (const x of [2.468, 4.4, 6.332]) k.box(x, 1.256, -7.818, 0.047, 2.302, 0.704, timber)
  for (let j = 0; j < 5; j++) k.box(4.4, 0.621 + j * 0.44, -7.801, 3.932, 0.047, 0.739, timber)
  k.box(7.388, 1.183, -8.292, 1.125, 2.156, 0.04, iron)
  k.box(7.388, 1.155, -8.265, 1.024, 2.1, 0.036, '#7f6b54')
  k.box(7.784, 1.113, -8.221, 0.042, 0.323, 0.052, lead)
  // Retained wall bench beneath the short return.
  k.box(1.194, 0.325, -2.089, 0.613, 0.44, 3.767, timber)
  k.box(1.194, 0.551, -2.089, 0.645, 0.041, 3.796, '#906f52')
}

export function sidney16(k: Kit, w: number) {
  roof(k, w)
  shop(k, w)
  formerRestaurant(k, w)
  k.at(w / 2, 0, face, 0, () => upper(k, w))
}
