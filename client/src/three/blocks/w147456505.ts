import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, elevation, masonry, opening, panel, sheet, type Opening, type Point } from './botolphMasonry'
import { both, iron, oak } from './sidneyCourts'
import type { BuildingDetail } from './types'

const brick = 'brick:#e6c7b9',
  dark = 'brick:#b59583',
  sill = 'brick:#957563'
const cream = '#e9e4d5',
  white = '#efece3',
  lead = 'metal:#727370'
const fascia = 3.431,
  eave = 9.697
const ink = '#242226'
const style = { font: 'Arial, sans-serif', height: 0.812, border: false, weight: 500 }

// A recessed pair of white opening lights. Dark soldier courses continue
// into thin brick bands around the rounded corner, just above the heads.
function pair(k: Kit, o: Opening) {
  const { w, x, sill: lo, head, depth } = o
  const h = head - lo,
    y = (head + lo) / 2,
    z = -depth
  panel(k, x, y, z, w, h, 'glass:#44505b', 0.975, 0.641)
  for (const s of both) {
    panel(k, x + s * (w / 2 - 0.033), y, z + 0.023, 0.065, h, white)
    panel(k, x + (s * w) / 4, y, z + 0.019, 0.023, h - 0.111, white)
    panel(k, x, y + s * (h / 2 - 0.034), z + 0.021, w, 0.068, white)
  }
  for (const i of [1, 2, 3, 5]) panel(k, x, lo + (h * i) / 6, z + 0.013, w - 0.08, 0.023, white)
  k.box(x, y, z + 0.048, 0.076, h, 0.079, white)
  k.box(x, lo + (h * 2) / 3, z + 0.057, w, 0.078, 0.105, white)
  k.box(x, lo - 0.046, 0.019, w + 0.14, 0.089, 0.246, sill)
  k.box(x, head + 0.074, 0.018, w + 0.136, 0.164, 0.059, dark)
}

function storeys(k: Kit, w: number, first: number[], second: number[]) {
  const holes = [
    ...first.map((x) => opening(x, 1.006, 3.974, 5.624, 0.114)),
    ...second.map((x) => opening(x, 0.991, 6.914, 8.404, 0.114)),
  ]
  masonry(k, w, fascia, eave, brick, holes, '#915f4c')
  for (const o of holes) pair(k, o)
  for (const y of [5.708, 8.501, 9.31]) panel(k, 0, y, 0.008, w, 0.133, dark)
  k.box(0, eave, -0.066, w + 0.046, 0.092, 0.207, lead)
}

// A canted five-light oriel above each fascia. Carry the tapered sill
// all the way back to the shop wall. The projecting part is overhead.
function oriel(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    const points: Vec2[] = [
      [-1.162, -0.07],
      [-0.744, 0.453],
      [0.744, 0.453],
      [1.162, -0.07],
    ]
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1],
        [u, v] = points[i]
      const base = (x: number, z: number, top: boolean): Point => [
        top ? x : x * 0.756,
        top ? 3.994 : 3.482,
        top ? z : z * 0.17 - 0.034,
      ]
      sheet(k, base(a, b, false), base(u, v, false), base(u, v, true), base(a, b, true), cream, 0.614, 1)
      const w = Math.hypot(u - a, v - b)
      k.at((u + a) / 2, 0, (v + b) / 2, -Math.atan2(v - b, u - a), () => {
        panel(k, 0, 4.859, 0, w, 1.728, 'glass:#41505b', 0.937, 0.629)
        const n = i === 2 ? 3 : 1
        for (let j = 0; j < n; j++) {
          k.box((j / n - 0.5) * w, 4.861, 0.017, 0.069, 1.696, 0.095, white)
          panel(k, ((j + 0.5) / n - 0.5) * w, 4.861, 0.015, 0.023, 1.646, white)
        }
        if (i === 3) k.box(w / 2, 4.861, 0.017, 0.069, 1.696, 0.095, white)
        for (const j of [1, 2, 3, 5]) panel(k, 0, 4.056 + 0.263 * j, 0.022, w, 0.026, white)
        for (const y of [4.024, 5.108, 5.656]) k.box(0, y, 0.026, w + 0.052, 0.092, 0.113, white)
        k.box(0, 5.744, 0.067, w + 0.125, 0.093, 0.164, lead)
      })
    }
    k.box(0, 5.708, 0.206, 1.594, 0.109, 0.564, lead)
    k.box(0, 3.978, 0.194, 1.579, 0.086, 0.557, cream)
  })
}

function pilaster(k: Kit, x: number, base: number) {
  k.box(x, (2.913 + base) / 2, 0.012, 0.222, 2.913 - base, 0.211, cream)
  k.box(x, (base + 0.241) / 2, 0.015, 0.284, 0.241 - base, 0.298, white)
  k.box(x, 2.872, 0.031, 0.277, 0.109, 0.281, white)
  k.box(x, 3.133, 0.064, 0.201, 0.44, 0.244, cream)
  for (const s of both) panel(k, x + s * 0.051, 3.143, 0.194, 0.02, 0.273, '#b3ab96')
}

function board(k: Kit, x: number, w: number, label = '') {
  k.box(x, 3.131, 0.017, w, 0.531, 0.211, cream)
  k.box(x, 3.409, -0.009, w + 0.075, 0.079, 0.329, lead)
  k.box(x, 2.878, 0.036, w, 0.064, 0.241, white)
  if (label) k.sign(x, 3.134, 0.132, label === '12' ? 0.533 : 2.106, 0.364, label, cream, ink, 0, style)
}

// One plate per opening. The upper band retains the small, opaque glazed
// squares of the old shopfront.
function display(k: Kit, x: number, w: number, base: number, panes: number) {
  k.box(x, (0.345 + base) / 2, -0.071, w, 0.345 - base, 0.223, dark)
  k.box(x, 0.356, -0.01, w, 0.083, 0.145, white)
  panel(k, x, 1.494, -0.041, w, 2.194, 'plateGlass:#cbd3ce')
  for (let j = 0; j <= panes; j++) k.box(x + w * (j / panes - 0.5), 1.5, -0.018, 0.047, 2.219, 0.085, white)
  k.box(x, 2.61, -0.019, w, 0.065, 0.079, white)
  panel(k, x, 2.751, -0.048, w, 0.225, 'glass:#bfac8b')
  const n = Math.round(w / 0.086)
  for (let j = 0; j <= n; j++)
    panel(k, x + w * (j / n - 0.5), 2.749, -0.027, j % 8 ? 0.011 : 0.041, 0.223, j % 8 ? '#8d8274' : cream)
  for (const y of [2.713, 2.793]) panel(k, x, y, -0.024, w, 0.014, '#8d8274')
}

function entry(k: Kit, w: number, base: number) {
  board(k, 0, w, '12')
  k.box(0, 2.892, -0.394, w, 0.087, 0.905, cream)
  const points: Vec2[] = [
    [-w / 2 + 0.095, 0],
    [-0.914, -0.771],
    [0.038, -0.771],
    [w / 2 - 0.096, 0],
  ]
  for (let j = 0; j < 3; j++) {
    const [x, z] = points[j],
      [a, b] = points[j + 1]
    const span = Math.hypot(a - x, b - z)
    k.at((a + x) / 2, 0, (z + b) / 2, -Math.atan2(b - z, a - x), () => {
      if (j !== 1) return display(k, 0, span, base, 1)
      k.box(0, (0.489 + base) / 2, -0.042, span, 0.489 - base, 0.116, white)
      k.box(0, 0.291, 0.025, 0.381, 0.097, 0.031, iron)
      k.box(0, 2.348, -0.03, span, 0.194, 0.129, cream)
      for (const s of both) k.box(s * (span / 2 - 0.065), 1.435, -0.025, 0.131, 2.847, 0.14, white)
      panel(k, 0, 1.37, -0.032, span - 0.215, 1.771, 'plateGlass:#dce9e8')
      panel(k, 0, 2.648, -0.061, span - 0.254, 0.388, 'glass:#b8a982')
      for (let j = -3; j <= 3; j++) panel(k, j * 0.091, 2.646, -0.045, 0.017, 0.38, cream)
      k.box(-0.353, 1.144, 0.086, 0.028, 0.434, 0.068, lead)
    })
  }
  for (const s of both) pilaster(k, s * (w / 2 - 0.086), base)
  k.box(0, (base + 0.151) / 2, -0.414, w, 0.151 - base, 0.947, 'flags:#d0cabe')
}

const stone = 'honedStone:#fff9ef',
  graphite = '#424851',
  brass = 'metal:#bb976a',
  walnut = 'weatheredOak:#735442'

function sink(k: Kit, x: number, y: number, z: number) {
  k.box(x, y, z, 0.597, 0.009, 0.404, lead)
  k.box(x, y + 0.005, z, 0.56, 0.012, 0.372, '#403f3c')
  k.rod(x, y, z - 0.25, x, y + 0.252, z - 0.25, 0.019, brass)
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI * i) / 6,
      b = a + Math.PI / 6
    k.rod(
      x,
      y + 0.252 + 0.12 * Math.sin(a),
      z - 0.13 - 0.12 * Math.cos(a),
      x,
      y + 0.252 + 0.12 * Math.sin(b),
      z - 0.13 - 0.12 * Math.cos(b),
      0.015,
      iron
    )
  }
  k.cyl(x, y + 0.225, z - 0.01, 0.018, 0.018, 0.066, brass, 8)
}

function crockery(k: Kit, x: number, y: number, z: number) {
  for (const [i, tint] of [cream, '#a68a66', white, '#65513d', cream].entries()) {
    const h = 0.15 + (i % 3) * 0.045
    k.cyl(x + (i - 2) * 0.157, y + h / 2, z, 0.051, 0.064, h, tint, 8)
  }
}

function flowers(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.131, z, 0.089, 0.126, 0.262, 'honedStone:#b0a698', 8)
  for (let i = 0; i < 7; i++) {
    const u = x + 0.217 * Math.sin(2.4 * i),
      v = z + 0.178 * Math.cos(2.4 * i),
      h = y + 0.437 + 0.088 * (i % 3)
    k.rod(x, y + 0.198, z, u, h, v, 0.006, '#535136', 5)
    k.ball(u, h, v, 0.095, 0.079, 0.088, i % 2 ? '#52643e' : '#81896a')
  }
}

// Facing Hobson Street from the party wall. The red controls and two
// oven doors sit below the recessed shelf in the charcoal range surround.
function range(k: Kit) {
  k.box(2.95, 0.47, 0.789, 3.65, 0.874, 0.626, graphite)
  k.box(2.95, 0.91, 0.81, 3.704, 0.032, 0.684, 'honedStone:#c9c4ba')
  k.box(2.49, 1.75, 0.57, 1.677, 1.63, 0.174, '#353c3c')
  k.box(2.49, 1.115, 0.677, 1.677, 0.376, 0.065, 'honedStone:#9c9993')
  k.box(2.49, 1.992, 0.74, 1.668, 0.035, 0.278, graphite)
  crockery(k, 2.38, 2.01, 0.771)
  k.box(2.49, 0.503, 1.146, 1.188, 0.848, 0.11, 'metal:#d3cabe')
  k.box(2.49, 0.938, 0.858, 1.178, 0.042, 0.567, ink)
  for (const s of both) {
    k.box(2.49 + s * 0.294, 0.422, 1.21, 0.477, 0.384, 0.028, 'glass:#232329')
    k.box(2.49 + s * 0.294, 0.676, 1.239, 0.522, 0.025, 0.068, lead)
    for (let i = 0; i < 4; i++)
      k.cyl(2.49 + s * (0.133 + i * 0.129), 0.82, 1.229, 0.039, 0.039, 0.073, '#ac332d', 8, Math.PI / 2)
  }
  for (const x of [1.519, 3.51, 4.33]) {
    for (const y of [0.262, 0.537, 0.785]) {
      panel(k, x, y, 1.109, 0.717, 0.225, '#4b5059')
      k.box(x, y + 0.054, 1.134, 0.301, 0.019, 0.048, brass)
    }
  }
  flowers(k, 1.489, 0.927, 0.814)
  sink(k, 4.032, 0.926, 0.863)
  k.box(4.068, 2.09, 0.697, 1.374, 1.024, 0.405, graphite)
  for (const side of both) panel(k, 4.068 + side * 0.332, 2.09, 0.904, 0.587, 0.897, 'glass:#8d8171')
  // The timber ladder is visible at the very left of the Sussex window.
  for (const s of both) k.box(0.938 + s * 0.198, 0.83, 1.09, 0.037, 1.687, 0.039, walnut, -0.163)
  for (let i = 0; i < 5; i++) k.box(0.938, 0.235 + i * 0.31, 1.188 - i * 0.051, 0.389, 0.031, 0.025, walnut)
}

// A single brass ribbon curls over the white island. Offset successive
// turns in depth so the overlaps still read looking out towards the street.
function frontIsland(k: Kit) {
  k.box(0, 0.069, 0, 1.76, 0.137, 0.991, ink)
  k.box(0, 0.501, 0, 1.981, 0.748, 1.143, 'metal:#858079')
  k.box(0, 0.917, 0, 2.046, 0.065, 1.218, stone)
  for (const x of [-0.33, 0.33]) k.box(x, 0.502, 0.572, 0.009, 0.735, 0.009, iron)
  k.cyl(-0.42, 0.982, 0.157, 0.263, 0.102, 0.065, iron)
  k.cyl(-0.42, 1.048, 0.157, 0.119, 0.064, 0.071, graphite)
  k.box(0.872, 0.985, -0.359, 0.69, 0.066, 1.862, walnut)
  k.box(0.872, 0.48, -1.256, 0.69, 0.958, 0.069, walnut)
  for (const x of [0.493, 1.256]) {
    k.box(x, 0.668, -0.871, 0.366, 0.045, 0.407, '#c29852')
    for (const s of both) k.rod(x + s * 0.16, 0, -1.032, x - s * 0.114, 0.658, -0.728, 0.014, brass)
  }
  const point = (i: number): Point => {
    const a = (i * Math.PI) / 7
    return [(i - 21) * 0.032 + Math.sin(a) * 0.267, 2.023 - Math.cos(a) * 0.346, 0.115 * Math.sin(a + 0.41)]
  }
  for (let i = 0; i < 42; i++) k.rod(...point(i), ...point(i + 1), 0.018, i % 14 < 7 ? '!#ffe4b9' : brass, 6)
  for (const i of [7, 21, 35]) {
    const [x, y, z] = point(i)
    k.box(x, (3.108 + y) / 2, z, 0.009, 3.108 - y, 0.009, iron)
  }
}

// The black framework is suspended from the ceiling over the long
// copper-wrapped island, leaving the view through the shelves open.
function copperIsland(k: Kit) {
  const copper = 'metal:#c48160'
  k.box(0, 0.091, 0, 2.607, 0.18, 0.914, ink)
  k.box(0, 0.465, 0, 2.842, 0.609, 1.141, graphite)
  k.box(0, 0.844, 0, 2.861, 0.13, 1.161, 'castConcrete:#c1bbb1')
  k.box(0, 0.568, 0.376, 2.881, 0.812, 0.518, copper)
  k.box(0, 0.991, 0.367, 2.925, 0.033, 0.579, stone)
  k.at(0.235, 0.91, -0.242, Math.PI, () => sink(k, 0, 0, 0))
  k.cyl(-0.838, 1.075, 0.41, 0.172, 0.072, 0.135, cream, 10)
  for (const s of both) for (const z of [-0.218, 0.218]) k.box(s * 0.953, 2.381, z, 0.024, 1.455, 0.024, iron)
  for (const y of [1.673, 2.266]) {
    k.box(0, y, 0, 1.943, 0.032, 0.466, iron)
    k.box(0, y + 0.018, 0, 1.88, 0.011, 0.404, walnut)
  }
  crockery(k, -0.221, 1.697, 0.054)
  k.cyl(0.54, 1.831, -0.04, 0.108, 0.135, 0.268, cream, 8)
  k.cyl(-0.51, 2.37, -0.048, 0.198, 0.116, 0.16, walnut, 9)
  k.ball(0.503, 2.396, 0.071, 0.217, 0.106, 0.128, '#67704a')
}

function showroom(k: Kit) {
  range(k)
  k.at(3.035, 0, 3.091, -0.317, () => frontIsland(k))

  // Walnut pantry, rose pocket doors and open coffee bay.
  for (const s of both) {
    k.box(5.687 + s * 0.422, 1.387, 0.801, 0.833, 2.719, 0.656, walnut)
    k.box(5.687 + s * 0.074, 1.212, 1.148, 0.019, 0.609, 0.054, iron)
  }
  for (const x of [6.897, 7.56]) {
    k.box(x, 1.387, 0.799, 0.654, 2.719, 0.658, '#cfada3')
    k.box(x < 7 ? 7.174 : 7.283, 1.226, 1.157, 0.027, 0.46, 0.06, brass)
  }
  k.box(8.536, 1.387, 0.593, 1.255, 2.719, 0.234, 'plaster:#efdbbe')
  k.box(8.536, 0.463, 0.788, 1.255, 0.919, 0.616, '#ad865e')
  for (const y of [0.936, 1.554, 1.972, 2.385]) k.box(8.536, y, 0.916, 1.255, 0.029, 0.449, stone)
  crockery(k, 8.488, 1.57, 0.871)
  k.box(8.879, 1.139, 0.911, 0.278, 0.379, 0.329, iron)
  k.box(8.879, 1.24, 1.104, 0.267, 0.103, 0.081, lead)

  for (const x of [8.18, 8.38]) k.cyl(x, 1.035, 0.959, 0.068, 0.057, 0.168, white, 8)

  // The low consultation desk is in the central aisle before the pier.
  k.box(6.135, 0.741, 3.34, 2.42, 0.057, 0.855, stone)
  for (const s of both) {
    k.box(6.135 + s * 1.178, 0.36, 3.34, 0.064, 0.72, 0.855, cream)
    const x = 6.135 + s * 0.523
    k.cyl(x, 0.22, 2.736, 0.044, 0.044, 0.44, lead, 8)
    k.box(x, 0.458, 2.736, 0.491, 0.061, 0.479, ink)
    k.box(x, 0.666, 2.515, 0.485, 0.426, 0.059, ink, -0.12)
    k.box(x, 0.788, 3.325, 0.465, 0.035, 0.296, '#cdbca0', 0, s * 0.15)
    k.box(6.135 + s * 0.63, 2.711, 3.34, 0.011, 0.799, 0.011, brass)
  }
  k.rod(5.36, 2.23, 3.34, 6.92, 2.23, 3.34, 0.084, '!#f4dec0', 10)
  flowers(k, 5.149, 0.772, 3.522)
  k.box(7.69, 1.549, 4.619, 0.62, 3.118, 0.616, 'plaster:#e5d8ca')

  // Studio's charcoal kitchen closes the room at the back, returning
  // onto the white appliance cabinets along the party wall.
  k.box(13.08, 1.553, 2.759, 0.152, 3.128, 4.649, 'plaster:#eae0d2')
  // Lift the concrete floor above the sloping terrain at the rear.
  k.box(11.113, 0.058, 2.926, 3.831, 0.123, 5.08, 'castConcrete:#c6bdb1')
  for (let i = 0; i < 5; i++) {
    const x = 9.492 + 0.622 * i
    k.box(x, 1.447, 0.813, 0.613, 2.673, 0.67, white)
    if (i === 2 || i === 3) {
      panel(k, x, 1.48, 1.154, 0.576, 0.596, 'glass:#343131')
      k.box(x, 1.715, 1.183, 0.485, 0.031, 0.061, lead)
    }
  }
  k.at(12.983, 0.119, 3.135, -Math.PI / 2, () => {
    k.box(0, 0.45, 0.346, 3.961, 0.884, 0.661, graphite)
    k.box(0, 0.915, 0.356, 4.011, 0.046, 0.695, stone)
    k.box(0, 1.372, 0.093, 2.508, 0.861, 0.156, 'honedStone:#c4c1b7')
    k.box(0, 0.946, 0.4, 0.787, 0.017, 0.47, ink)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.62
      k.box(x, 2.16, 0.265, 0.608, 0.843, 0.515, graphite)
      panel(k, x, 2.159, 0.529, 0.489, 0.733, '#373e49')
    }
    for (const s of both) {
      k.box(s * 1.613, 1.755, 0.341, 0.711, 1.645, 0.657, graphite)
      k.box(s * 1.392, 1.499, 0.691, 0.026, 0.471, 0.062, brass)
    }
  })
  k.box(10.55, 0.562, 3.686, 1.157, 0.885, 2.682, '#cba77f')
  k.box(10.55, 1.03, 3.686, 1.223, 0.067, 2.731, stone)
  sink(k, 10.701, 1.065, 4.14)
  k.box(9.702, 0.345, 3.766, 0.549, 0.451, 2.407, '#cba77f')
  k.box(9.649, 0.594, 3.766, 0.436, 0.067, 2.353, '#efe5d5')
  for (const [i, tint] of ['#7c9292', '#8a6946', '#735447'].entries()) {
    const z = 2.94 + i * 0.765,
      y = 2.12 + (i % 2) * 0.178
    k.box(10.561, (3.108 + y) / 2, z, 0.015, 3.108 - y, 0.015, iron)
    k.cyl(10.561, y, z, 0.09, 0.158, 0.286, 'glass:' + tint, 9)
  }
}

function east(k: Kit, w: number, base: number) {
  const at = (u: number) => u - w / 2
  storeys(k, w, [2.083, 8.884, 10.776].map(at), [2.083, 4.563, 5.982, 7.924, 9.471, 11.823].map(at))
  oriel(k, at(5.858))
  board(k, at(1.668), 3.336)
  display(k, at(1.668), 3.223, base, 2)
  pilaster(k, at(3.263), base)
  k.box(at(3.838), (base + fascia) / 2, -0.092, 0.995, fascia - base, 0.184, brick)
  board(k, at(6.221), 3.856, 'Roundhouse')
  display(k, at(6.221), 3.734, base, 2)
  for (const x of [4.344, 8.045]) pilaster(k, at(x), base)
  k.box(at(8.237), 1.681, -3.847, 0.117, 3.205, 7.691, 'plaster:#e3d9c9')
  k.at(at(2.244), 0.134, -1.232, 0, () => copperIsland(k))
  // Tall freestanding china cupboard just inside the end window.
  k.at(at(7.855), 0.134, -1.11, -Math.PI / 2, () => {
    for (const s of both) for (const z of [-0.189, 0.189]) k.box(0.609 * s, 1.296, z, 0.041, 2.592, 0.041, iron)
    for (const y of [0.143, 0.718, 1.155, 1.646, 2.087, 2.568]) k.box(0, y, 0, 1.286, 0.043, 0.439, iron)
    crockery(k, 0, 1.181, 0)
    for (const s of both) k.cyl(0.341 * s, 1.759, 0, 0.175, 0.069, 0.182, cream, 8)
    k.cyl(-0.211, 2.263, 0, 0.102, 0.133, 0.303, cream, 8)
  })
  // Service entrance just beyond the second display.
  const span = w - 8.143
  k.at(8.143 / 2, 0, 0, 0, () => {
    const light = opening(-span / 2 + 0.992, 0.923, 0.816, 2.555)
    const door = opening(-span / 2 + 2.693, 1.165, 0.082, 2.637, 0.245)
    masonry(k, span, base, fascia, brick, [light, door])
    pair(k, light)
    oak(k, door.x, door.sill, -0.235, door.w, door.head - door.sill)
    k.box(door.x, 0.021, -0.07, 1.272, 0.161, 0.317, 'flags:#c4bba8')
    k.box(door.x + 1.258, 1.616, 0.047, 0.504, 0.913, 0.102, iron)
    panel(k, door.x + 1.258, 1.618, 0.105, 0.379, 0.787, cream)
  })
  k.at(at(3.883), 0, 0.581, Math.PI / 2, () => {
    k.box(0, 2.87, 0, 0.692, 0.759, 0.092, ink)
    k.box(0.369, 3.283, 0, 1.096, 0.067, 0.071, iron)
    for (const s of both)
      k.sign(0, 2.896, s * 0.051, 0.624, 0.142, 'Roundhouse', ink, white, s > 0 ? 0 : Math.PI, style)
  })
  for (const x of [8.314, 0.144]) {
    k.box(at(x), 4.513, 0.087, 0.107, 9.233, 0.132, lead)
    k.box(at(x), 9.063, 0.092, 0.246, 0.252, 0.199, lead)
  }
}

export default {
  id: 'w147456505',
  name: 'Hobson Court, curved parapet on Sussex Street',
  view: [266.32, -334.14, 256.12, -341.25, 4.32],
  wall: brick,
  roof: lead,
  eaves: eave,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[0], p[8], (w, base) => {
      storeys(k, w, [-0.079], [-0.079, 1.637])
      display(k, 0, w - 0.493, base, 2)
      board(k, 0, w, 'Roundhouse')
      for (const s of both) pilaster(k, s * (w / 2 - 0.133), base)
    })
    elevation(k, site, p[8], p[7], (w, base) => {
      entry(k, w, base)
      const d = [0, 0.098, 0.138, 0.098, 0]
      for (let i = 0; i < 4; i++) {
        const dz = d[i + 1] - d[i]
        k.at(((i - 1.5) * w) / 4, 0, (d[i] + d[i + 1]) / 2, -Math.atan2(dz, w / 4), () =>
          storeys(k, Math.hypot(w / 4, dz), [], [])
        )
      }
      oriel(k, 0)
    })
    elevation(k, site, p[7], p[5], (w, base) => east(k, w, base))
    for (const [i, j, row] of [
      [5, 4, [-1.099, 1.099]],
      [4, 1, [-2.762, 0.095, 2.723]],
    ] as const) {
      elevation(k, site, p[i], p[j], (w, base) => {
        storeys(k, w, [...row], [...row])
        const door = opening(0.202, 1.082, 0.148, 2.64)
        const panes = i === 4 ? [opening(-2.627, 1.106, 0.876, 2.55), opening(2.504, 1.106, 0.876, 2.55)] : []
        masonry(k, w, base, fascia, brick, i === 4 ? [...panes, door] : [])
        if (i === 4) {
          for (const o of panes) pair(k, o)
          oak(k, door.x, door.sill, -0.149, door.w, door.head - door.sill, true)
          k.box(door.x, 0.061, 0, 1.325, 0.176, 0.337, 'flags:#c4bba8')
        }
      })
    }
    elevation(k, site, p[1], p[0], (w, base) => {
      masonry(k, w, base, eave, brick)
      // Line the showroom on the common wall with South Court. Its separate
      // elevation includes window fittings on the other side of the joint.
      k.box(0, 1.682, -0.387, w - 0.612, 3.172, 0.194, 'plaster:#eae0d2')
      k.at(w / 2, 0.134, 0, Math.PI, () => showroom(k))
      // The only high samples are in the strip adjoining South Court.
      // A short raised roof continues its party wall behind the low shops.
      const run = w - 2.143
      k.box(-0.983, 11.696, -1.067, run, 4.162, 2.071, brick)
      for (const s of both)
        k.box(-0.983, 14.216, -1.071 + s * 0.512, run + 0.124, 0.109, 1.435, 'slate:#76655d', s * 0.739)
      for (const s of both) {
        const x = -0.983 + (s * run) / 2
        k.tri([x, 13.746, -1.071 + s * 1.026], [x, 13.746, -1.071 - s * 1.026], [x, 14.699, -1.071], brick, [
          [0, 0],
          [2.052, 0],
          [1.026, 0.953],
        ])
      }
    })
    // Seen from King Street the roof is concealed by a continuous parapet.
    const centre: Vec2 = [251.7, -348.62]
    for (let i = 0; i < p.length; i++) {
      const a = p[i],
        b = p[(i + 1) % p.length]
      for (const [y, colour] of [
        [0.134, 'herringbone:#c29973'],
        [eave - 0.046, 'slate:#837d79'],
      ] as const)
        k.tri(at(a, y), at(centre, y), at(b, y), colour)
      k.tri(at(a, 3.242), at(b, 3.242), at(centre, 3.242), '#f2ecdd')
    }
    return true
  },
} satisfies BuildingDetail
