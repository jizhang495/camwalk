import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'
import {
  ashlar,
  battlement,
  coping,
  drain,
  gault,
  hood,
  iron,
  joinery,
  lancet,
  lights,
  newCourtBay,
  newCourtCourses,
  pinnacle,
  portal,
  stack,
  weathered,
} from './corpusCourts'

const stock = 'stock:#c2b4a0'
const glass = 'glass:#474748'
const frame = '#54473b'
const slate = 'slate:#90949b'
const bay: Vec2[] = [
  [82.75, 137.53],
  [82.91, 138.32],
  [83.84, 139.06],
  [86.08, 138.63],
  [86.43, 137.81],
  [86.26, 136.92],
]

// The measured 6.7 m eaves are at the service wing. The Lodge itself
// reaches the same parapet as A staircase across the Chapel entrance.
function upperWall(k: Kit, w: number, tint: string) {
  k.box(0, 7.534, -0.397, w, 1.932, 0.836, tint)
}

function newCourt(k: Kit, w: number, north: boolean) {
  k.box(0, 3.287, 0.001, w, 6.786, 0.077, ashlar)
  upperWall(k, w, ashlar)
  newCourtCourses(k, w, north ? w / 2 : -w / 2)
  if (north) {
    for (const u of [-4.049, 0.913]) newCourtBay(k, u)
    for (const u of [-1.58, 3.544]) pinnacle(k, u)
    drain(k, -5.663, 7.881)
    stack(k, 2.629, -2.45, 8.687, 10.473, 0.826, coping)
  } else {
    newCourtBay(k, 1.196)
    pinnacle(k, -1.112)
    drain(k, -0.562, 7.864)
    stack(k, -0.509, -2.394, 8.655, 10.324, 0.696, coping)
    // The vine grows from the jamb towards the string course and across
    // the outside bay. Leave the stair door and ground lights visible.
    if (k.scope === 'district')
      wallIvy(
        k,
        7578,
        [
          [-2.145, 0.37],
          [-1.776, 0.397],
          [-1.348, 2.474],
          [1.155, 3.205],
          [2.254, 3.009],
          [2.817, 0.485],
          [3.195, 0.122],
          [3.203, 3.944],
          [-2.354, 3.882],
        ],
        '#58713b',
        { each: 1, size: 0.567, out: () => 0.039 }
      )
  }
}

function orielFace(k: Kit, w: number, n: number) {
  // Stone sill, tall casements and carved panels at the parapet.
  k.box(0, 2.196, -0.048, w + 0.017, 4.491, 0.158, weathered)
  if (n) {
    k.box(0, 2.213, 0.043, w - 0.072, 3.022, 0.048, glass)
    for (let i = 0; i <= n; i++)
      k.box(w * (i / n - 0.5), 2.203, 0.061, 0.074, 3.181, 0.095, i === 0 || i === n ? ashlar : frame)
    k.box(0, 2.413, 0.078, w, 0.072, 0.05, ashlar)
  }
  for (const y of [0.624, 3.831, 4.466]) k.box(0, y, 0.04, w + 0.071, 0.138, 0.173, coping)
  const width = w / Math.max(n, 1)
  for (let i = 0; i < n; i++) {
    const u = w * ((i + 0.5) / n - 0.5)
    k.box(u, 4.165, 0.05, width - 0.079, 0.438, 0.077, ashlar)
    k.tri([u - 0.146, 4.269, 0.092], [u, 3.969, 0.092], [u + 0.146, 4.269, 0.092], weathered)
  }
}

function centralBay(k: Kit) {
  // The mapped projection stops at the parapet above the ground floor.
  for (let i = 1; i < bay.length; i++) {
    const [x, z] = bay[i - 1],
      [a, b] = bay[i]
    k.at((x + a) / 2, 0, (z + b) / 2, Math.atan2(z - b, a - x), () =>
      orielFace(k, Math.hypot(x - a, z - b), [0, 0, 1, 3, 1, 0][i])
    )
    k.tri([84.562, 4.402, 137.479], [x, 4.402, z], [a, 4.402, b], slate)
  }
  k.tri([84.562, 4.402, 137.479], [86.26, 4.402, 136.92], [82.75, 4.402, 137.53], slate)
  k.at(84.505, 0, 137.225, 0.17208, () => {
    upperWall(k, 3.562, stock)
    battlement(k, 0, 8.5, 3.558, stock, 3)
    lights(k, 0, 4.983, 1.908, 1.846, 3, ashlar, glass)
    hood(k, 0, 6.953, 1.905)
  })
}

function garden(k: Kit, w: number, west: boolean) {
  upperWall(k, w, stock)
  battlement(k, 0, 8.5, w, stock)
  const oriel = west ? -2.682 : 1.496
  const casement = west ? 1.871 : -2.182
  k.box(0, 4.174, 0.03, w, 0.107, 0.155, weathered)
  k.at(oriel, 0, 0.1, 0, () => orielFace(k, 2.033, 3))
  for (const s of [-1, 1]) k.at(oriel + s * 1.292, 0, 0.048, s * 0.184, () => orielFace(k, 0.565, 1))
  lights(k, oriel, 4.991, 1.961, 1.784, 3, ashlar, glass)
  hood(k, oriel, 6.904, 1.961)
  lights(k, casement, 0.643, 1.289, 2.862, 2, weathered, glass, 2.398)
  lights(k, casement, 4.998, 1.354, 1.786, 2, ashlar, glass)
  hood(k, casement, 6.913, 1.354)
  drain(k, west ? 0.305 : -0.839, 8.004)
  if (k.scope === 'district') {
    const x = west ? -0.358 : -0.572
    wallIvy(
      k,
      west ? 571 : 577,
      [
        [x - 0.411, 0.238],
        [x + 0.342, 0.093],
        [x + 0.649, 1.989],
        [x + 0.49, 3.944],
        [x - 0.59, 4.053],
        [x - 0.683, 1.354],
      ],
      '#687d3e',
      { size: 0.521, each: 1 }
    )
  }
}

function turret(k: Kit, x: number, z: number, checked: boolean) {
  const r = checked ? 0.529 : 0.481
  k.at(x, 0, z, 0.176, () => {
    k.cyl(0, 7.839, 0, r, r, 7.412, checked ? stock : ashlar, 8, 0, Math.PI / 8)
    for (const y of [4.213, 8.194, 10.891, 11.473])
      k.cyl(0, y, 0, r + 0.076, r + 0.083, 0.148, weathered, 8, 0, Math.PI / 8)
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, (i * Math.PI) / 4, () => {
        if (checked && (i < 4 || i === 7)) k.box(0, 7.581, r * 0.932, 0.205, 6.587, 0.034, coping)
        k.box(0, 11.686, r * 0.858, 0.218, 0.393, 0.163, coping)
      })
  })
}

// Plainer gault outbuildings, alongside Free School Lane, enclosing the
// garden on the east. Keep their lower roof separate from the main block.
function lane(k: Kit, w: number) {
  const door = -6.597
  k.box(0, 6.592, 0.045, w, 0.178, 0.18, iron)
  portal(k, door, 1.181, 2.495, 'board', weathered)
  for (const u of [-6.612, -3.062, 0.495, 4.026, 7.006]) {
    if (u !== -6.612) {
      lights(k, u, 0.962, 1.017, 1.426, 2, joinery, 'glass:#51545b', 1.677)
      k.box(u, 2.55, 0.038, 1.36, 0.244, 0.117, gault)
    }
    lights(k, u, 4.194, 1.014, 1.455, 2, joinery, 'glass:#5b5b5d', 4.905)
    k.box(u, 5.812, 0.038, 1.376, 0.23, 0.117, gault)
  }
  for (const u of [-8.143, 2.482, 8.193]) drain(k, u, 6.526)
  stack(k, 0.667, -3.874, 7.011, 8.633, 1.147, stock)
}

function serviceGarden(k: Kit, w: number) {
  const door = -6.17
  k.box(0, 6.599, 0.034, w, 0.176, 0.206, iron)
  lancet(k, door, 0.155, 1.427, 2.869, 2, 'glass:#514e4a', joinery)
  k.box(door, 1.222, 0.125, 1.427, 0.056, 0.071, joinery)
  for (const u of [-6.07, -2.764, 0.619, 4.112, 6.527]) {
    lights(k, u, 4.047, 1.204, 1.443, 2, joinery, 'glass:#56555a', 4.883)
    if (u > -5) lights(k, u, 1.091, 1.193, 1.598, 2, joinery, glass, 1.996)
  }
  drain(k, -4.464, 6.504)
  drain(k, 5.354, 6.504)
}

export default {
  id: 'r2007578',
  name: 'Lodge wing on New Court at Corpus Christi',
  view: [50.807, 130.996, 70.938, 127.127, 5.481],
  wall: stock,
  roof: slate,
  shell(b) {
    // Preserve the court hole. Resolve just the central bay below the roof.
    return { ...b, points: b.points.filter(([x, z]) => !(x > 82.75 && x < 86.46 && z > 137.65)) }
  },
  facade(k, { x, z, w }) {
    if (x < 72.2 && z < 135) newCourt(k, w, z < 130)
    else if (x < 71 && z < 138) {
      upperWall(k, w, ashlar)
      k.box(0, 3.277, 0.007, w, 6.82, 0.075, ashlar)
      newCourtCourses(k, w, 0)
      portal(k, 0, 1.409, 2.978)
      lancet(k, 0, 4.202, 1.516, 2.878, 2)
    } else if (x < 74 && z > 138) {
      upperWall(k, w, stock)
      battlement(k, 0, 8.5, w, stock)
      if (x > 70 && w > 2.8) {
        lights(k, 0, 0.648, 1.357, 2.932, 2, weathered, glass, 2.364)
        lights(k, 0, 4.959, 1.361, 1.845, 2, ashlar, glass)
        hood(k, 0, 6.923, 1.361)
      }
    } else if (x > 105) lane(k, w)
    else if (x > 98 && z > 130) serviceGarden(k, w)
    else if (x > 96) {
      if (w > 5) {
        lights(k, -1.236, 1.047, 1.02, 1.464, 2, joinery, glass, 1.724)
        lights(k, 1.592, 4.12, 1.037, 1.367, 2, joinery, glass, 4.822)
        if (z > 118) portal(k, 1.367, 1.147, 2.414, 'board', weathered)
      }
    } else if (z > 120 && z < 130 && x < 83) {
      upperWall(k, w, stock)
      lights(k, 0, 1.202, 1.122, 1.574, 2, joinery, glass)
      lights(k, 0, 4.998, 1.237, 1.703, 2, joinery, glass)
    } else if (x > 85 && x < 94 && z < 125) {
      upperWall(k, w, stock)
      lights(k, 0, 1.246, 1.181, 1.744, 2, joinery, glass)
      lights(k, 0, 4.977, 1.243, 1.714, 2, joinery, glass)
    }
    return true
  },
  extra(k) {
    // The door is on a vertex, between two slightly different bearings.
    k.at(71.47, 0, 129.96, -1.406, () => newCourtBay(k, 0, true))
    k.at(77.585, 0, 138.475, 0.18096, () => garden(k, 10.501, true))
    k.at(89.845, 0, 136.24, 0.18745, () => garden(k, 7.298, false))
    centralBay(k)
    turret(k, 70.086, 141.415, false)
    turret(k, 93.081, 135.243, true)
    k.at(81.755, 0, 133.969, 0.179, () => {
      stack(k, -1.465, 0, 8.81, 10.686, 0.809, coping)
      stack(k, 5.305, 0, 8.787, 10.855, 0.976, coping)
    })
  },
} satisfies BuildingDetail
