import type { Kit } from '../kit'
import { opening, panel, sheet, stroke } from './botolphMasonry'
import {
  boards,
  clay,
  clipsham,
  course,
  eaves,
  fired,
  hip,
  downingRange,
  lead,
  lights,
  pediment,
  pilaster,
  plum,
  stair,
  steel,
  type Wall,
} from './downingLabs'
import type { BuildingDetail } from './types'

// The 1904 Botany School faces the museum quadrangle. Its tall basement
// windows, stairs and cornice give way to a four-storey range on the road.
const brown = 'brick:#adc3db'

function northDoor(wall: Wall, x: number) {
  const { k } = wall
  boards(wall, x, 1.87, 7, 3.53)
  const y = 4.62
  panel(k, x, 4.61, 0.033, 2.22, 2.17, 'stone:#b99e77')
  for (const [r, z, tint] of [
    [1.064, 0.066, '#75634e'],
    [0.987, 0.112, clipsham],
    [0.854, 0.134, '#796a58'],
    [0.765, 0.164, 'glass:#4b5457'],
  ] as const)
    k.cyl(x, y, z, r, r, 0.055, tint, 24, Math.PI / 2)
  for (let i = -2; i <= 2; i++) {
    const u = i * 0.29,
      length = Math.sqrt(0.761 ** 2 - u ** 2) * 2
    panel(k, x + u, y, 0.201, 0.028, length, steel)
    panel(k, x, y + u, 0.202, length, 0.028, steel)
  }
  for (const s of [-1, 1]) {
    k.box(x + s * 0.992, 4.58, 0.112, 0.168, 2.24, 0.191, clipsham)
    k.box(x + s * 0.93, y, 0.168, 0.389, 0.27, 0.182, clipsham)
    for (const v of [3.86, 5.38]) k.ball(x + s * 0.756, v, 0.152, 0.124, 0.137, 0.107, '#c6af90')
  }
  k.box(x, y - 0.96, 0.147, 0.292, 0.36, 0.242, clipsham)
  k.box(x, 5.767, 0.089, 2.432, 0.168, 0.248, clipsham)
}

function lamp(k: Kit, x: number) {
  k.box(x, 4.48, 0.274, 0.077, 0.093, 0.597, steel)
  k.cyl(x, 4.34, 0.522, 0.171, 0.135, 0.317, 'glass:#b1b6b4', 6)
  k.cyl(x, 4.55, 0.522, 0.078, 0.222, 0.131, steel, 6)
  k.cyl(x, 4.16, 0.522, 0.15, 0.15, 0.051, steel, 6)
}

function dormer(k: Kit, x: number, back = false) {
  const y = 17.1
  k.box(x, 16.31, -0.85, 1.93, 1.54, 1.781, lead)
  panel(k, x, 16.397, 0.069, 1.657, 1.326, 'glass:#788995', 0.94, 0.67)
  for (let i = 0; i < 8; i++) {
    const a = i / 4 - 1,
      b = a + 0.25,
      A = y + 0.389 * (1 - a * a),
      B = y + 0.389 * (1 - b * b)
    k.tri([x, y - 0.069, 0.063], [x + b * 0.832, B, 0.063], [x + a * 0.832, A, 0.063], 'glass:#788995')
    sheet(k, [x + a, A, 0.192], [x + b, B, 0.192], [x + b, B, -1.86], [x + a, A, -1.86], lead)
    stroke(k, x + a, A, x + b, B, 0.196, 0.177, lead)
  }
  panel(k, x, 16.57, 0.155, 0.071, 1.773, lead)
  if (back) k.box(x, 15.784, 0.062, 1.935, 0.393, 0.197, lead)
}

function court(wall: Wall, west: boolean) {
  const { k, w } = wall
  const end = w / 2
  const start = -w / 2
  course(wall, (end + start) / 2, end - start)
  if (west) panel(k, end - 1.97, 7.8, 0.012, 3.907, 15.6, brown)
  const door = west ? start + 1.972 : 7.523
  const step = west ? 3.53 : -3.215
  for (let i = 0; i < 6; i++) {
    const x = door + i * step
    if (i === 0) northDoor(wall, door)
    else lights(wall, x, 2.105, 1.74, 5.343, 3)
    lights(wall, x, 2.109, 6.361, 9.79, 3, 'hopper')
    lights(wall, x, 2.109, 11.629, 14.763, 3, 'hopper')
    if (i === 1 || i === 4) k.box(x - step * 0.498, 7.63, 0.076, 0.099, 15.41, 0.124, steel)
    if (i > 0 && i < 5) dormer(k, x)
    if (i === 1 || i === 4) {
      k.cyl(x, 9.164, 0.016, 0.238, 0.238, 0.08, '#d8c9b6', 10, Math.PI / 2)
      k.cyl(x, 9.164, 0.061, 0.184, 0.184, 0.03, '#46403a', 10, Math.PI / 2)
    }
  }
  if (west) {
    const width = 15.33
    // The wheelchair ramp runs parallel to the wall. Compress its
    // projecting width, retaining the brick cheek and black handrail.
    const a = door + 1.118
    k.tri([a, 0, 0.083], [a + width, 0, 0.083], [a, 1.084, 0.083], brown)
    stroke(k, a, 1.093, a + width, 0.064, 0.136, 0.093, clipsham)
    for (const h of [1.71, 1.994]) k.rod(a, h, 0.155, a + width, h - 1, 0.155, 0.024, steel)
    for (let i = 0; i <= 8; i++) k.box(a + (i * width) / 8, 1.533 - i / 8, 0.154, 0.049, 0.932, 0.053, steel)
  }
}

function centre(wall: Wall) {
  const { k, w } = wall
  course(wall)
  for (let i = -2; i <= 2; i++) {
    const x = i * 3.17
    lights(wall, x, 1.586, 1.675, 5.097, 2)
    lights(wall, x, 2.105, 6.422, 9.779, 3, 'hopper')
    lights(wall, x, 2.105, 11.654, 14.619, 3, 'hopper')
    k.box(x, 5.482, 0.063, 0.435, 0.669, 0.141, clipsham)
  }
  for (let i = 0; i <= 5; i++) pilaster(wall, (i - 2.5) * 3.17, 0.537)
  for (const s of [-1, 1]) {
    panel(k, s * (w / 2 - 0.224), 10.658, 0.04, 0.427, 8.93, fired)
    lamp(k, s * 7.941)
  }
  pediment(wall, 0, 10.958, 2.882, plum, 3.21)
}

// The five metal-framed windows of the 1934 extension wrap from the
// west gate round the corner. Only the south bay has a stone doorway.
function extension(wall: Wall, cx: number, width: number, door: boolean) {
  const { k } = wall
  for (let i = -2; i <= 2; i++) {
    const x = cx + (i * width) / 5
    if (i === 0 && door) {
      boards(wall, x, 1.88, 4, 3.174)
      k.box(x, 3.756, 0.048, 2.38, 0.779, 0.154, clipsham)
      k.box(x, 7.832, 0.053, 2.34, 0.941, 0.124, clipsham)
    } else lights(wall, x, 1.302, 1.077, 3.368, 2, 'steel')
    if (i === 0 && !door) panel(k, x, 7.592, 0.047, 1.591, 0.983, clipsham)
    const n = door && i === 0 ? 3 : 2
    for (const y of [4.763, 8.378]) {
      lights(wall, x, n === 3 ? 1.814 : 1.33, y, y + 2.303, n, i === 0 && door ? 'hopper' : 'steel')
      if (i !== 0) panel(k, x, y + 2.462, 0.019, 1.483, 0.292, fired)
    }
    if (i === 0) {
      const start = door ? 0 : 4.31
      for (const s of [-1, 1])
        k.box(x + s * (door ? 1.079 : 0.865), (start + 11.12) / 2, 0.066, 0.267, 11.12 - start, 0.193, clipsham)
      k.box(x, 10.956, 0.083, door ? 2.423 : 1.993, 0.342, 0.213, clipsham)
      k.box(x, 11.022, 0.164, 0.369, 0.59, 0.161, clipsham)
    }
    lights(wall, x, 1.72, 12.326, 13.922, 2, 'steel')
  }
  for (const y of [12.104, 14.768]) k.box(cx, y, 0.061, width, 0.361, 0.153, clipsham)
  k.box(cx, 15.461, 0.082, width, 0.24, 0.196, '#8a7863')
  k.box(cx, 16.937, -0.621, width - 0.16, 2.694, 0.731, lead)
  for (let i = -2; i <= 2; i++) {
    const x = cx + (i * (width - 0.96)) / 5
    panel(k, x, 16.905, -0.24, 1.918, 2.26, '#29292b')
    panel(k, x, 16.885, -0.229, 1.757, 2.072, 'glass:#8896a7', 1, 0.56)
    panel(k, x, 16.936, -0.206, 0.081, 2.137, lead)
  }
}

function serviceDoor(wall: Wall, x: number, steps: number) {
  const { k, grade, base, holes } = wall
  const y = grade(x) + steps * 0.17
  const depth = steps * 0.191
  holes.push(opening(x, 1.14, base, y + 2.22, depth))
  panel(k, x, (y + 2.22 + base) / 2, -depth, 1.14, y + 2.22 - base, '#442d1d')
  panel(k, x, y + 1.055, -depth + 0.02, 0.946, 2.11, '#734322', 1, 0.66)
  for (let i = -2; i <= 2; i++) panel(k, x + i * 0.171, y + 1.058, -depth + 0.032, 0.012, 2.11, '#4b301f')
  if (steps > 1) panel(k, x, y + 1.539, -depth + 0.041, 0.793, 0.931, 'glass:#475050')
  k.box(x - 0.35, y + 0.997, -depth + 0.081, 0.055, 0.203, 0.07, 'metal:#c0a577')
  k.box(x, y + 2.31, 0.048, 1.54, 0.223, 0.145, clipsham)
  for (let i = 0; i < steps; i++)
    k.box(x, y - 0.17 * i - 0.118, -depth + 0.181 + 0.191 * i, 1.136, 0.236, 0.335, clipsham)
}

function rearWest(wall: Wall) {
  const { k, w } = wall
  extension(wall, -15.767, 11.796, true)
  const a = -w / 2 + 11.796
  course(wall, a + 6.665, 13.33)
  for (let i = 0; i < 4; i++) {
    const x = a + 1.746 + i * 3.266
    lights(wall, x, 2.112, 1.742, 5.337, 3)
    lights(wall, x, 2.126, 6.376, 9.88, 3, 'hopper')
    lights(wall, x, 2.126, 11.653, 14.715, 3, 'hopper')
    if (i > 0 && i < 3) dormer(k, x)
  }
  // Taller, more varied openings below the old roof-garden parapet.
  for (const [x, width, n] of [
    [5.515, 2.49, 3],
    [9.519, 3.113, 4],
    [13.423, 1.983, 2],
    [16.803, 1.853, 2],
    [20.066, 1.83, 2],
  ]) {
    if (x < 13) lights(wall, x, width - 0.13, 1.664, 4.91, n)
    if (x > 11) lights(wall, x, width, 6.153, 9.155, n, 'hopper')
    lights(wall, x, width, 10.49, 14.783, n, 'hopper')
  }
  serviceDoor(wall, 20.066, 4)
  k.box(3.61, 8.093, 0.11, 0.115, 15.92, 0.128, steel)
  k.box(15.18, 8.05, 0.11, 0.149, 15.85, 0.16, steel)
  k.box(12.522, 15.955, -0.088, 18.315, 0.829, 0.223, fired)
  for (let i = 0; i < 19; i++) panel(k, 3.994 + i * 0.947, 15.965, 0.05, 0.355, 0.574, '#645247')
  k.box(12.522, 16.43, -0.068, 18.367, 0.163, 0.313, lead)
}

function rearEast(wall: Wall) {
  const { k, w } = wall
  const x0 = -w / 2 + 8.676
  course(wall, (x0 + w / 2) / 2, w / 2 - x0)
  for (let i = 0; i < 2; i++) {
    const x = -10.569 + 4.098 * i
    lights(wall, x, 2.09, 1.735, 5.331, 3)
    lights(wall, x, 2.07, 6.727, 9.732, 3, 'hopper')
    lights(wall, x, 2.07, 11.628, 14.751, 3)
    k.box(x, 16.809, -0.273, 3.963, 2.417, 0.554, plum)
    panel(k, x, 16.906, 0.09, 2.11, 1.55, 'glass:#56606c')
  }
  const pipe = 'metal:#a4a79e'
  k.rod(-8.54, 3.207, 0.212, -8.54, 17.369, 0.212, 0.157, pipe)
  k.rod(-8.54, 17.369, 0.212, -8.267, 17.874, -0.206, 0.157, pipe)
  k.rod(-8.54, 3.207, 0.212, -8.202, 2.748, -0.057, 0.157, pipe)
  k.box(4.347, 17.076, -0.249, 16.976, 2.967, 0.496, plum)
  k.box(4.347, 18.624, -0.172, 17.018, 0.137, 0.583, lead)
  for (let i = 0; i < 4; i++) {
    const x = x0 + 1.806 + 4.058 * i
    lights(wall, x, 2.069, 1.744, 5.351, 3)
    lights(wall, x, 2.092, 6.399, 9.762, 3, 'hopper')
    if (i !== 3) lights(wall, x, i === 0 ? 0.889 : 1.343, 11.558, 14.612, i === 0 ? 1 : 2, 'hopper')
    if (i < 3) k.box(x + 2.06, 7.66, 0.082, 0.098, 15.399, 0.121, steel)
    dormer(k, x, true)
  }
  for (const x of [x0, w / 2 - 0.186]) panel(k, x, 7.83, 0.041, 0.35, 15.495, fired)
}

function eastEnd(wall: Wall) {
  const { k } = wall
  course(wall)
  for (const x of [-4.048, 0, 4.048]) {
    if (x === 0) serviceDoor(wall, x, 5)
    else lights(wall, x, 2.466, 1.649, 5.343, 3)
    lights(wall, x, 2.371, 6.62, 9.87, 3, 'hopper')
    lights(wall, x, 2.218, 11.796, 14.647, 3, 'hopper')
  }
  k.box(-4.031, 17.096, -0.165, 5.021, 3.037, 0.382, plum)
  panel(k, -4.081, 16.998, 0.052, 2.367, 1.9, 'glass:#788596')
  k.box(-4.063, 16.998, 0.097, 0.097, 1.918, 0.112, lead)
  // First-floor greenhouse. The iron supports come back to the wall
  // beneath its cantilevered chassis.
  k.box(0, 6.363, 0.831, 3.573, 0.254, 1.741, steel)
  k.box(0, 7.601, 0.856, 3.359, 2.221, 1.614, 'glass:#72838a')
  k.box(0, 9.052, 0.847, 3.599, 0.092, 1.94, 'glass:#9ba6aa', 0.364)
  for (const x of [-1.684, 1.684]) {
    k.rod(x, 4.103, 0.079, x, 6.287, 1.632, 0.06, steel)
    k.box(x, 7.703, 0.835, 0.071, 0.084, 1.731, '#dce1dc')
  }
  for (let i = -3; i <= 3; i++) k.box(i * 0.563, 7.61, 1.684, 0.057, 2.303, 0.068, '#dce1dc')
  for (const y of [6.541, 7.726, 8.68]) k.box(0, y, 1.696, 3.443, 0.067, 0.069, '#e6e6dd')
  stair(k, -3.176)
}

export default {
  id: 'w40900612',
  name: 'Plant Sciences north pediment',
  view: [260.194, 146.278, 282.23, 161.06, 8.2],
  wall: plum,
  roof: clay,
  eaves,
  mass(k, site) {
    const face = downingRange(k, site, clipsham)
    face(1, 2, (w) => extension(w, 0, w.w, false), brown)
    face(2, 5, rearWest)
    for (const [a, b] of [
      [5, 6],
      [7, 8],
      [8, 10],
      [10, 12],
      [13, 14],
    ]) {
      face(a, b, (wall) => {
        if (a === 10) serviceDoor(wall, -0.145, 1)
        if (a === 8 || a === 5) {
          lights(wall, 0, 1.038, 6.75, 9.649, 1, 'hopper')
          lights(wall, 0, 1.038, 11.522, 14.675, 1, 'hopper')
        }
      })
    }
    for (const [a, b] of [
      [6, 7],
      [12, 13],
    ])
      face(a, b, (wall) => {
        lights(wall, 0, 1.72, 2.858, 5.777, 2)
        lights(wall, 0, 1.923, 6.378, 9.565, 3, 'hopper')
        lights(wall, 0, 1.923, 11.226, 14.287, 3, 'hopper')
        k.box(0, 15.521, 0.064, wall.w + 0.08, 0.179, 0.244, lead)
      })
    face(14, 15, rearEast)
    face(15, 16, eastEnd)
    face(16, 18, (w) => court(w, false))
    face(18, 19, (w) => course(w), plum, true)
    face(19, 20, centre, plum, true)
    face(20, 21, (w) => course(w), plum, true)
    face(21, 0, (w) => court(w, true))
    // Keep the exact shared wall with Archaeology's West Building.
    face(0, 1, () => {}, brown)
    k.at(246.98, eaves, 193.31, 0.40668, () => {
      for (const z of [-3.35, -10.033]) k.at(44.623, 0, z, 0, () => hip(k, 65.95, 6.696, 4.516))
      k.at(49.044, 0, -13.027, 0, () => hip(k, 17.334, 7.04, 4.188))
      k.box(6.142, 1.296, -6.719, 10.928, 2.588, 12.693, lead)
      k.box(6.003, 2.696, -6.83, 11.874, 0.179, 13.24, lead)
      k.box(36.163, 2.09, -3.667, 10.997, 4.179, 5.619, lead)
      for (let i = 0; i < 6; i++) k.box(36.163, 2.64 + i * 0.28, -0.824, 10.997, 0.137, 0.101, '#494b4b')
      k.box(66.787, 1.394, -3.261, 20.658, 2.794, 6.163, lead)
      for (const x of [44.917, 50.492]) k.at(x, 0, 0.123, Math.PI / 2, () => hip(k, 4.489, 3.16, 1.362))
      for (const x of [23.992, 55.52, 75.659]) {
        k.box(x, 2.495, -4.229, 1.534, 4.991, 0.885, plum)
        k.box(x, 4.616, -4.229, 1.599, 0.224, 0.957, clipsham)
        k.box(x, 5.039, -4.229, 1.783, 0.154, 1.101, lead)
      }
    })
    return true
  },
} satisfies BuildingDetail
