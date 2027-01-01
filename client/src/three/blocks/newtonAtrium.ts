import type { Kit } from '../kit'
import { arc, hoop, quad } from '../regional/mathsCentreParts'
import type { P3 } from '../regional/placeParts'

// w12861842. AccessAble photographs of 5 September 2024 and the reception
// survey. The entrance on Clarkson Road is card controlled. Local origin is
// the centre of the recess on the street wall, at the inner floor level.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/isaac-newton-institute-for-mathematical-science
const white = 'enamel:#e7e4da',
  oak = '#e2c396',
  ash = '#ceb18b',
  steel = 'metal:#b5b1a6',
  paper = '#eee9da',
  blue = '#1f4b86',
  iron = '#31323a',
  outer = -1.93,
  inner = -3.98,
  ceiling = 3.018

// Small square clay pavers on either side of each screen. The outside
// apron drops to meet the pavement. Inside the darker tiles are level.
export function newtonTiles(k: Kit, width: number, depth: number, drop = 0) {
  const half = width / 2,
    nx = Math.round(width / 0.137),
    nz = Math.round(depth / 0.137)
  const p = (x: number, z: number, dy: number): P3 => [x, -drop * (1 + z / depth) + dy, z]
  const strip = (x: number, X: number, z: number, Z: number, dy: number, tint: string) => {
    k.tri(p(x, Z, dy), p(X, Z, dy), p(X, z, dy), tint)
    k.tri(p(x, Z, dy), p(X, z, dy), p(x, z, dy), tint)
  }
  k.box(
    0,
    -drop / 2 - 0.058,
    -depth / 2,
    width,
    0.095,
    Math.hypot(depth, drop),
    '#a28a70',
    Math.atan(drop / depth)
  )
  strip(-half, half, -depth, 0, 0, drop ? 'honedStone:#e2bb81' : 'castConcrete:#9b6550')
  const joint = drop ? '#aa926e' : '#674538'
  for (let i = 1; i < nx; i++) {
    const x = (width * i) / nx - half
    strip(x - 0.002, x + 0.002, -depth, 0, 0.002, joint)
  }
  for (let i = 1; i < nz; i++) {
    const z = (-depth * i) / nz
    strip(-half, half, z - 0.002, z + 0.002, 0.002, joint)
  }
}

// The outer door opens towards the street. The pale timber one behind it
// has the same hinge side. Surveyed clear widths are 1.01 m and 1.03 m.
// Keep just one transparent surface across the view through both screens.
function screen(k: Kit, outside: boolean) {
  const paint = outside ? white : oak,
    left = outside ? -2.7 : -0.72,
    width = outside ? 1.15 : 1.17,
    door = 1.282
  for (const x of [left, 0, 0.675, 1.889, 2.687]) k.box(x, 1.5, 0, 0.062, 3, 0.111, paint)
  for (const h of [0.071, 0.726, 2.127, 2.397, 2.974]) {
    const size = h < 1 ? 0.146 : 0.055
    k.box((left + 2.71) / 2, h, 0, 2.71 - left, size, 0.092, paint)
  }
  if (outside) {
    quad(k, left, 2.687, 0.125, 2.958, -0.009, 'plateGlass:#889e99')
    for (const x of [-2.054, -1.399, -0.739]) k.box(x, 1.5, 0, 0.048, 3, 0.123, paint)
    k.box(-1.727, 0.404, 0, 1.938, 0.571, 0.066, white)
    for (const h of [0.225, 0.347, 0.469, 0.591]) k.box(-1.727, h, 0.038, 1.921, 0.01, 0.01, '#988a79')
    for (const x of [-0.356, 0.338]) k.box(x, 0.731, 0.061, 0.286, 0.057, 0.033, steel)
    // Information sheets left of the door and the right hand card reader.
    for (const h of [1.056, 1.333, 1.611, 1.895]) {
      quad(k, 0.164, 0.483, h - 0.115, h + 0.115, 0.006, paper)
      quad(k, 0.171, 0.476, h + 0.047, h + 0.106, 0.013, '#447872')
      for (let i = 0; i < 3; i++)
        quad(k, 0.192, i === 2 ? 0.356 : 0.455, h - 0.036 * i, h - 0.036 * i + 0.012, 0.013, '#646661')
    }
    k.box(1.287, 2.582, -0.05, 0.263, 0.17, 0.128, iron)
    k.box(1.287, 2.582, 0.021, 0.185, 0.114, 0.03, 'light:#f2e4b7')
    k.box(2.323, 0.95, 0.017, 0.087, 0.153, 0.052, iron)
    k.box(2.284, 1.441, 0.006, 0.189, 0.307, 0.032, paper)
    k.box(2.284, 1.259, 0.006, 0.189, 0.058, 0.032, '#26665e')
  }
  k.at(door, 0, 0.038, 0, () => {
    for (const m of [-1, 1]) k.box(m * (width / 2 - 0.035), 1.042, 0.01, 0.07, 2.086, 0.068, paint)
    for (const h of [0.087, 0.737, 2.013]) k.box(0, h, 0.014, width, 0.157, 0.074, paint)
    k.box(-0.469, 1.201, 0.119, 0.022, 0.287, 0.025, steel)
    for (const h of [1.065, 1.337]) k.box(-0.469, h, 0.086, 0.023, 0.025, 0.077, steel)
    k.box(0, 0.73, 0.06, 0.128, 0.047, 0.013, steel)
    k.box(-0.35, 2.045, 0.073, 0.317, 0.043, 0.049, iron)
    quad(k, -0.47, -0.144, 1.012, 1.201, 0.016, paper)
    quad(k, -0.289, -0.149, 1.022, 1.196, 0.021, blue)
    quad(k, -0.228, -0.212, 1.045, 1.061, 0.026, paper)
    quad(k, -0.228, -0.212, 1.084, 1.17, 0.026, paper)
  })
}

// Long arching leaves above a tapered dark planter, right of the inner door.
function planter(k: Kit) {
  k.cyl(0, 0.346, 0, 0.186, 0.114, 0.692, iron, 10)
  k.cyl(0, 0.692, 0, 0.171, 0.169, 0.021, '#39332b', 10)
  for (const x of [-0.066, 0.044]) k.rod(x, 0.69, 0, x - 0.036, 1.706 + x * 5.1, 0, 0.016, '#6e6542', 6)
  for (let i = 0; i < 83; i++) {
    const a = i * 2.4,
      x = i % 2 ? -0.09 : 0.017,
      s = Math.sin(a),
      c = Math.cos(a),
      r = 0.268 + (i % 5) * 0.049,
      y = 1.076 + (i % 11) * 0.069,
      bend = 0.296 * Math.sin(i * 0.733)
    const leaf = (t: number, w: number): P3 => [
      x + r * t * c + w * s,
      y + 0.194 * Math.sin(t * Math.PI) + bend * t - t * t * 0.132,
      r * t * s - w * c,
    ]
    const tint = ['#204025', '#355e29', '#4c6926', '#526e31'][i % 4]
    const l = leaf(0.46, -0.031),
      b = leaf(0.46, 0.031),
      n = leaf(0.77, -0.025),
      m = leaf(0.77, 0.025)
    k.tri(leaf(0, 0), l, b, tint)
    k.tri(l, n, b, tint)
    k.tri(b, n, m, tint)
    k.tri(n, leaf(1, 0), m, tint)
  }
}

// The desk turns a quarter circle into two lower worktops. The survey
// gives 1.10 m and 0.73 m. Estimate the radius from its front elevation.
function reception(k: Kit) {
  const r = 1.16,
    from = Math.PI / 2,
    to = Math.PI
  arc(k, r, from, to, 0, 0.142, steel, 0.2)
  arc(k, r, from, to, 0.142, 1.068, ash, 0.2)
  hoop(k, 0.878, r + 0.023, from, to, 1.066, 1.1, oak, 0.2)
  hoop(k, r - 0.01, r + 0.015, from, to, 0.71, 0.73, oak, 0.2)
  for (const side of [-1, 1]) {
    const east = side < 0
    k.at(east ? r : 0, 0, east ? 0 : -r, east ? from : to, () => {
      // A short glass screen shelters each of the lower ends.
      k.box(1.065 * side, 0.071, -0.335, 2.13, 0.142, 0.657, steel)
      k.box(1.065 * side, 0.429, -0.335, 2.13, 0.579, 0.67, ash)
      k.box(1.065 * side, 0.715, -0.339, 2.13, 0.03, 0.716, oak)
      k.box(0.685 * side, 0.898, -0.125, 1.37, 0.339, 0.25, ash)
      k.box(0.685 * side, 1.083, -0.13, 1.37, 0.034, 0.302, oak)
      for (const x of [2.118, 1.382]) k.box(side * x, 1.126, -0.064, 0.019, 0.798, 0.025, steel)
      const mid = 1.75 * side
      quad(k, mid - 0.358, mid + 0.358, 0.73, 1.52, -0.064, 'plateGlass:#9faead')
      k.box(mid, 0.825, -0.343, 0.044, 0.199, 0.051, iron)
      k.box(mid, 1.047, -0.343, 0.486, 0.312, 0.046, iron)
      k.box(1.609 * side, 0.805, 0.003, 0.212, 0.159, 0.022, paper, -0.21)
      const notice = 1.212 * side
      quad(k, notice - 0.094, notice + 0.094, 0.78, 1.019, 0.008, blue)
      quad(k, notice - 0.079, notice + 0.079, 0.892, 0.998, 0.014, paper)
    })
  }
  // Blue vase and desk bell. The flowers and temporary notices change.
  k.cyl(0.64, 1.158, -0.752, 0.105, 0.065, 0.116, '#518e98', 9)
  k.cyl(0.64, 1.263, -0.752, 0.059, 0.105, 0.096, '#579ba6', 9)
  for (let i = 0; i < 14; i++) {
    const x = 0.64 + 0.157 * Math.sin(i * 2.4),
      z = -0.752 + 0.121 * Math.cos(i * 2.4),
      y = 1.47 + 0.061 * Math.sin(i * 1.78)
    k.rod(0.64, 1.285, -0.752, x, y, z, 0.007, '#537239', 4)
    k.tri([x, y, z], [x - 0.054, y - 0.041, z + 0.021], [x + 0.039, y - 0.104, z - 0.048], '#4d7839')
    k.cyl(x, y, z, 0.031, 0.013, 0.047, ['#b46b88', '#dbcab1', '#99a85f'][i % 3], 5)
  }
  k.at(0.91, 1.099, -0.431, 2.016, () => {
    k.box(0, 0.02, 0, 0.218, 0.04, 0.137, steel)
    k.box(0, 0.198, -0.017, 0.204, 0.363, 0.042, paper, -0.078)
    for (const [i, colour] of [blue, '#44847f', '#9c5b66'].entries()) {
      k.box(0, 0.104 + i * 0.099, 0.013, 0.191, 0.043, 0.013, colour)
      k.box(0.043, 0.062 + i * 0.099, 0.011, 0.094, 0.023, 0.018, iron)
    }
  })
  k.cyl(0.178, 1.112, -1.056, 0.049, 0.066, 0.024, iron, 9)
  k.cyl(0.178, 1.167, -1.056, 0.017, 0.027, 0.092, 'metal:#9a7840', 7)
}

// The oxidised steel screen is seen from the side and the front through
// the inner door. Indicate the diamond mesh with thin diagonal strips.
function liftScreen(k: Kit) {
  const metal = 'metal:#e2decd'
  k.box(0, 2.01, 0, 2.02, 4.02, 2.02, '#8b897f')
  for (const a of [0, -Math.PI / 2])
    k.at(0, 0, 0, a, () => {
      for (const m of [-1, 1]) {
        k.box(m * 1.012, 2, 1.029, 0.08, 4, 0.08, metal)
        k.box(m * 0.671, 2, 1.032, 0.036, 4, 0.052, metal)
        for (let i = 1; i < 48; i++) {
          const t = i / 8,
            y = Math.max(0, t - 2),
            top = Math.min(t, 4)
          const p = (h: number, x: number): P3 => [m * (t - 1 - h) + x, h, 1.017]
          k.tri(p(y, 0), p(y, 0.011), p(top, 0), '#c9c6b8')
          k.tri(p(top, 0), p(y, 0.011), p(top, 0.011), '#c9c6b8')
        }
      }
      for (const y of [0.03, 0.356, 1.976, 2.272, 2.362, 3.84]) k.box(0, y, 1.039, 2.018, 0.053, 0.086, metal)
    })
  // Poster on the west screen. The original artwork is omitted.
  k.at(-1.094, 1.496, 0, -Math.PI / 2, () => {
    k.box(0, 0, 0, 1.245, 0.902, 0.024, '#423e43')
    for (const s of [-1, 1]) k.box(0, -0.141 * s, 0.014, 1.144, 0.022, 0.013, '#95785e', 0, 0, s * 0.381)
  })
  k.box(0, 1.092, -1.044, 1.116, 2.184, 0.081, paper)
  for (const x of [-0.201, 0.201]) k.box(x, 1.018, -1.092, 0.396, 2.014, 0.025, '#c4c2b6')
}

function rugs(k: Kit) {
  for (const [x, z, turn] of [
    [1.133, -5.77, 0],
    [-1.367, -8.57, Math.PI / 2],
  ])
    k.at(x, 0, z, turn, () => {
      const indigo = '#412e35'
      k.box(0, 0.005, 0, 1.633, 0.01, 1.991, '#823e30')
      k.box(0, 0.011, 0, 1.556, 0.007, 1.921, indigo)
      k.box(0, 0.016, 0, 1.362, 0.006, 1.726, '#8d4939')
      for (const m of [-1, 1]) {
        for (let i = -5; i <= 5; i++)
          k.box(m * 0.731, 0.016, i * 0.157, 0.057, 0.005, 0.077, '#b0835b', 0, Math.PI / 4)
        for (let i = -4; i <= 4; i++)
          k.box(i * 0.157, 0.016, m * 0.911, 0.071, 0.005, 0.056, '#b0835b', 0, Math.PI / 4)
      }
      for (const j of [-1, 0, 1])
        for (const i of [-1, 0, 1])
          k.box(i * 0.385, 0.02, j * 0.51, 0.171, 0.005, 0.171, indigo, 0, Math.PI / 4)
    })
}

function office(k: Kit) {
  // Splayed timber partition behind the counter, with translucent panels
  // and a low shelf of files on the office side.
  k.at(-2.56, 0, -5.438, 2.436, () => {
    k.box(0, 1.557, -1.381, 4.824, 3.123, 0.141, '#aaa497')
    for (const x of [-2.364, -1.617, -0.922, -0.283, 0.601, 1.333, 2.357])
      k.box(x, 1.5, 0, 0.043, 3, 0.093, ash)
    for (const y of [0.054, 1.957, 2.199, 2.732]) k.box(0, y, 0, 4.756, 0.045, 0.093, ash)
    k.box(0, 2.889, 0, 4.766, 0.284, 0.109, paper)
    quad(k, -2.352, -0.924, 0.056, 1.93, 0, 'plateGlass:#bec5c4')
    // Door behind the vase and shelving beside the glazing on the right.
    k.box(0.172, 1.012, -1.279, 0.939, 2.024, 0.081, ash)
    k.box(0.172, 1.342, -1.23, 0.777, 1.176, 0.026, 'glass:#7f8b8a')
    k.box(0.519, 1.024, -1.181, 0.138, 0.039, 0.081, steel)
    k.box(1.123, 0.858, -1.121, 0.783, 1.716, 0.331, '#7d664b')
    for (let i = 0; i < 7; i++) {
      k.box(0.842 + i * 0.091, 1.452, -0.941, 0.086, 0.258, 0.167, i % 2 ? blue : paper)
      k.box(0.842 + i * 0.091, 1.357, -0.852, 0.052, 0.046, 0.014, ash)
    }
    k.box(1.113, 1.309, -0.901, 0.758, 0.028, 0.133, ash)
    k.box(-0.842, 0.927, 0.282, 1.181, 1.86, 0.492, '#644d3b')
    for (const y of [1.218, 1.477, 1.736]) {
      k.box(-0.842, y, 0.536, 1.15, 0.034, 0.108, ash)
      for (const [j, tint] of ['#708787', '#595454', '#c3b694'].entries())
        k.box(-1.248 + j * 0.389, y + 0.111, 0.541, 0.282, 0.186, 0.082, tint)
    }
  })
}

// Only the part of the common room on the sight line from the entrance.
// The red mezzanine has a broad timber lip and a pale metal balustrade.
function common(k: Kit) {
  k.box(0, -0.056, -10.749, 14.461, 0.112, 13.563, '#c9bba0')
  k.box(0, 4.27, -10.749, 14.461, 0.162, 13.563, '#e6dccb')
  // The manual door at the far right leads to the north vestibule.
  k.box(-0.991, 2.122, -17.52, 12.481, 4.244, 0.13, paper)
  k.box(6.907, 2.122, -17.52, 0.652, 4.244, 0.13, paper)
  k.box(5.915, 3.268, -17.52, 1.336, 1.952, 0.13, paper)
  for (const m of [-1, 1]) k.box(m * 7.201, 2.122, -10.749, 0.128, 4.244, 13.569, paper)
  k.box(0, 2.114, -14.541, 9.411, 0.174, 5.912, ash)
  k.box(0, 2.208, -14.541, 9.36, 0.023, 5.862, '#7e3033')
  for (const x of [-4.421, 4.421]) k.cyl(x, 1.037, -11.786, 0.112, 0.112, 2.094, 'render:#eee4cb', 9)
  for (const h of [2.406, 2.642, 2.877, 3.119])
    k.box(0, h, -11.625, 9.334, h > 3 ? 0.077 : 0.027, 0.053, h > 3 ? oak : paper)
  for (let i = -3; i <= 3; i++) k.box(i * 1.529, 2.663, -11.625, 0.034, 0.944, 0.037, white)
  k.box(0, 1.342, -17.427, 3.643, 1.214, 0.089, ash)
  k.box(0, 1.342, -17.372, 3.524, 1.111, 0.025, '#283936')
  // Two rows of low chairs in dark fabric with contrasting backs.
  for (const m of [-1, 1])
    for (let i = -1; i <= 1; i++) {
      const x = -1.531 + i * 0.687
      k.box(x, 0.231, -10.891 + m * 0.957, 0.677, 0.428, 0.661, iron)
      k.box(x, 0.671, -10.891 + m * 1.122, 0.534, 0.458, 0.136, i === m ? '#b5b8b6' : '#1f665f')
    }
  k.box(-1.531, 0.437, -10.891, 1.983, 0.076, 0.815, oak)
  for (const x of [-2.207, -0.854]) k.box(x, 0.201, -10.891, 0.052, 0.402, 0.653, ash)
}

export function newtonAtrium(k: Kit) {
  k.at(0, 0, outer, 0, () => screen(k, true))
  k.at(0, 0, inner, 0, () => screen(k, false))
  k.at(0, 0, outer, 0, () => newtonTiles(k, 5.457, outer - inner))
  k.box(0, ceiling + 0.059, -3.386, 5.469, 0.122, 2.92, paper)
  for (const x of [-2.755, 2.755]) k.box(x, 1.522, -2.981, 0.096, 3.055, 2.12, paper)
  k.box(-0.744, 1.514, -2.986, 0.066, 3.024, 2.119, ash)
  k.box(-1.741, 1.506, inner, 1.964, 3.036, 0.102, '#96958e')
  k.box(-1.688, 0.823, -3.217, 1.886, 0.083, 0.569, oak)
  for (const x of [-2.467, -0.924]) k.box(x, 0.398, -3.217, 0.059, 0.796, 0.56, ash)
  k.box(-1.819, 1.081, -3.266, 0.576, 0.342, 0.049, iron)
  k.box(-1.819, 0.904, -3.253, 0.042, 0.169, 0.052, steel)
  k.cyl(0.584, 0.473, -3.71, 0.038, 0.038, 0.947, steel, 8)
  k.box(0.594, 0.951, -3.665, 0.082, 0.124, 0.063, white)
  k.at(2.309, 0, -3.544, 0, () => planter(k))
  // The common room rises above the lower ceiling of the entrance area.
  common(k)
  k.box(-3.72, 3.169, -5.965, 5.906, 0.301, 4.082, paper)
  k.box(4.868, 1.501, inner, 4.382, 3.163, 0.118, paper)
  k.box(-4.929, 1.501, inner, 4.428, 3.163, 0.118, paper)
  for (const [x, z] of [
    [-0.973, -4.148],
    [-3.558, -6.878],
    [1.671, -8.664],
    [2.181, -6.79],
  ])
    k.cyl(x, 2.013, z, 0.111, 0.111, 4.031, 'render:#eee4cb', 10)
  for (const [x, z] of [
    [0.4, -2.857],
    [1.677, -3.206],
    [-2.797, -5.778],
    [-3.549, -7.793],
  ])
    k.cyl(x, 3.017, z, 0.097, 0.098, 0.027, 'light:#feefc5', 8)
  k.at(-1.33, 0, -6.21, 0, () => reception(k))
  office(k)
  rugs(k)
  k.at(3.364, 0, -7.854, 0, () => liftScreen(k))
}
