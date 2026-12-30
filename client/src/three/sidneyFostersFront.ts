import type { Kit } from './kit'
import { panel, sheet, stroke, type Point } from './blocks/botolphMasonry'
import { windowGlass } from './wallPanel'
import { counter, lining } from './blocks/displayJoinery'

// Foster's Bank, w229676053, M&S to the turn at the pale annexe. Alan Hughes
// (Geograph 7209853) shows the closed doors. Verbcatcher's Sidney Street view
// shows the same arch open, the paired lights and the two projecting gables.
const stone = 'portland:#f4e4cb',
  shade = 'stone:#dbc7ac',
  carved = 'portland:#dac7a9',
  red = 'brick:#cfc6c2:#b69984:0.8',
  slate = 'slate:#645854',
  iron = 'metal:#272729',
  face = 0.19,
  sides = [-1, 1]

// Continue the alternating courses across piers of different widths. Cut
// the aperture out of each course so there is room for a real reveal.
function bands(k: Kit, left: number, right: number, base: number, top: number, z = face) {
  // Two brick courses alternating with the slightly deeper pale blocks.
  for (let i = Math.floor((base - 0.075) / 0.375); i * 0.375 + 0.075 < top; i++) {
    const start = i * 0.375 + 0.075
    for (const [a, b, tint] of [
      [0, 0.15, red],
      [0.15, 0.375, stone],
    ] as const) {
      const low = Math.max(base, start + a),
        high = Math.min(top, start + b)
      if (high > low) panel(k, (left + right) / 2, (low + high) / 2, z, right - left, high - low, tint)
    }
  }
}

function roundHead(k: Kit, x: number, spring: number, r: number, depth: number, fill: string, door = false) {
  const n = door ? 28 : 12,
    front = door ? 0.434 : 0.234,
    width = door ? 0.154 : 0.112
  const p = (i: number, radius: number, z: number): Point => [
    x + radius * Math.cos((i * Math.PI) / n),
    spring + radius * Math.sin((i * Math.PI) / n),
    z,
  ]
  for (let i = 0; i < n; i++) {
    const j = i + 1,
      a = p(i, r, front),
      b = p(j, r, front)
    k.tri([x, spring, depth], p(i, r, depth), p(j, r, depth), fill)
    sheet(k, a, b, p(j, r, depth), p(i, r, depth), shade, 0.83, 0.36)
    // Spandrels between the curved opening and the square-headed cut.
    const l = p(i, r, front - 0.012),
      m = p(j, r, front - 0.012)
    const h = spring + r + 0.024
    sheet(k, m, l, [l[0], h, l[2]], [m[0], h, m[2]], stone)
    sheet(k, a, p(i, r + width, front), p(j, r + width, front), b, stone)
    const rim = r + width
    sheet(
      k,
      p(i, rim, front),
      p(i, rim + 0.054, front + 0.038),
      p(j, rim + 0.054, front + 0.038),
      p(j, rim, front),
      shade
    )
    if (door) {
      const [u, v] = p(i, r + 0.036, front),
        [s, t] = p(i + 0.5, r + 0.117, front),
        [q, w] = p(j, r + 0.036, front)
      stroke(k, u, v, s, t, front + 0.008, 0.018, carved)
      stroke(k, q, w, s, t, front + 0.008, 0.018, carved)
    }
  }
}

function arcade(k: Kit, x: number, seed: number) {
  const r = 0.466,
    spring = 3.105,
    depth = 0.035
  const glass = 'plateGlass:#778c90'
  roundHead(k, x, spring, r, depth, glass)
  panel(k, x, 2.16, depth, 2 * r, 1.89, glass)
  k.box(x, 1.191, -0.083, 2 * r, 0.046, 0.413, stone)
  if (seed % 3 !== 1) {
    const drop = seed % 3 ? 0.543 : 0.361
    panel(k, x, 1.21 + drop / 2, depth + 0.012, 2 * r, drop, '#babdb4', 0.68, 0.91)
    panel(k, x, 1.21 + drop, depth + 0.016, 2 * r, 0.021, '#928c7e')
  }
  k.box(x, 2.29, 0.081, 0.946, 0.056, 0.079, '#e9dfcd')
  for (const s of sides) {
    k.box(x + s * (r + 0.047), 2.16, 0.129, 0.094, 1.895, 0.207, stone)
    k.box(x + s * (r + 0.061), spring, 0.153, 0.139, 0.094, 0.211, stone)
    panel(k, x + s * (r - 0.017), 2.16, 0.068, 0.035, 1.89, '#d9ccae')
  }
  for (const s of [-1, 0, 1])
    k.box(x + s * 0.114, 3.766 - Math.abs(s) * 0.017, 0.242, 0.081, 0.084, 0.107, shade, 0, 0, -s * 0.19)
}

// A stone cross-window with white inner sashes. The end bays have
// drawn curtains above the brackets, the centre ones show dark glass.
function lights(
  k: Kit,
  x: number,
  w: number,
  y: number,
  h: number,
  count: number,
  z: number,
  curtained = false
) {
  const span = w / count,
    transom = y + h * 0.155
  for (let j = 0; j < count; j++) {
    const u = x - w / 2 + span * (j + 0.5)
    windowGlass(k, u, y, z - 0.152, span, h, j + 2, false, 'glass:' + ['#606773', '#4f555a', '#64707b'][j])
    if (curtained) {
      const t = transom - 0.05,
        b = y - h / 2
      panel(k, u, (b + t) / 2, z - 0.141, span - 0.11, t - b, '#b0b5bc', 0.82, 0.56)
      for (let i = -2; i <= 2; i++)
        panel(k, u + i * 0.112, (b + t) / 2, z - 0.134, 0.025, t - b, '#898f9b', 0.84, 0.55)
    }
    for (const s of sides) {
      panel(k, u + s * (span / 2 - 0.076), y, z - 0.11, 0.046, h, '#eae5db')
      panel(k, u, y + s * (h / 2 - 0.087), z - 0.106, span - 0.105, 0.051, '#eae5db')
    }
  }
  for (let j = 0; j <= count; j++)
    k.box(x - w / 2 + j * span, y, z - 0.065, j === 0 || j === count ? 0.161 : 0.114, h, 0.211, stone)
  for (const v of [y - h / 2, transom, y + h / 2]) k.box(x, v, z - 0.062, w + 0.145, 0.138, 0.217, stone)
  k.box(x, y + h / 2 + 0.104, z - 0.014, w + 0.307, 0.087, 0.221, stone)
}

// Curled stone ends to the broken pediments on the gables and the door.
// A short fan of strips gives a curved lead cap and a shadow line below it.
function scrolls(k: Kit, x: number, y: number, z: number, span: number, rise: number) {
  for (const s of sides) {
    const edge = (i: number, offset: number): Point => {
      const t = i / 5
      return [x + s * (span - (span - 0.24) * t), y + rise * t * t + offset, z]
    }
    for (let i = 0; i < 5; i++) {
      const a = edge(i, 0),
        b = edge(i + 1, 0)
      sheet(k, [a[0], y - 0.032, z], [b[0], y - 0.032, z], b, a, slate)
      stroke(k, a[0], a[1], b[0], b[1], z + 0.021, 0.083, stone)
    }
    const u = x + s * 0.24
    k.cyl(u, y + rise - 0.071, z + 0.034, 0.129, 0.129, 0.093, stone, 10, Math.PI / 2)
    k.cyl(u, y + rise - 0.071, z + 0.1, 0.063, 0.063, 0.057, shade, 8, Math.PI / 2)
  }
}

function gable(k: Kit, x: number) {
  const spring = 12.83,
    half = 1.73,
    rise = 2.57
  // Retain the depth of the two slate cheeks into the roof and the
  // original gable pitch. Taper each course to meet the coping.
  const edge = (s: number, dy: number): Point => [x + s * half * (1 - dy / rise), spring + dy, 0.303]
  for (let i = 0; i < 13; i++) {
    const a = i * 0.19,
      b = a + 0.19
    sheet(k, edge(-1, a), edge(1, a), edge(1, b), edge(-1, b), i % 2 ? red : stone)
  }
  k.tri(edge(-1, 2.47), edge(1, 2.47), edge(1, rise), stone)
  for (const s of sides) {
    const u = x + (s * half) / 2,
      y = spring + rise / 2,
      tilt = -s * Math.atan2(rise, half)
    k.box(u, y, -0.806, Math.hypot(half, rise), 0.139, 2.33, slate, 0, 0, tilt)
    k.box(u, y, 0.362, Math.hypot(half, rise) + 0.16, 0.141, 0.216, stone, 0, 0, tilt)
    k.box(x + s * 1.613, 10.619, 0.145, 0.167, 4.85, 0.452, stone)
    k.cyl(x + s * 1.633, 13.187, 0.211, 0.014, 0.178, 0.605, shade, 8)
    k.box(x + s * 1.633, 12.998, 0.223, 0.329, 0.142, 0.315, stone)
    k.box(x + s * 1.447, 12.185, 0.166, 0.184, 1.288, 0.427, stone)
    k.box(x + s * 0.499, 12.185, 0.166, 0.175, 1.288, 0.427, stone)
    bands(k, x + s * 0.976 - 0.389, x + s * 0.976 + 0.389, 11.59, 12.808, 0.383)
    k.box(x + s * 0.34, 12.2, 0.341, 0.143, 1.224, 0.236, stone)
    k.box(x + s * 0.34, 12.732, 0.417, 0.228, 0.134, 0.206, stone)
    k.box(x + s * 2.024, 9.922, 0.171, 0.236, 3.431, 0.169, stone)
    k.box(x + s * 2.024, 8.246, 0.192, 0.332, 0.162, 0.269, carved)
    k.box(x + s * 2.024, 11.467, 0.191, 0.332, 0.138, 0.248, stone)
    k.cyl(x + s * 2.024, 11.933, 0.144, 0.023, 0.151, 0.584, shade, 8)
    k.box(x + s * 1.808, 11.878, 0.118, 1.022, 0.12, 0.421, stone, 0, 0, -s * 0.988)
  }
  k.box(x, 14.007, 0.341, 0.244, 2.36, 0.202, stone)
  k.cyl(x, 15.565, 0.251, 0.027, 0.165, 0.596, stone, 8)
  k.box(x, 15.196, 0.277, 0.414, 0.156, 0.357, stone)
  scrolls(k, x, 12.9, 0.505, 0.796, 0.576)
  for (const y of [8.25, 11.587, 12.841]) k.box(x, y, 0.284, 3.624, 0.131, 0.49, stone)
  windowGlass(k, x, 12.19, 0.218, 0.617, 1.24, 3, false, 'glass:#666770')
  panel(k, x, 12.19, 0.268, 0.052, 1.184, '#f0e3d3')
  for (const u of [-1.25, -0.416, 0.416, 1.25]) {
    k.box(x + u, 8.009, 0.26, 0.173, 0.362, 0.379, shade, -0.33)
    k.box(x + u, 8.115, 0.392, 0.207, 0.161, 0.183, stone)
  }
}

// A shallow view of the consultation desks behind the four pairs of
// arched windows. The tall banking hall farther back is out of sight.
function bankingRoom(k: Kit, bays: number[]) {
  const walnut = '#573c2d'
  const green = '#1c5946'
  const brass = 'metal:#c8a263'
  const centre = (bays[0] + bays[3]) / 2
  const span = bays[3] - bays[0] + 2.548
  k.at(centre, 0.237, 0.026, 0, () => lining(k, span, 3.424, 5.823, '#b9a688', '#605349'))
  k.box(centre, 0.59, -0.119, span, 1.194, 0.259, walnut)
  // Return the walnut panelling behind the end arches. The picture
  // rail lines up with the brass trim behind the consultation desks.
  for (const s of sides) {
    k.at(centre + s * (span / 2 - 0.057), 0, -2.793, (-s * Math.PI) / 2, () => {
      k.box(0, 1.381, 0, 5.363, 2.342, 0.049, walnut)
      k.box(0, 2.514, 0.043, 5.363, 0.116, 0.106, walnut)
      panel(k, 0, 2.447, 0.099, 5.363, 0.018, brass)
      for (let j = -2; j <= 2; j++) {
        const u = j * 1.056
        panel(k, u, 1.457, 0.03, 0.951, 1.891, '#795439', 0.54, 0.92)
        panel(k, u, 1.457, 0.035, 0.872, 1.8, walnut, 0.62, 0.95)
        if (j % 2) {
          k.box(u, 1.979, 0.053, 0.155, 0.336, 0.057, brass)
          k.box(u, 1.895, 0.138, 0.031, 0.032, 0.171, brass)
          k.cyl(u, 2.022, 0.196, 0.074, 0.102, 0.231, 'light:#ffe6b8', 8)
        }
      }
    })
  }
  for (const [i, x] of bays.entries()) {
    k.box(x, 1.381, -5.718, 3.024, 2.342, 0.069, walnut)
    for (const s of sides) k.box(x + s * 1.53, 1.926, -5.61, 0.173, 3.431, 0.229, walnut)
    k.box(x, 2.514, -5.602, 3.11, 0.116, 0.237, walnut)
    k.box(x, 2.448, -5.473, 3.091, 0.018, 0.019, brass)
    k.box(x, 3.178, -2.754, 0.024, 0.94, 0.024, brass)
    k.cyl(x, 2.727, -2.754, 0.036, 0.141, 0.106, brass, 12)
    k.ball(x, 2.586, -2.754, 0.147, 0.16, 0.147, 'light:#ffe6b8')
    k.at(x, 0.237, -3.51, 0, () => counter(k, 2.632, walnut, '#dac89f'))
    k.box(x - 0.57, 1.352, -3.427, 0.311, 0.398, 0.072, green, -0.169)
    k.box(x - 0.57, 1.416, -3.363, 0.242, 0.207, 0.016, '#e3d7bc', -0.169)
    for (const s of sides) {
      const u = x + s * 0.57
      k.box(u, 0.53, -1.697, 0.559, 0.586, 0.561, walnut)
      k.box(u, 0.824, -1.697, 0.601, 0.145, 0.631, green)
      k.box(u, 1.08, -1.404, 0.596, 0.635, 0.121, green, 0.067)
    }
    if (i === 1 || i === 2) k.sign(x, 1.992, -5.667, 2.167, 0.438, 'LLOYDS BANK', green, '#e9dfc6')
    else {
      k.box(x, 1.944, -5.663, 1.493, 0.853, 0.059, brass)
      k.box(x, 1.944, -5.631, 1.407, 0.786, 0.018, green)
      for (let j = 0; j < 4; j++)
        panel(k, x - 0.079, 2.12 - j * 0.107, -5.616, 0.934 - j * 0.069, 0.02, '#efe9d4')
    }
  }
}

function bankWindows(k: Kit, width: number, end: number) {
  sheet(k, [0, -0.031, 0], [0, -0.031, face], [0, 11.53, face], [0, 11.53, 0], shade)
  sheet(k, [width, -0.031, face], [width, -0.031, 0], [width, 11.49, 0], [width, 11.49, face], shade)
  const bays = [0.12, 0.321, 0.482, 0.679].map((u) => u * width)
  bankingRoom(k, bays)
  panel(k, end / 2, 0.588, face, end, 1.238, stone, 0.58, 0.95)
  for (const y of [0.48, 1.161]) k.box(end / 2, y, 0.134, end, 0.092, 0.239, stone)
  let left = 0
  for (const [i, x] of bays.entries()) {
    for (const s of sides) {
      const u = x + s * 0.637,
        right = u - 0.466
      panel(k, (right + left) / 2, 2.156, face, right - left, 1.898, stone)
      bands(k, left, right, 3.105, 3.595)
      arcade(k, u, 2 * i + (s + 1) / 2)
      left = u + 0.466
    }
  }
  panel(k, (end + left) / 2, 2.156, face, end - left, 1.898, stone)
  bands(k, left, end, 3.105, 3.595)
  bands(k, 0, end, 3.595, 3.861)
  panel(k, end / 2, 4.134, face, end, 0.546, stone)
  k.sign(bays[2], 4.083, 0.217, 1.86, 0.305, 'LLOYDS BANK', 'transparent', '#00513f', 0, {
    font: 'Georgia,serif',
    weight: 700,
    border: false,
    height: 0.9,
    raised: true,
  })
  const lower = 4.544,
    upper = 8.352
  for (const top of [false, true]) {
    const sill = top ? upper : lower,
      y = sill + 1.267,
      base = top ? 8.181 : 4.407,
      head = top ? 11.53 : 8.181
    left = 0
    for (const [i, x] of bays.entries()) {
      const outer = i === 0 || i === bays.length - 1,
        lightsWidth = outer ? 2.538 : top ? 2.273 : 1.627,
        extent = outer && top ? 1.536 : lightsWidth / 2
      bands(k, left, x - extent, base, head)
      left = x + extent
      lights(k, x, lightsWidth, y, 2.534, top || outer ? 3 : 2, top && outer ? 0.404 : face, top && outer)
      if (outer && top) {
        for (const s of sides) k.box(x + s * 1.446, 9.854, 0.204, 0.21, 3.268, 0.424, stone)
        k.box(x, 11.188, 0.179, 2.704, 0.623, 0.416, stone)
        gable(k, x)
      } else {
        bands(k, x - extent, x + extent, base, sill)
        bands(k, x - extent, x + extent, sill + 2.534, head)
        if (!outer && !top) {
          k.box(x, 7.618, 0.211, 0.752, 0.547, 0.181, stone)
          for (const s of sides)
            stroke(k, x - 0.172, 7.615 + s * 0.148, x + 0.172, 7.615 - s * 0.148, 0.315, 0.055, shade)
          scrolls(k, x, 7.326, 0.331, 0.967, 0.583)
        }
      }
    }
    bands(k, left, end, base, head)
  }
  for (const y of [4.391, 7.997, 11.45]) {
    k.box(end / 2, y, 0.173, end, 0.123, 0.269, stone)
    k.box(end / 2, y - 0.084, 0.153, end, 0.077, 0.202, shade)
  }
  const pipe = 0.401 * width
  k.cyl(pipe, 5.657, 0.291, 0.064, 0.064, 11.315, iron, 8)
  for (const y of [1.241, 3.697, 6.343, 8.533, 10.951]) k.box(pipe, y, 0.274, 0.326, 0.066, 0.175, iron)
  for (let i = 0; i < 24; i++) k.box(4.872 + i * 0.302, 11.25, 0.227, 0.16, 0.197, 0.152, stone)
  for (const x of [6.73, 12.378]) {
    k.box(x, 13.04, -2.155, 0.676, 2.557, 0.974, red)
    k.box(x, 14.349, -2.155, 0.784, 0.149, 1.028, stone)
  }
}

function door(k: Kit) {
  const doorWood = 'weatheredOak:#935c43',
    trim = '#704432',
    seam = '#381f16',
    radius = 0.982,
    spring = 2.939,
    back = 0.042
  roundHead(k, 0, spring, radius, back, doorWood, true)
  // Three worn treads with narrow yellow nosings. Their outer edge stays
  // inside the projection of the existing portal cornice.
  for (let i = 0; i < 3; i++) {
    const z = 0.684 - i * 0.177,
      y = i * 0.111
    k.box(0, y + 0.053, z / 2, 1.969, 0.121, z, carved)
    k.box(0, y + 0.109, z - 0.027, 1.942, 0.026, 0.062, '#efd24b')
  }
  panel(k, 0, (spring + 0.332) / 2, back, 2 * radius, spring - 0.332, doorWood, 0.69, 0.91)
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.165,
      h = Math.sqrt(radius * radius - x * x)
    panel(k, x, spring + h / 2, back + 0.006, 0.013, h, trim)
  }
  k.box(0, spring - 0.047, 0.069, radius * 2, 0.107, 0.044, trim)
  for (const s of sides) {
    const x = 0.489 * s
    k.box(x, 0.429, 0.068, 0.956, 0.149, 0.042, 'metal:#645c49')
    k.box(x, 1.305, 0.07, 0.957, 0.192, 0.066, trim)
    for (const [y, h] of [
      [0.871, 0.558],
      [1.989, 1.079],
      [2.685, 0.196],
    ]) {
      for (const a of sides) {
        const u = x + a * 0.197
        panel(k, u, y, 0.057, 0.333, h, 'weatheredOak:#8c5640', 0.98, 0.71)
        for (const b of sides) {
          k.box(u + b * 0.17, y, 0.072, 0.032, h + 0.026, 0.036, trim)
          k.box(u, y + b * h * 0.5, 0.069, 0.326, 0.034, 0.039, b > 0 ? trim : '#ac7956')
          if (h > 1)
            stroke(k, u + b * 0.149, y + h / 2 - 0.121, u + b * 0.05, y + h / 2 - 0.024, 0.074, 0.042, trim)
        }
      }
    }
    k.box(s * 0.15, 1.407, 0.124, 0.207, 0.401, 0.028, 'metal:#968d82')
    k.box(s * 0.15, 1.405, 0.16, 0.035, 0.264, 0.052, 'metal:#d5cabc')
    for (const y of [1.318, 2.558]) {
      panel(k, s * 0.739, y, 0.112, 0.456, 0.047, iron)
      k.box(s * 0.535, y, 0.12, 0.064, 0.064, 0.032, iron, 0, 0, Math.PI / 4)
    }
  }
  k.box(0, 1.628, 0.074, 0.029, 2.601, 0.075, seam)
}

// A low-relief figure, fluted recess and pointed canopy above the
// entrance. Only the silhouette is resolved in the street photographs.
function niche(k: Kit) {
  k.box(0, 6.351, 0.223, 0.858, 1.742, 0.104, shade)
  panel(k, 0, 6.37, 0.291, 0.653, 1.562, '#635b4d', 1, 0.44)
  k.cyl(0, 5.719, 0.441, 0.375, 0.256, 0.224, stone, 8)
  k.cyl(0, 6.135, 0.425, 0.129, 0.211, 0.666, stone, 7)
  k.cyl(0, 6.565, 0.43, 0.195, 0.109, 0.324, stone, 7)
  k.ball(-0.034, 6.843, 0.446, 0.109, 0.149, 0.11, stone)
  for (const s of sides) {
    k.rod(s * 0.13, 6.665, 0.481, s * 0.193, 6.434, 0.524, 0.068, stone, 6)
    k.rod(s * 0.193, 6.434, 0.524, s * 0.041, 6.455 + s * 0.086, 0.602, 0.059, stone, 6)
    k.box(s * 0.398, 6.32, 0.341, 0.11, 1.649, 0.202, stone)
    k.box(s * 0.264, 7.281, 0.413, 0.594, 0.13, 0.49, stone, 0, 0, -s * 0.411)
  }
}

function portal(k: Kit) {
  door(k)
  for (const s of sides) {
    // The return of the pier itself lines the doorway. A second sheet on
    // this plane would shimmer at the oblique view from Petty Cury.
    k.box(s * 1.337, 2.051, 0.209, 0.71, 4.131, 0.449, stone)
    k.box(s * 1.065, 1.469, 0.443, 0.145, 2.94, 0.024, stone)
    for (let i = 0; i < 12; i++) {
      const y = 2.939 - i * 0.118
      for (const j of [0, 1]) stroke(k, s * 1.018, y - j * 0.118, s * 1.099, y - 0.059, 0.464, 0.018, carved)
    }
    const axis = s * 1.424
    k.box(axis, 0.811, 0.292, 0.513, 1.654, 0.515, carved)
    for (const y of [0.533, 1.548, 1.701, 2.221, 2.344, 3.939, 4.076])
      k.box(axis, y, 0.441, 0.443, 0.08, 0.349, stone)
    for (const a of [-1, 0, 1]) {
      k.cyl(axis + a * 0.117, 3.151, 0.473, 0.082, 0.082, 1.541, stone, 8)
      k.box(axis + a * 0.133, 1.945, 0.538, 0.086, 0.383, 0.157, stone, -0.275)
    }
    k.cyl(axis, 3.954, 0.463, 0.267, 0.152, 0.229, carved, 8)
    k.box(axis, 4.369, 0.389, 0.38, 0.485, 0.46, stone)
  }
  panel(k, 0, 4.031, 0.396, 1.971, 0.188, stone)
  k.box(0, 4.048, 0.48, 0.254, 0.318, 0.221, shade)
  k.box(0, 4.06, 0.595, 0.155, 0.155, 0.067, stone, 0, 0, Math.PI / 4)
  k.box(0, 4.233, 0.339, 3.448, 0.139, 0.554, stone)
  k.box(0, 4.512, 0.368, 2.551, 0.429, 0.448, stone)
  k.sign(0, 4.505, 0.604, 2.424, 0.339, "FOSTER'S BANK", 'transparent', '#68513d', 0, {
    font: 'Georgia,serif',
    weight: 600,
    border: false,
    tracking: 0.02,
    height: 0.979,
    raised: true,
  })
  k.box(0, 4.723, 0.376, 3.418, 0.114, 0.508, shade)
  k.box(0, 4.818, 0.403, 3.564, 0.145, 0.591, stone)
  k.box(1.424, 1.293, 0.569, 0.374, 0.487, 0.027, 'enamel:#006346')
  k.box(0, 5.213, 0.314, 0.504, 0.659, 0.469, shade)
  scrolls(k, 0, 4.931, 0.601, 1.703, 0.682)
  niche(k)
}

// Pale numbered dials, dark Roman strokes and hands fixed at approximately
// 10:34 as in the front view. Share all three across the same Kit batches.
function dial(k: Kit, z: number) {
  const rim = '#665e50',
    black = '#343237',
    gilt = '#b5975a'
  const point = (i: number, r: number, d: number): Point => [
    Math.sin((i * Math.PI) / 18) * r,
    Math.cos((i * Math.PI) / 18) * r,
    z + d,
  ]
  for (let i = 0; i < 36; i++) {
    const j = i + 1
    k.tri([0, 0, z], point(j, 1.143, 0), point(i, 1.143, 0), '#f1ecdf')
    for (const [r, w, colour] of [
      [0.716, 0.029, rim],
      [1.084, 0.024, black],
      [1.139, 0.075, shade],
    ] as const)
      sheet(k, point(i, r, 0.009), point(j, r, 0.009), point(j, r + w, 0.012), point(i, r + w, 0.012), colour)
    if (i % 3 === 0)
      k.tri(point(i - 1.081, 0.231, 0.013), point(i + 1.081, 0.231, 0.013), point(i, 0.674, 0.013), gilt)
  }
  const hours = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  hours.forEach((label, i) => {
    const a = (i * Math.PI) / 6,
      s = Math.sin(a),
      c = Math.cos(a)
    const mark = (u: number, v: number) =>
      stroke(
        k,
        c * u + 0.763 * s,
        0.763 * c - s * u,
        c * v + 1.038 * s,
        1.038 * c - s * v,
        z + 0.023,
        0.033,
        black
      )
    const width = (l: string) => (l === 'I' ? 0.075 : 0.164)
    let u = -[...label].reduce((sum, l) => sum + width(l), 0) / 2
    for (const l of label) {
      const x = u + width(l) / 2
      if (l === 'I') mark(x, x)
      else for (const t of sides) mark(l === 'V' ? x : x - t * 0.057, x + t * 0.057)
      u += width(l)
    }
  })
  stroke(k, 0.088, 0.202, -0.437, -0.971, z + 0.044, 0.061, black)
  stroke(k, 0.108, -0.086, -0.506, 0.505, z + 0.05, 0.081, black)
  k.cyl(0, 0, z + 0.029, 0.232, 0.232, 0.015, gilt, 12, Math.PI / 2)
  k.cyl(0, 0, z + 0.061, 0.087, 0.087, 0.033, rim, 8, Math.PI / 2)
}

function clockStage(k: Kit, wide: boolean) {
  const half = wide ? 1.632 : 1.472
  panel(k, 0, 0.062, 0.023, half * 2, 3.922, stone)
  dial(k, 0.055)
  for (const s of sides) {
    k.box(s * (half - 0.063), 0.102, 0.028, 0.136, 4.026, 0.231, carved)
    for (const t of sides) {
      const x = s * 1.061,
        y = t * 1.014
      panel(k, x, y, 0.043, 0.173, 0.173, shade)
      stroke(k, x - 0.103, y, x + 0.103, y, 0.049, 0.041, stone)
      stroke(k, x, y - 0.103, x, y + 0.103, 0.052, 0.041, stone)
    }
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.363
    panel(k, x, 1.674, 0.053, 0.193, 0.427, '#3c3936')
  }
  // Small carved lozenges under the dials, with a raised centre on
  // each panel. The upper register is pierced with rectangular slots.
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.486
    sheet(
      k,
      [x, -1.824, 0.046],
      [x + 0.214, -1.636, 0.046],
      [x, -1.448, 0.046],
      [x - 0.214, -1.636, 0.046],
      shade
    )
    panel(k, x, -1.636, 0.059, 0.158, 0.158, stone)
  }
}

// Four paired lozenges in the taper between the square parapet and the
// octagonal lantern. Keep the existing lower and upper spring levels.
function gallery(k: Kit, tz: number) {
  for (let i = 0; i < 4; i++)
    k.at(0, 0, tz, (i * Math.PI) / 2, () => {
      const p = (x: number, h: number, depth = 0): Point => [
        x * (1.075 - h * 0.328),
        15.449 + h * 0.933,
        1.639 - h * 0.412 + depth,
      ]
      const corner = (h: number): Point => {
        const [x, y, z] = p(1, h)
        return [z, y, x]
      }
      sheet(k, p(-1, 0), p(1, 0), p(1, 1), p(-1, 1), stone)
      sheet(k, p(1, 0), corner(0), corner(1), p(1, 1), carved)
      for (const s of sides) {
        const x = s * 0.5
        sheet(
          k,
          p(x, 0.124, 0.015),
          p(x + 0.342, 0.5, 0.015),
          p(x, 0.876, 0.015),
          p(x - 0.342, 0.5, 0.015),
          shade
        )
        sheet(
          k,
          p(x, 0.226, 0.026),
          p(x + 0.248, 0.5, 0.026),
          p(x, 0.774, 0.026),
          p(x - 0.248, 0.5, 0.026),
          '#302c2a'
        )
      }
      for (const x of [-0.936, 0, 0.936])
        sheet(
          k,
          p(x - 0.059, 0, 0.047),
          p(x + 0.059, 0, 0.047),
          p(x + 0.059, 1, 0.047),
          p(x - 0.059, 1, 0.047),
          carved
        )
    })
}

function tower(k: Kit) {
  const tz = -1.38
  k.box(0, 12.846, tz, 3.265, 5.241, 2.945, red)
  for (const y of [11.374, 12.081, 14.638, 15.427]) k.box(0, y, tz, 3.872, 0.158, 3.337, stone)
  for (const s of sides) {
    k.cyl(s * 1.496, 15.738, -0.017, 0.019, 0.173, 0.706, shade, 8)
    k.at(s * 1.6325, 13.359, tz, (s * Math.PI) / 2, () => clockStage(k, false))
  }
  k.at(0, 13.359, tz + 1.4725, 0, () => clockStage(k, true))
  // Retain the original octagonal lantern, steep slate spire and finial.
  gallery(k, tz)
  k.cyl(0, 16.474, tz, 1.484, 1.535, 0.25, stone, 8)
  k.cyl(0, 16.89, tz, 1.089, 1.363, 0.726, red, 8)
  k.cyl(0, 18.167, tz, 0.501, 1.229, 1.93, slate, 8)
  k.cyl(0, 19.732, tz, 0.352, 0.541, 1.214, stone, 8)
  k.cyl(0, 20.986, tz, 0.011, 0.519, 1.338, slate, 8)
  k.cyl(0, 21.779, tz, 0.011, 0.036, 0.596, iron, 6)
  for (let j = 0; j < 8; j++)
    k.at(0, 0, tz, j * Math.PI * 0.25, () => {
      k.box(0, 16.864, 1.187, 0.283, 0.512, 0.072, 'leaded:#312d2c')
      k.box(0, 19.73, 0.441, 0.137, 0.678, 0.072, iron)
      if (j % 2 === 0) {
        k.box(0, 17.617, 1.122, 0.421, 0.948, 0.333, stone)
        panel(k, 0, 17.611, 1.306, 0.271, 0.761, '#353132')
        for (let i = -2; i <= 2; i++) panel(k, 0, 17.611 + i * 0.132, 1.315, 0.273, 0.024, '#8b8279')
        for (const s of sides) k.box(s * 0.142, 18.192, 1.014, 0.394, 0.082, 0.632, stone, 0, 0, -s * 0.639)
      }
    })
}

export function sidneyFostersFront(k: Kit, width: number) {
  const axis = width * 0.892,
    right = width - axis
  bankWindows(k, width, axis - 1.692)
  k.at(axis, 0, 0, 0, () => {
    panel(k, (right + 1.692) / 2, 0.581, face, right - 1.692, 1.221, stone, 0.58, 0.95)
    bands(k, 1.692, right, 1.1915, 11.49)
    bands(k, -1.692, 1.692, 4.714, 8.43)
    for (const s of sides) {
      const x = s * 1.04
      bands(k, x - 0.652, x + 0.652, 8.43, 10.35)
      k.box(s * 1.517, 7.991, 0.196, 0.238, 6.751, 0.196, stone)
      for (const y of [7.809, 8.188, 11.185]) k.box(s * 1.517, y, 0.208, 0.324, 0.135, 0.273, carved)
      k.box(s * 0.398, 9.39, 0.149, 0.129, 1.951, 0.204, stone)
      k.box(s * 0.293, 10.598, 0.251, 0.673, 0.098, 0.261, stone, 0, 0, -s * 0.389)
      k.box(s * 0.277, 8.347, 0.181, 0.109, 0.242, 0.194, carved)
    }
    bands(k, -1.692, 1.692, 10.35, 11.49)
    // A tall curtained single light, without the crossbar of the bays.
    windowGlass(k, 0, 9.39, 0.045, 0.772, 1.92, 3, false, 'glass:#717985')
    panel(k, 0, 9.341, 0.06, 0.661, 1.746, '#b2b5b9', 0.84, 0.62)
    for (let i = -2; i <= 2; i++) panel(k, i * 0.108, 9.341, 0.072, 0.018, 1.746, '#848997')
    k.box(0, 8.437, 0.164, 1.041, 0.107, 0.311, stone)
    k.box(0, 10.352, 0.167, 1.114, 0.153, 0.315, stone)
    k.box(0, 7.957, 0.201, 3.757, 0.15, 0.261, stone)
    k.cyl(1.935, 2.293, 0.264, 0.061, 0.061, 4.597, iron, 8)
    portal(k)
    tower(k)
  })
}
