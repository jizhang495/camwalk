import type { Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import { rooflight } from '../defrevilleParts'
import type { Place } from '../placePainters'
import { along, gravelUV, hedge, pave, pitched, sheet, shrub } from '../placeParts'
import { borders, front, lane, mews, planting, rows, street } from './plans/peterhouseMews'

// Peterhouse Mews, Chesterton. The August 2026 photograph on the
// lane gives the spacing of the sets of three doors. The views from
// the High Street and No. 7 show how the two terraces meet.
const brick = 'stock:#fff7da:#b8a48f:0.42'
const red = 'stock:#bd6641:#ae8f72:0.5'
const slate = 'slate:#606066'
const white = 'enamel:#eeede5'
const lead = 'metal:#696e73'
const iron = 'metal:#29292b'

function courses(k: Kit, w: number, h: number, passage = false) {
  if (passage) {
    panel(k, 0.842, 0.624, 0.007, 1.684, 0.074, red)
    panel(k, (w + 2.684) / 2, 0.624, 0.007, w - 2.684, 0.074, red)
  } else panel(k, w / 2, 0.624, 0.007, w, 0.074, red)
  for (const y of [2.256, 3.369, 4.861]) panel(k, w / 2, y, 0.007, w, 0.074, red)
  panel(k, w / 2, h - 0.208, 0.007, w, 0.081, red)
  for (let u = 0.063; u < w; u += 0.226) panel(k, u, h - 0.284, 0.012, 0.11, 0.075, red)
}

function casement(k: Kit, x: number, sill: number, width = 0.973, upper = false) {
  const height = upper ? 1.342 : 1.455,
    mid = sill + height / 2
  k.box(x, mid, 0.021, width, height, 0.065, white)
  windowGlass(k, x, mid, 0.057, width - 0.118, height - 0.121, x * 6.5 + sill, !upper)
  if (width > 0.728) k.box(x, mid, 0.077, 0.064, height - 0.044, 0.058, white)
  panel(k, x, mid + 0.019, 0.075, width - 0.07, 0.029, white)
  k.box(x, sill - 0.048, 0.06, width + 0.153, 0.097, 0.147, 'stone:#deded6')
  k.box(x, sill + height + 0.101, 0.022, width + 0.299, 0.193, 0.069, 'stone:#f3eee3')
}

function downpipe(k: Kit, x: number, h: number) {
  k.box(x, h / 2, 0.096, 0.087, h + 0.073, 0.099, iron)
  for (const y of [0.392, 2.375, 4.382]) k.box(x, y, 0.09, 0.12, 0.045, 0.15, iron)
}

function door(k: Kit, x: number, hood = false) {
  k.box(x, 1.162, 0.055, 0.963, 2.182, 0.106, white)
  panel(k, x, 1.153, 0.113, 0.845, 2.072, 'enamel:#dcdbd3')
  for (const sign of [-1, 1]) {
    const u = x + sign * 0.178
    panel(k, u, 1.599, 0.12, 0.263, 0.931, '#b7a66a')
    windowGlass(k, u, 1.599, 0.126, 0.214, 0.879, x * 2, true, 'glass:#423e3a')
    panel(k, u, 0.566, 0.12, 0.26, 0.612, white)
  }
  k.box(x, 1.017, 0.136, 0.297, 0.063, 0.047, 'metal:#8e8368')
  k.box(x - 0.368, 1.184, 0.138, 0.041, 0.129, 0.055, lead)
  k.box(x, 0.046, 0.151, 1.024, 0.125, 0.341, 'stone:#b6ada0')
  if (!hood) return
  for (const u of [x - 0.561, x + 0.561]) {
    k.box(u, 2.098, 0.11, 0.086, 0.35, 0.145, white)
    k.box(u, 2.117, 0.252, 0.083, 0.098, 0.334, white, -0.628)
  }
  k.box(x, 2.322, 0.309, 1.4, 0.113, 0.63, white)
  k.box(x, 2.409, 0.345, 1.483, 0.067, 0.703, white)
  k.box(x, 2.493, 0.38, 1.542, 0.104, 0.763, lead)
}

function dormer(k: Kit, x: number, h: number, pitch: number) {
  // Flat lead head and short side cheeks running into the slate.
  const front = 1.073,
    low = h + front * pitch,
    run = 1.422 / pitch
  k.box(x, low + 0.667, -front - run / 2, 1.672, 1.49, run, lead)
  k.box(x, low + 1.406, -front - run / 2, 1.751, 0.121, run + 0.136, lead)
  k.box(x, low + 0.654, -front + 0.021, 1.268, 1.194, 0.071, white)
  windowGlass(k, x, low + 0.65, -front + 0.063, 1.147, 1.072, x * 3)
  k.box(x, low + 0.65, -front + 0.079, 0.062, 1.112, 0.045, white)
  k.box(x, low + 0.779, -front + 0.081, 1.204, 0.056, 0.044, white)
  k.box(x, low + 0.038, -front + 0.072, 1.325, 0.082, 0.134, white)
}

function hood(k: Kit, a: number, b: number, flat = false) {
  const w = b - a,
    x = (a + b) / 2
  k.box(x, 2.371, 0.42, w, 0.136, 0.858, white)
  if (flat) {
    k.box(x, 2.489, 0.437, w + 0.09, 0.131, 0.906, lead)
    return
  }
  sheet(
    k,
    [
      [a, 2.475, 0.9],
      [b, 2.475, 0.9],
      [b, 3.094, -0.011],
      [a, 3.094, -0.011],
    ],
    slate
  )
  k.box(x, 2.437, 0.906, w, 0.071, 0.094, iron)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 - 0.037)
    sheet(
      k,
      [
        [u, 2.435, s > 0 ? 0.884 : 0],
        [u, 2.435, s > 0 ? 0 : 0.884],
        [u, 3.084, 0],
      ],
      white
    )
    k.box(u, 2.773, 0.437, 0.052, 0.094, 1.064, white, 0.597)
    k.box(u - s * 0.131, 2.096, 0.285, 0.067, 0.063, 0.647, white, -0.737)
  }
}

function streetRow(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = street
  k.at(x, 0, z, yaw, () => {
    const w = 22.407,
      h = 5.72,
      d = 9.617
    k.box(4.251, 2.496, -5, 8.534, 6.038, 10, brick)
    k.box(15.4625, 2.597, -d / 2, 13.889, 6.246, d, brick)
    k.at(4.254, 0, -5, 0, () =>
      pitched(k, {
        w: 4.264,
        d: 5,
        eaves: 5.515,
        ridge: 8.95,
        wall: brick,
        finish: slate,
        over: 0.13,
        verge: 0.046,
        trim: white,
      })
    )
    k.at(15.463, 0, -d / 2, 0, () =>
      pitched(k, {
        w: 6.944,
        d: d / 2,
        eaves: h,
        ridge: 10.04,
        wall: brick,
        finish: slate,
        over: 0.139,
        verge: 0.071,
        trim: white,
      })
    )
    courses(k, 8.514, 5.515)
    k.at(8.514, 0, 0, 0, () => courses(k, w - 8.514, h))
    for (const u of [1.207, 2.549, 6.57, 7.697, 9.886, 12.953, 15.413, 16.739, 18.742, 20.167]) {
      casement(k, u, 3.434, 0.939, true)
      if (u !== 12.953) casement(k, u, 0.704)
    }
    for (const u of [3.931, 5.012, 8.817, 12.663, 13.948, 21.693]) door(k, u, u === 21.693)
    for (const [a, b] of [
      [3.069, 5.83],
      [8.214, 9.388],
      [11.783, 14.625],
    ])
      hood(k, a, b, true)
    for (const u of [0.182, 8.254, 17.563, w - 0.132]) downpipe(k, u, u < 8.5 ? 5.357 : 5.59)
    dormer(k, 6.83, 5.515, 0.687)
    for (const u of [11.729, 16.108, 19.413]) dormer(k, u, h, (10.04 - h) / (d / 2))
    k.at(w, 0, 0, Math.PI / 2, () => {
      courses(k, d, h)
      for (const u of [0.137, d - 0.132]) downpipe(k, u, 5.418)
      casement(k, 4.573, 6.117, 0.617, true)
      casement(k, 4.782, 3.437, 0.622, true)
      k.box(5.532, 1.194, 0.038, 0.985, 2.091, 0.081, white)
      panel(k, 5.532, 1.164, 0.086, 0.844, 2.002, 'enamel:#d9d5c8')
      k.box(5.532, 2.336, 0.039, 1.222, 0.181, 0.119, 'stone:#f4eee0')
    })
    k.at(0, 0, -10, -Math.PI / 2, () => {
      courses(k, 10, 5.515)
      for (const u of [2.294, 6.733]) casement(k, u, 3.436, 0.93, true)
    })
    k.at(8.511, 0, -10, Math.PI, () => {
      for (const u of [1.084, 3.069, 5.597, 7.211]) {
        casement(k, u, 3.416, 1.113, true)
        casement(k, u, 0.842)
      }
    })
    k.at(w, 0, -d, Math.PI, () => {
      for (const u of [1.164, 2.631]) {
        casement(k, u, 3.422, 0.88, true)
        casement(k, u, 0.78, 0.89)
      }
      courses(k, 3.883, h)
    })
  })
}

function doors(k: Kit, start: number) {
  k.at(start, 0, 0, 0, () => {
    for (const u of [1.298, 4.508, 7.758]) casement(k, u, 3.425, 0.931, true)
    for (const u of [1.351, 7.864]) casement(k, u, 0.712)
    for (const u of [2.813, 5.064, 6.307]) door(k, u)
    k.box(3.96, 1.168, 0.043, 0.922, 2.203, 0.092, white)
    for (let j = -3; j <= 3; j++) panel(k, 3.96 + j * 0.124, 1.153, 0.095, 0.013, 2.142, '#bebaae')
    hood(k, 2.042, 7.011)
    downpipe(k, 0.047, 5.327)
    downpipe(k, 3.418, 2.401)
    dormer(k, 1.867, 5.473, 0.771)
    rooflight(k, 6.426, 7.598, 2.722, 0, Math.atan(0.771), 0.779, 0.993)
  })
}

function laneRow(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = mews
  k.at(x, 0, z, yaw, () => {
    const w = 34.281,
      d = 10.028,
      h = 5.473
    // Keep the covered passage at No. 7 recessed but private. Its
    // mapped building boundary still carries the collision surface.
    k.box(w / 2, 2.489, -(d + 1.842) / 2, w, 5.968, d - 1.842, brick)
    k.box(w / 2, 3.802, -0.921, w, 3.342, 1.842, brick)
    k.box(0.842, 0.816, -0.921, 1.684, 2.63, 1.842, brick)
    k.box((w + 2.684) / 2, 0.816, -0.921, w - 2.684, 2.63, 1.842, brick)
    panel(k, 2.184, 0.979, -1.829, 1.002, 2.287, '#312e2d')
    k.box(2.184, 2.113, 0.032, 1.072, 0.084, 0.074, 'stone:#e6e1d9')
    k.at((w - 4.172) / 2, 0, -d / 2, 0, () =>
      pitched(k, {
        w: (w + 4.172) / 2,
        d: d / 2,
        eaves: h,
        ridge: 9.339,
        wall: brick,
        finish: slate,
        over: 0.114,
        verge: 0.071,
        trim: white,
      })
    )
    courses(k, w, h, true)
    for (const u of [0.708, 1.976, 5.072, 6.396]) casement(k, u, 3.419, 0.894, true)
    for (const u of [0.706, 5.036, 6.408]) casement(k, u, 0.697, 0.905)
    door(k, 3.751, true)
    rooflight(k, 1.484, 7.578, 2.684, 0, Math.atan(0.771), 0.701, 0.98)
    dormer(k, 5.433, h, 0.771)
    for (const u of rows) doors(k, u)
    downpipe(k, w - 0.118, 5.332)
    k.at(w, 0, 0, Math.PI / 2, () => {
      courses(k, d, h)
      casement(k, d / 2, 3.431, 0.718, true)
      casement(k, d / 2, 6.239, 0.72, true)
    })
    k.at(w, 0, -d, Math.PI, () => {
      courses(k, w, h)
      for (let i = 0; i < 11; i++) {
        const u = (w * (i + 0.5)) / 11
        casement(k, u, 3.426, 1.101, true)
        casement(k, u, 0.718, 1.196)
        if (i % 3 === 1) rooflight(k, u, 7.576, 2.671, 0, Math.atan(0.771))
      }
    })
  })
}

function gardens(k: Kit) {
  // The larger entrance path runs past the walls to the continuous
  // pavement behind the High Street kerb. Allow the paving on the
  // side road to meet the gable with no extra wall on that edge.
  pave(
    k,
    [front(0, 1.339), front(20.572, 1.339), front(20.572, 3.753), front(0, 4.754)],
    -0.013,
    'asphalt:#817f7d'
  )
  for (const [a, b] of borders) {
    along(k, [front(a, 1.307), front(b, 1.307)], 2.163, (size) => {
      k.box(0, 0.168, 0, size, 0.602, 0.235, brick)
      for (const y of [0.11, 0.419]) k.box(0, y, 0, size, 0.093, 0.245, red)
      k.box(0, 0.501, 0, size + 0.004, 0.087, 0.289, red)
      for (let u = 0.081; u < size; u += 0.239) panel(k, u - size / 2, 0.335, 0.124, 0.113, 0.079, red)
    })
    hedge(k, [front(a + 0.103, 0.869), front(b - 0.099, 0.869)], 1.084, 0.599, '#44572c')
  }
  for (const [a, b] of [
    [3.154, 5.596],
    [8.354, 9.443],
    [12.048, 14.667],
    [20.556, 22.241],
  ])
    pave(k, [front(a, 0), front(b, 0), front(b, 1.377), front(a, 1.378)], -0.01, 'stone:#ada794')
}

function verge(k: Kit) {
  for (const [a, b] of planting) hedge(k, [lane(a, 1.097), lane(b, 1.097)], 0.842, 0.682, '#536531')
  for (const [u, v, h] of [
    [0.714, 0.583, 1.734],
    [1.232, 0.937, 0.899],
    [5.734, 1.569, 0.459],
    [8.241, 1.593, 0.571],
    [15.827, 1.697, 0.759],
    [17.413, 1.442, 0.562],
  ])
    shrub(k, ...lane(u, v), h, '#526638')
  pave(
    k,
    [lane(1.195, 0), lane(4.808, 0), lane(4.808, 2.008), lane(1.195, 2.038)],
    -0.014,
    'aggregate:#b89373',
    gravelUV
  )
  const paths = [2.189, 3.761, ...rows.flatMap((start) => [start + 2.83, start + 5.053, start + 6.331])]
  for (const u of paths) {
    const d = u > 27 ? 3.118 : 2.209 - u * 0.014
    pave(
      k,
      [lane(u - 0.432, 0), lane(u + 0.432, 0), lane(u + 0.432, d), lane(u - 0.432, d)],
      -0.007,
      'stone:#c5b18c'
    )
  }
}

export default {
  homes: {
    w135756171(k) {
      streetRow(k)
      laneRow(k)
    },
  },
  *paint(k) {
    gardens(k)
    yield
    verge(k)
  },
} satisfies Place
