import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import { arch } from './GreenNorth'
import { wilfredsDoorDisplay } from './WilfredsDisplay'
import { panel, windowGlass } from './wallPanel'
import { coat, face, flat, panel as masonry, soldiers } from './regional/homeFinish'
import { bar, paintWall, type Hole } from './regional/homeFronts'
import { bevel, ellipse, strip } from './regional/millPanels'

// Whn64, 30 September 2023, parade-photo/9.jpg. The map dates this
// frontage. Wilfreds closed in September 2024, before the Kiltane refit.
export const wilfredsFront = {
  site: 'w134519860',
  wall: [
    [16.61, -41.32],
    [16, -34.93],
  ] as [Vec2, Vec2],
}
export const wilfredsGreen = '#4c605b'
const iron = 'metal:#242627'
const cream = '#f0ede5'
const gilt = '#f4d19a'

// The nine panes reflect different parts of the sky and the opposite
// buildings. Vary the bedding by a few millimetres within the glazing
// bars so each pane still responds to the shared probe as the player moves.
function sashGlass(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  upper: boolean,
  left: boolean
) {
  const shades = ['glass:#674730', 'glass:#806044', 'glass:#564535', 'glass:#976c46']
  panel(k, x, y, z - 0.009, w + 0.086, h, '#241f1c')
  for (let row = 0; row < 3; row++) {
    const lo = y - h / 2 + (row * h) / 3
    const hi = lo + h / 3
    for (let i = 0; i < 3; i++) {
      const a = x - w / 2 + (i * w) / 3
      const b = a + w / 3
      const n = row * 3 + i + (left ? 5 : 2) + (upper ? 0 : 3)
      const dx = ((n % 3) - 1) * 0.0015
      const dy = (((n * 7) % 5) - 2) * 0.0014
      const sky = upper && row === 2 && (left || i !== 0)
      const glass = sky ? 'glass:#a1afbf' : shades[n % shades.length]
      face(
        k,
        [
          [a, lo, z - dx - dy],
          [b, lo, z + dx - dy],
          [b, hi, z + dx + dy],
          [a, hi, z - dx + dy],
        ],
        flat(glass),
        [
          [a, lo],
          [b, lo],
          [b, hi],
          [a, hi],
        ],
        [0.56, 0.72, 1.22, 0.93]
      )
    }
  }
}

function sash(k: Kit, opening: Hole, high: boolean, left: boolean) {
  const { x, low, top, w } = opening
  const half = (top - low) / 2
  const centre = low + half
  const z = 0.14 - opening.deep
  const span = w - 0.086
  // The tall first-floor windows have nine lights per sash, the upper
  // pair only six. Keep the outer sash proud of the lower one.
  for (const s of [-1, 1]) {
    const face = z + (s > 0 ? 0.024 : 0)
    const y = centre + (s * half) / 2
    if (high) {
      windowGlass(k, x, y, face, w, half, 0, s < 0, left ? 'glass:#c1cede' : 'glass:#dfebf4')
      panel(k, x + (left ? 0.416 : -0.409), y, face + 0.004, 0.155, half, 'glass:#f0f1ef')
    } else sashGlass(k, x, y, face, span, half, s > 0, left)
    for (const side of [-1, 1]) {
      bar(k, x + (side * span) / 6, y, face + 0.016, 0.021, half, 0.021, cream)
      if (!high) bar(k, x, y + (side * half) / 6, face + 0.018, span, 0.022, 0.024, cream)
    }
    if (high) bar(k, x, y, face + 0.018, span, 0.022, 0.024, cream)
    bar(k, x + (s * (w - 0.043)) / 2, centre, z + 0.031, 0.044, half * 2, 0.069, cream)
    bar(k, x, centre + s * (half - 0.029), z + 0.031, span, 0.058, 0.067, cream)
  }
  k.box(x, centre, z + 0.032, span, 0.051, 0.082, cream)
  const a = x - w / 2,
    b = x + w / 2,
    h = high ? 0.17 : 0.225
  soldiers(
    k,
    [
      [a, top, 0.148],
      [b, top, 0.148],
      [b + 0.145, top + h, 0.148],
      [a - 0.145, top + h, 0.148],
    ],
    coat(high ? 'gault:#c7ad8f:#978771:0.79' : 'gault:#95806a:#c0a889:0.94'),
    h,
    a,
    b
  )
}

function guard(k: Kit, x: number, y: number, high: boolean, left: boolean) {
  const w = high ? 1.087 : 1.215
  const z = high ? 0.242 : 0.452
  const h = high ? 0.312 : 0.682
  k.box(x, y - 0.044, z / 2, w + 0.095, 0.092, z + 0.055, high ? cream : '#5b554b')
  for (const dy of [0.042, h - 0.123, h]) k.box(x, y + dy, z, w, 0.017, 0.023, iron)
  for (const s of [-1, 1]) k.box(x + (s * w) / 2, y + h, z / 2, 0.021, 0.023, z, iron)
  const pitch = w / 12
  for (let i = 0; i <= 12; i++) {
    const u = x + (i - 6) * pitch
    const t = high ? h + 0.047 : h
    k.box(u, y + t / 2, z, 0.013, t, 0.018, iron)
    if (high || i === 12) continue
    // Intersecting pointed arches over the lower diamond band.
    for (const s of [-1, 1]) {
      const edge = u + (s > 0 ? pitch : 0)
      const mid = u + pitch / 2 + s * 0.036
      strip(k, u + pitch / 2, y + h - 0.005, mid, y + h - 0.041, z + 0.004, 0.014, iron)
      strip(k, mid, y + h - 0.041, edge, y + h - 0.136, z + 0.004, 0.014, iron)
      strip(k, u + pitch / 2, y + 0.05, edge, y + 0.137, z + 0.004, 0.014, iron)
    }
    ellipse(k, u, y + h - 0.15, z + 0.011, 0.021, 0.029, iron, 6)
  }
  if (high) return
  for (let i = 0; i < 4; i++) {
    const u = x + (i - 1.5) * 0.239
    k.cyl(u, y + 0.085, 0.303, 0.096, 0.071, 0.17, left ? '#53736f' : '#a05a43', 7)
    k.ball(u, y + 0.184, 0.302, 0.103, i % 2 ? 0.146 : 0.078, 0.103, i % 2 ? '#4e603c' : '#7b8152')
    if (i % 2) k.ball(u + 0.073, y + 0.249, 0.372, 0.064, 0.089, 0.063, '#768957')
  }
}

// The pale repairs and darker patches break across individual courses
// below the coping. Split the wall at stock bed joints to keep one UV
// origin, with six header/stretcher pairs per two metres.
const parapetBase = 107 / 13
function parapet(k: Kit, w: number, top: number) {
  const aged = flat('mixedStock:#bdc1c8:#b9ac99:0.92', 1.06)
  const pale = flat('mixedStock:#ebf6fc:#b8a68e:0.72', 1.94)
  const warm = flat('mixedStock:#e1d7d0:#b3a18e:0.86', 1.43)
  const patches = [
    [2, 4, 11, 13],
    [1, 6, 10, 11, 14, 18],
    [4, 8, 12, 16],
    [2, 4, 7, 11, 15, 18],
    [1, 5, 9, 14],
    [3, 6, 8, 15, 16, 18],
  ]
  masonry(k, 0, w, parapetBase, 109 / 13, 0.14, aged)
  for (const [i, breaks] of patches.entries()) {
    const low = (109 + i) / 13
    if (low >= top) break
    const ends = breaks.map((n) => (n + (i % 2) * 0.5) / 3)
    let x = 0
    for (const [j, end] of [...ends, w].entries()) {
      const finish = j % 2 ? pale : i >= 4 ? warm : aged
      masonry(k, x, end, low, Math.min(low + 1 / 13, top), 0.14, finish)
      x = end
    }
  }
  if (top > 115 / 13) masonry(k, 0, w, 115 / 13, top, 0.14, warm)
}

export function wilfredsUpper(k: Kit, w: number, base: number, top: number) {
  const holes: Hole[] = []
  const buff = coat('gault:#94816e:#c2ab91:0.95')
  const pale = coat('gault:#b5a18b:#d7c2a4:0.76')
  parapet(k, w, top)
  for (const high of [false, true]) {
    for (const left of [true, false]) {
      const opening: Hole = {
        kind: 'window',
        x: (left ? 0.314 : 0.704) * w,
        low: high ? 6.48 : 3.53,
        top: high ? 7.93 : 5.43,
        w: 1.068,
        deep: 0.105,
        lights: 3,
      }
      holes.push(opening)
      sash(k, opening, high, left)
      guard(k, opening.x, opening.low, high, left)
      if (!high) continue
      // Leave a flush strip out of the main wall under each high sill.
      // Run the courses through it. The dark streaks in Whn64's view
      // fade at both ends and stop above the lower splayed heads.
      const bottom = 5.69,
        sill = opening.low,
        x = opening.x
      holes.push({ kind: 'passage', x, low: bottom, top: sill, w: 1.56, deep: 0, lights: 0 })
      const edges = [x - 0.78, x - 0.46, x + 0.038, x + 0.44, x + 0.78]
      const shade = left ? [1, 0.32, 0.48, 0.24, 1] : [1, 0.28, 0.22, 0.44, 1]
      for (let i = 1; i < edges.length; i++) {
        const a = edges[i - 1],
          b = edges[i]
        face(
          k,
          [
            [a, bottom, 0.14],
            [b, bottom, 0.14],
            [b, sill, 0.14],
            [a, sill, 0.14],
          ],
          buff,
          [
            [a, bottom],
            [b, bottom],
            [b, sill],
            [a, sill],
          ],
          [1, 1, shade[i], shade[i - 1]]
        )
      }
    }
  }
  k.at(0, 0, 0.14, 0, () =>
    paintWall(k, {
      w,
      base,
      tops: [
        [0, parapetBase],
        [w, parapetBase],
      ],
      holes,
      paint: (y) => (y > 6.48 ? pale : buff),
      reveal: flat('#a69481'),
      sills: 'plain',
    })
  )
  for (const u of [0.013, w - 0.013]) k.box(u, (top + base) / 2, 0.068, 0.026, top - base, 0.14, '#988470')
  k.box(w / 2, 8.202, 0.119, w, 0.038, 0.126, 'stone:#aa987e')
  k.box(w / 2, top, 0.081, w, 0.072, 0.273, 'stone:#988c77')
  // White painted brick behind the old projecting bracket, between the guards.
  const centre = 0.509 * w
  masonry(k, centre - 0.717, centre + 0.717, base, 5.008, 0.148, coat('painted:#e7e4df'))
  k.box(centre, 4.489, 0.18, 0.031, 1.776, 0.073, iron)
  k.rod(centre, 4.381, 0.169, centre, 4.381, 1.025, 0.014, iron)
  k.rod(centre, 5.352, 0.173, centre, 4.385, 0.957, 0.013, iron)
  ellipse(k, centre, 4.321, 0.167, 0.091, 0.086, iron)
  for (const s of [-1, 1]) {
    const arm = [
      [0.147, 4.442],
      [0.063, 4.424],
      [0, 4.465],
      [0.083, 4.504],
      [0.238, 4.49],
      [0.299, 4.456],
      [0.299, 4.41],
      [0.415, 4.41],
      [0.415, 4.341],
      [0.554, 4.304],
      [0.68, 4.317],
      [0.703, 4.35],
      [0.66, 4.365],
      [0.594, 4.343],
    ]
    for (let i = 1; i < arm.length; i++) {
      const [a, b] = arm[i - 1],
        [c, d] = arm[i]
      strip(k, centre + s * a, b, centre + s * c, d, 0.188, 0.026, iron)
    }
  }
}

function noodleBar(k: Kit, x: number, w: number) {
  // The white leaf is solid. Only the barred light above it looks
  // through into the narrow passage behind No. 9A.
  k.box(x, 2.834, 0.055, w, 1.268, 0.094, '#d8d2c6')
  for (const s of [-1, 1]) {
    k.box(x + (s * (w + 0.745)) / 4, 1.102, 0.052, (w - 0.745) / 2, 2.204, 0.12, cream)
    k.box(x + s * 0.325, 0.947, 0.052, 0.069, 1.67, 0.061, cream)
  }
  for (const y of [0.176, 0.95, 1.145, 1.737]) k.box(x, y, 0.047, 0.711, 0.081, 0.059, cream)
  k.box(x, 0.947, 0.094, 0.743, 1.67, 0.059, '#e7e4df')
  for (const [dx, y, span, h] of [
    [0, 0.553, 0.638, 0.666],
    [-0.165, 1.029, 0.287, 0.212],
    [0.165, 1.029, 0.287, 0.212],
    [0, 1.454, 0.638, 0.528],
  ])
    bevel(k, x + dx, y, 0.151, span, h, 0.034, 0.028, '#d2cbbe')
  k.box(x, 2.012, 0.133, 0.752, 0.406, 0.008, 'plateGlass:#7c8c92')
  for (let i = -4; i <= 4; i++) k.box(x + i * 0.079, 2.023, 0.18, 0.012, 0.453, 0.021, cream)
  k.box(x, 2.065, 0.184, 0.806, 0.024, 0.054, cream)
  k.box(x, 2.598, 0.167, 0.845, 0.779, 0.142, '#94203a')
  k.sign(x, 2.62, 0.243, 0.773, 0.459, '麵', 'transparent', cream, 0, { border: false, height: 0.9 })
  k.sign(x, 2.342, 0.243, 0.752, 0.154, 'ITTOU Noodle Bar', 'transparent', cream, 0, {
    border: false,
    font: 'Arial,sans-serif',
  })
  for (const s of [-1, 1]) k.cyl(x + s * 0.135, 2.969, 0.281, 0.035, 0.065, 0.109, iron, 8)
}

export function wilfredsShop(k: Kit, w: number) {
  const green = wilfredsGreen
  const end = w * 0.841
  const door = w * 0.4465
  k.box(end / 2, 2.902, 0.053, end, 0.088, 0.153, green)
  for (const [a, b] of [
    [0, 0.052],
    [0.337, 0.384],
    [0.509, 0.552],
    [0.799, 0.841],
  ]) {
    const x = ((a + b) * w) / 2,
      span = (b - a) * w
    k.box(x, 1.484, 0.105, span, 2.968, 0.413, green)
    k.box(x, 0.158, 0.182, a === 0 ? span : span + 0.032, 0.323, 0.321, '#45544f')
    k.box(x, 1.594, 0.317, 0.04, 2.451, 0.022, '#a28a65')
    ellipse(k, x, 2.817, 0.329, 0.02, 0.038, '#a28a65')
    k.box(x, 0.344, 0.213, a === 0 ? span : span + 0.02, 0.044, 0.259, '#58655c')
  }
  wilfredsDoorDisplay(k, door)
  bevel(k, door, 1.505, 0.108, 0.608, 1.165, 0.031, 0.031, green)
  bevel(k, door, 0.507, 0.106, 0.623, 0.276, 0.036, 0.032, green)
  k.box(door, 0.807, 0.089, 0.219, 0.063, 0.03, 'metal:#796d50')
  k.box(door, 0.806, 0.107, 0.169, 0.022, 0.011, '#252621')
  k.box(door, 0.667, 0.091, 0.622, 0.032, 0.046, '#60716a')
  k.box(door, 0.237, 0.085, 0.703, 0.03, 0.069, 'metal:#997761')
  k.sign(door, 1.474, 0.091, 0.483, 0.149, 'Wilfreds', 'transparent', gilt, 0, {
    border: false,
    smallCaps: true,
  })
  k.box(door, 2.542, 0.084, 0.707, 0.647, 0.008, 'plateGlass:#8e8475')
  for (const side of [-1, 1]) k.box(door + side * 0.377, 2.542, 0.084, 0.056, 0.647, 0.139, green)
  arch(k, door, 0.725, 2.612, 0.209, green, 0.215)
  // Pale insert in the fanlight, with a central seam and narrow bottom lip.
  k.box(door, 2.382, 0.109, 0.553, 0.161, 0.023, '#d6d3c7')
  panel(k, door - 0.136, 2.393, 0.123, 0.258, 0.124, '#f1eee4')
  panel(k, door + 0.136, 2.393, 0.123, 0.258, 0.124, '#e8e5df')
  panel(k, door, 2.316, 0.125, 0.549, 0.009, '#a19383')
  // The springing of each shallow arch meets a narrow moulded rail.
  k.box(end / 2, 2.904, 0.322, end, 0.074, 0.063, green)
  k.box(end / 2, 3.141, 0.182, end, 0.419, 0.338, green)
  k.box(end / 2, 3.405, 0.215, end, 0.125, 0.434, '#3e504c')
  k.box(end / 2, 3.326, 0.23, end, 0.036, 0.367, '#243c36')
  k.box(end / 2, 2.956, 0.215, end, 0.04, 0.32, '#58665e')
  k.sign(door - 0.384, 3.126, 0.358, 0.939, 0.232, 'Wilfreds', 'transparent', gilt, 0, {
    border: false,
    smallCaps: true,
    height: 1.03,
    raised: true,
    pixelsPerMetre: 420,
  })
  k.sign(door + 0.406, 3.083, 0.358, 0.554, 0.124, 'of Cambridge', 'transparent', gilt, 0, {
    border: false,
    height: 0.91,
    weight: 600,
    pixelsPerMetre: 420,
  })
  noodleBar(k, (w + end) / 2, w - end)
}
