import type { Kit } from '../kit'
import { block, plate, reveal, type Pt } from '../regional/bodleyMasonry'
import { coat, flat, sheet } from '../regional/homeFinish'
import { along, cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Church hall across the footway from w136405618. The polling-station
// photograph faces this long wall. REACH Ely shows the garden return.
// https://www.cambridge.gov.uk/media/udedrovj/good-shepherd-church-hall-01-720.jpg
const stock = 'stock:#fff3d4:#cab79b:0.46'
const paint = 'enamel:#602c25'
const felt = 'metal:#594f4c'
const sill = 'stock:#dbc7a4:#a28462:0.7'
const slate = coat('slate:#594e4b')
const pane = 'plateGlass:#859696'
const frame = 'enamel:#49251c'
const depth = 13.41,
  wing = 4.23,
  parapet = 3.034
const rect = (l: number, r: number, a: number, b: number): Pt[] => [
  [l, a],
  [r, a],
  [r, b],
  [l, b],
]

function casement(k: Kit, hole: Pt[], curtain = false) {
  const [[l, a], , [r, b]] = hole
  reveal(k, hole, hole, 0, 0.207, sill)
  sheet(k, l, r, a, b, -0.208, pane)
  block(k, (l + r) / 2, a - 0.062, a, r - l + 0.067, -0.213, 0.056, sill)
  for (const x of [l, r - 0.059]) {
    sheet(k, x, x + 0.059, a, b, -0.174, frame)
    if (curtain) sheet(k, x - 0.087, x + 0.154, a - 0.039, b + 0.036, -0.344, '#c2b9a4')
  }
  for (const y of [a, b - 0.073]) k.box((l + r) / 2, y + 0.036, -0.178, r - l, 0.073, 0.079, paint)
  if (r - l > 1.1) sheet(k, (l + r) / 2 - 0.021, (l + r) / 2 + 0.021, a, b, -0.166, paint)
}

function door(k: Kit, hole: Pt[], recess: number) {
  const [[l, a], , [r, b]] = hole
  reveal(k, hole, hole, 0, recess, stock)
  sheet(k, l, r, a, b, -recess, frame)
  sheet(k, l + 0.058, r - 0.058, a + 0.041, b - 0.069, -recess + 0.01, paint)
  sheet(k, l + 0.111, l + 0.167, 0.91, 1.148, -recess + 0.024, 'metal:#a49c87')
  k.box(l + 0.199, 1.068, -recess + 0.06, 0.162, 0.032, 0.086, 'metal:#c7bca1')
  k.box((l + r) / 2, 0.018, 0.044 - recess / 2, r - l, 0.102, recess + 0.132, 'honedStone:#938675')
}

function court(k: Kit, w: number) {
  const office = rect(1.573, 2.693, 1.218, 2.129),
    side = rect(3.313, 4.158, 0.062, 2.133)
  const windows = [5.42, 7.79, 9.32].map((x) => rect(x - 0.408, x + 0.408, 1.169, 2.085))
  const entrance = rect(10.582, 11.992, 0.044, 2.147)
  plate(k, rect(0, wing, -0.347, 2.708), [office, side], 0, stock)
  casement(k, office, true)
  door(k, side, 0.093)
  plate(k, rect(wing, w, -0.347, parapet), [...windows, entrance], 0, stock)
  for (const hole of windows) casement(k, hole)
  door(k, entrance, 0.693)
  for (const x of [6.198, 10.204]) {
    k.box(x, 2.347, 0.059, 0.278, 0.317, 0.128, 'enamel:#dfd9cf')
    sheet(k, x - 0.101, x + 0.101, 2.211, 2.44, 0.127, '#aaa79b')
  }
  k.box(12.42, 1.582, 0.035, 0.412, 0.31, 0.081, frame)
  sheet(k, 12.241, 12.597, 1.472, 1.69, 0.079, '#f2edda')
  for (const x of [0.943, 2.941]) {
    k.box(x, 0.294, 0.115, 0.449, 0.493, 0.234, 'enamel:#a53f38')
    for (const side of [-1, 1]) k.box(x + side * 0.2, 0.104, 0.069, 0.049, 0.417, 0.048, 'enamel:#813531')
    sheet(k, x - 0.19, x + 0.19, 0.133, 0.457, 0.235, '#853029')
  }
  k.box((wing + w) / 2, parapet, 0.011, w - wing, 0.077, 0.092, felt)
  k.box(13.307, 1.34, 0.087, 0.092, 2.983, 0.094, felt)
}

function roof(k: Kit, w: number) {
  const eave = 2.731,
    peak = 3.776,
    l = -0.181,
    r = wing + 0.13,
    front = 0.225,
    back = -depth - 0.132
  const ridge = wing / 2
  // Slates run up a hip at the end of the low wing. The taller hall
  // behind it has a shallow flat roof with a strip of high windows.
  cover(
    k,
    [
      [l, eave, front],
      [r, eave, front],
      [ridge, peak, -2.21],
    ],
    slate
  )
  for (const x of [l, r]) {
    cover(
      k,
      [
        [x, eave, front],
        [x, eave, back],
        [ridge, peak, back],
        [ridge, peak, -2.21],
      ],
      slate
    )
    k.box(x, eave - 0.082, -depth / 2, 0.134, 0.171, depth + 0.4, felt)
    strip(k, [x, eave, front], [ridge, peak, -2.21], 0.076, 0.125, felt)
  }
  k.box(ridge, eave - 0.076, 0.162, r - l, 0.154, 0.132, felt)
  k.box(ridge, peak, -7.879, 0.117, 0.09, 11.39, felt)
  k.box(0.044, 1.252, 0.046, 0.087, 2.732, 0.084, felt)
  k.box(wing - 0.048, 2.869, -depth / 2, 0.096, 0.349, depth, stock)
  k.box((wing + w) / 2, parapet - 0.094, -depth / 2, w - wing, 0.158, depth, '#605755')
  const a = 2.709,
    b = 13.922,
    high = 4.332,
    wall = -2.547
  k.at(0, 0, wall, 0, () => {
    sheet(k, a, b, 2.934, high, 0, frame)
    for (let i = 0; i < 11; i++) {
      const x = a + ((b - a) * i) / 11
      sheet(k, x + 0.045, x + 0.959, 3.239, 3.679, 0.009, 'glass:#95a39d')
    }
    for (let i = 0; i < 3; i++)
      block(
        k,
        (a + b) / 2,
        3.748 + i * 0.197,
        3.932 + i * 0.197,
        b - a,
        -0.013,
        0.045 + i * 0.004,
        i % 2 ? '#55423d' : '#604f48'
      )
  })
  for (const x of [a, b]) k.box(x, 3.592, (wall - depth) / 2, 0.167, 1.476, depth + wall, stock)
  k.box((a + b) / 2, high + 0.035, (wall - depth) / 2, b - a + 0.239, 0.107, depth + wall + 0.198, felt)
}

function hall(k: Kit, w: number) {
  cover(
    k,
    [
      [0, 0.084, 0],
      [w, 0.084, 0],
      [w, 0.084, -depth],
      [0, 0.084, -depth],
    ],
    flat('#ad8260')
  )
  // The photographs show folding tables and green internal doors.
  // Keep the window bays clear and close the service wing behind them.
  sheet(k, 0, w, 0.083, 3.021, -10.881, '#cbbfa0')
  for (const x of [5.572, 8.942]) {
    sheet(k, x, x + 1.772, 0.083, 2.24, -10.859, '#4d6a5a')
    sheet(k, x + 0.866, x + 0.902, 0.083, 2.24, -10.854, '#364b3f')
    k.box(x + 0.876, 1.126, -10.823, 0.192, 0.066, 0.076, 'metal:#a8a28a')
  }
  for (const x of [wing, 13.612]) {
    k.box(x, 1.474, -5.463, 0.119, 2.888, 10.846, 'render:#817b6d')
    k.box(x, 0.198, -5.463, 0.143, 0.192, 10.85, '#7f5f45')
  }
  for (const x of [5.981, 9.145])
    for (const z of [-3.027, -6.408]) {
      k.box(x, 0.84, z, 1.783, 0.049, 0.768, '#d1bb99')
      for (const u of [-0.68, 0.68])
        for (const v of [-0.293, 0.293]) k.box(x + u, 0.45, z + v, 0.042, 0.764, 0.043, 'metal:#5a5650')
    }
  for (const z of [-2.012, -5.51, -8.919]) k.box(7.327, 2.829, z, 1.428, 0.054, 0.209, 'light:#f4e9cd')
}

export default {
  id: 'w136405611',
  name: 'Good Shepherd Church Hall',
  partOf: 'w136405618',
  view: [596.96, -2396.56, 613.75, -2397.21, 1.52],
  wall: stock,
  roof: slate.tint,
  eaves: parapet,
  roofRise: 1.35,
  mass(k, site) {
    along(k, site.points[3], site.points[0], (w) => {
      court(k, w)
      k.at(0, 0, -depth, -Math.PI / 2, () => sheet(k, 0, depth, -0.37, 2.738, 0, stock))
      k.at(w, 0, 0, Math.PI / 2, () => {
        const windows = [2.754, 5.241, 7.719, 10.163].map((x) => rect(x - 0.612, x + 0.612, 1.079, 2.134))
        plate(k, rect(0, depth, -0.37, parapet), windows, 0, stock)
        for (const hole of windows) casement(k, hole, true)
        k.box(depth / 2, parapet, 0, depth, 0.083, 0.104, felt)
      })
      k.at(w, 0, -depth, Math.PI, () => {
        plate(
          k,
          [
            [0, -0.37],
            [w, -0.37],
            [w, 2.73],
            [w - wing / 2, 3.773],
            [w - 2.61, 3.512],
            [w - 2.61, 4.322],
            [w - 14.015, 4.322],
            [w - 14.015, parapet],
            [0, parapet],
          ],
          [],
          0,
          stock
        )
      })
      roof(k, w)
      hall(k, w)
    })
    return true
  },
} satisfies BuildingDetail
