import type { Kit } from '../kit'
import { casement, pane } from './downingPlaceParts'
import type { BuildingDetail } from './types'

// The five bays by the church and the old chapel are one outline. Work
// from the original street line throughout, even over the two small yards.
const stock = 'stock:#bdafa0'
const dark = 'stock:#a69985'
const base = 'stock:#857361'
const stone = 'stone:#cdb899'
const slate = 'slate:#87919c'
const iron = 'metal:#292b2c'
const white = '#f0ece1'
const glass = 'glass:#42505a'

function arch(k: Kit, x: number, y: number, z: number, r: number, rise: number) {
  const pt = (i: number): [number, number, number] => [
    x + r * Math.cos((i * Math.PI) / 12),
    y + rise * Math.sin((i * Math.PI) / 12),
    z,
  ]
  for (let i = 0; i < 12; i++) {
    const a = pt(i),
      b = pt(i + 1)
    k.tri([x, y, z], a, b, glass)
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      z + 0.017,
      Math.hypot(a[0] - b[0], a[1] - b[1]) + 0.013,
      0.073,
      0.058,
      white,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
  for (const s of [-1, 1]) k.box(x + (s * r) / 3, y + rise * 0.465, z + 0.013, 0.048, rise * 0.93, 0.037, white)
}

function entrance(k: Kit) {
  const x = -1.02
  k.box(x, 1.524, 0.041, 3.5, 3.05, 0.116, dark)
  k.box(x, 2.873, 0.11, 3.54, 0.184, 0.169, stone)
  k.box(x, 1.566, 0.123, 1.786, 2.85, 0.06, white)
  for (let i = 0; i < 12; i++) {
    const t = ((i + 0.5) * Math.PI) / 12
    k.box(x + 0.984 * Math.cos(t), 2.968 + 0.969 * Math.sin(t), 0.068, 0.175, 0.27, 0.142, dark, 0, 0, t)
  }
  arch(k, x, 2.968, 0.154, 0.875, 0.855)
  k.box(x, 2.951, 0.154, 1.83, 0.099, 0.085, white)
  k.box(x, 0.051, 0.11, 1.95, 0.183, 0.277, 'stone:#968778')
  for (const s of [-1, 1]) {
    const u = x + s * 0.416
    k.box(u, 1.516, 0.152, 0.818, 2.75, 0.082, '#193b70')
    k.box(u, 2.703, 0.196, 0.638, 0.233, 0.041, '#264876')
    k.box(u, 1.064, 0.207, 0.326, 0.103, 0.021, 'metal:#947553')
    for (const offset of [-0.173, 0.173]) {
      const a = u + offset
      for (const [y, h] of [
        [0.661, 0.572],
        [1.837, 1.214],
      ]) {
        k.box(a, y, 0.198, 0.283, h, 0.029, '#10284a')
        k.box(a, y, 0.218, 0.215, h - 0.067, 0.022, '#25497d')
      }
      pane(k, a, 1.856, 0.235, 0.109, 0.471, 'glass:#1f2c36')
    }
  }
  k.box(x + 0.073, 1.213, 0.212, 0.062, 0.371, 0.061, 'metal:#d9b87d')
  k.box(x + 1.292, 1.589, 0.13, 0.591, 0.43, 0.064, '#534d47')
  pane(k, x + 1.292, 1.589, 0.173, 0.494, 0.35, '#ede1c9')
  pane(k, x + 1.292, 1.589, 0.183, 0.254, 0.263, '#447875')
  k.box(x - 1.262, 1.854, 0.153, 0.181, 0.309, 0.164, iron)
  pane(k, x - 1.262, 1.854, 0.239, 0.133, 0.201, '#ede2c3')
  for (const y of [4.37, 4.6]) k.box(x, y, 0.055, 3.714, 0.161, 0.21, dark)
  k.box(x, 5.565, 0.038, 2.213, 1.39, 0.12, white)
  casement(k, x, 5.565, 0.109, 2.07, 1.23, 4, 2, white, glass)
  k.box(x, 6.562, 0.046, 3.74, 0.154, 0.256, slate)
}

function eastBuilding(k: Kit) {
  // The first three sills sit higher than the last two. The line above
  // is broken by an incurved parapet, one crest over each of the five bays.
  for (const [u, w, y] of [
    [-13.14, 8.69, 1.459],
    [-5.9, 5.79, 1.022],
  ]) {
    k.box(u, y / 2, 0.035, w, y, 0.097, dark)
    k.box(u, y, 0.1, w, 0.147, 0.172, stone)
    for (let i = 0; i < Math.floor(w / 0.238); i++)
      k.box(u - w / 2 + 0.115 + i * 0.238, y - 0.137, 0.101, 0.109, 0.143, 0.145, dark)
  }
  for (const y of [0.596, 4.432, 4.685, 7.418]) k.box(-10.245, y, 0.082, 14.56, 0.176, 0.191, dark)
  for (let i = 0; i < 5; i++) {
    const u = -16.04 + 2.897 * i,
      b = i < 3 ? 1.53 : 1.09,
      h = 3.909 - b
    k.box(u, b + h / 2, 0.061, 2.085, h, 0.137, white)
    // Shallow segmental heads above the two taller lights in each bay.
    const head = (j: number): [number, number, number] => {
      const t = j / 3 - 1
      return [u - t * 1.042, 3.905 + 0.128 * (1 - t * t), 0.132]
    }
    for (let j = 0; j < 6; j++) k.tri([u, 3.904, 0.132], head(j), head(j + 1), white)
    casement(k, u, b + h / 2, 0.141, 1.875, h - 0.172, 4, 1, white, glass)
    k.box(u, b + h / 2, 0.152, 0.112, h, 0.111, white)
    for (const y of [3.326, (3.326 + b) / 2]) k.box(u, y, 0.15, 1.92, 0.085, 0.085, white)
    k.box(u, 5.838, 0.052, 1.553, 2.166, 0.122, white)
    casement(k, u, 5.838, 0.127, 1.376, 1.958, 3, 1, white, i === 2 ? glass : 'glass:#59707b')
    k.box(u, 5.838, 0.13, 1.48, 0.087, 0.073, white)
    k.box(u - 1.344, 6.049, 0.044, 0.259, 2.594, 0.185, dark)
    k.box(u, 7.786, -0.109, 2.907, 0.377, 0.385, dark)
    k.box(u, 8.512, -0.11, 0.747, 1.168, 0.394, stock)
    k.box(u, 9.103, -0.104, 0.829, 0.111, 0.48, stone)
    for (const s of [-1, 1]) {
      for (let j = 0; j < 5; j++) {
        const t = ((j + 0.5) * Math.PI) / 10,
          y = 9.03 - 1.064 * Math.cos(t)
        const px = u + s * (1.436 - 1.065 * Math.sin(t))
        k.box(px, y, 0.103, 0.358, 0.108, 0.374, stone, 0, 0, -s * t)
        const h = y - 7.885
        k.box(px, 7.885 + h / 2, -0.07, 0.35 * Math.cos(t) + 0.006, h, 0.295, dark)
      }
    }
  }
  k.box(-3.073, 8.686, -0.46, 0.883, 3.674, 0.932, dark)
  for (const y of [10.172, 10.56]) k.box(-3.073, y, -0.46, 1.027, 0.145, 1.102, stone)
  for (const u of [-17.113, -2.873]) {
    k.cyl(u, 3.735, 0.157, 0.062, 0.062, 7.469, iron, 7)
    for (const y of [0.717, 3.374, 6.815]) k.box(u, y, 0.137, 0.179, 0.085, 0.194, iron)
  }
}

function chapel(k: Kit) {
  // Hipped slate roof set behind the pediment. The narrow ridge and the
  // change to the flat roof at the north end follow the height samples.
  const p: [number, number, number] = [0.807, 8.291, -1.895],
    q: [number, number, number] = [17.548, 8.291, -1.895],
    r: [number, number, number] = [17.548, 8.291, -14.76],
    s: [number, number, number] = [0.807, 8.291, -14.76],
    a: [number, number, number] = [5.82, 12.5, -7.72],
    b: [number, number, number] = [12.596, 12.5, -7.72]
  k.box(9.172, 7.986, -8.346, 16.762, 0.722, 12.955, stock)
  const front = Math.hypot(5.825, 4.209),
    back = Math.hypot(7.04, 4.209)
  k.tri(p, q, b, slate, [
    [p[0], 0],
    [q[0], 0],
    [b[0], front],
  ])
  k.tri(p, b, a, slate, [
    [p[0], 0],
    [b[0], front],
    [a[0], front],
  ])
  k.tri(q, r, b, slate, [
    [q[2], 0],
    [r[2], 0],
    [b[2], Math.hypot(4.952, 4.209)],
  ])
  k.tri(r, s, a, slate, [
    [r[0], 0],
    [s[0], 0],
    [a[0], back],
  ])
  k.tri(r, a, b, slate, [
    [r[0], 0],
    [a[0], back],
    [b[0], back],
  ])
  k.tri(s, p, a, slate, [
    [s[2], 0],
    [p[2], 0],
    [a[2], Math.hypot(5.013, 4.209)],
  ])
  k.box(9.21, 12.483, -7.72, 6.893, 0.113, 0.171, slate)
  const c = 8.64
  k.box(9.155, 8.472, -1.923, 16.75, 0.736, 0.36, dark)
  k.box(9.155, 8.184, -1.785, 16.853, 0.225, 0.293, stone)
  k.tri([c - 3.55, 8.281, -1.67], [c + 3.55, 8.281, -1.67], [c, 10.079, -1.67], stock)
  for (const sign of [-1, 1])
    k.box(c + sign * 1.77, 9.178, -1.776, 4.031, 0.212, 0.515, stone, 0, 0, -sign * 0.47)
  k.cyl(c, 8.991, -1.637, 0.362, 0.362, 0.189, white, 18, Math.PI / 2)
  k.cyl(c, 8.991, -1.533, 0.275, 0.275, 0.047, 'metal:#aab3b9', 18, Math.PI / 2)
  k.at(0, 0, -1.86, 0, () => {
    for (const u of [3.083, c, 14.034]) {
      const wide = u === c,
        r = wide ? 1.434 : 0.76
      const bottom = 6.032,
        h = wide ? 0.396 : 0.882
      k.box(u, bottom + h / 2, 0.041, 2 * r + 0.134, h, 0.103, white)
      casement(k, u, bottom + h / 2, 0.102, 2 * r, h - 0.024, 3, 1, white, glass)
      arch(k, u, bottom + h, 0.103, r, wide ? 1.181 : 0.771)
      k.box(u, bottom, 0.056, 2 * r + 0.142, 0.082, 0.166, stone)
      if (!wide) {
        k.box(u, 3.831, 0.026, 1.13, 1.311, 0.09, white)
        casement(k, u, 3.831, 0.078, 1.041, 1.235, 3, 3, white, glass)
      }
    }
    k.box(7.693, 3.841, 0.026, 6.814, 0.123, 0.144, stone)
    k.box(16.147, 3.841, 0.026, 2.776, 0.123, 0.144, stone)
  })
  // The low annex and the fenced areas either side return to the
  // original pavement line. The right return has the smaller side gate.
  k.box(8.637, 1.927, -0.931, 9.913, 3.956, 1.943, stock)
  k.box(8.637, 0.166, -0.931, 9.923, 0.583, 1.969, base)
  k.box(8.637, 3.984, -0.898, 9.916, 0.155, 2.014, slate, 0.196)
  for (const u of [5.067, 7.434, 9.839, 12.205]) {
    k.box(u, 1.981, 0.062, 1.26, 2.054, 0.123, white)
    casement(k, u, 1.981, 0.131, 1.105, 1.906, 2, 2, white, glass)
    k.box(u, 1.976, 0.147, 1.133, 0.086, 0.073, white)
    k.box(u, 0.927, 0.092, 1.521, 0.148, 0.208, stone)
    k.box(u, 3.14, 0.093, 1.521, 0.217, 0.189, dark)
    if (u > 6 && u < 11) {
      k.box(u, 3.394, 0.111, 1.995, 0.162, 0.262, stone)
      for (const s of [-1, 1]) k.box(u + s * 0.842, 3.206, 0.097, 0.127, 0.349, 0.231, stone, 0, 0, -s * 0.413)
    }
  }
  for (const [x, w] of [
    [2.26, 2.886],
    [14.853, 2.52],
  ]) {
    k.box(x, 0.361, -0.145, w, 0.846, 0.327, dark)
    k.box(x, 0.798, -0.113, w, 0.116, 0.425, stone)
    for (const y of [0.971, 2.216]) k.box(x, y, -0.082, w, 0.048, 0.053, iron)
    for (let i = 0; i <= 16; i++) k.box(x + (i / 16 - 0.5) * w, 1.575, -0.083, 0.032, 1.511, 0.037, iron)
  }
  k.at(13.596, 0, -1.008, Math.PI / 2, () => {
    k.box(0, 1.956, 0.026, 1.081, 1.924, 0.083, white)
    casement(k, 0, 1.956, 0.079, 0.974, 1.819, 3, 2, white, glass)
    arch(k, 0, 2.917, 0.081, 0.492, 0.47)
    k.box(0, 0.928, 0.046, 1.246, 0.135, 0.149, stone)
  })
  k.cyl(13.731, 1.955, -1.706, 0.054, 0.054, 3.933, iron, 7)
  // The side gate is closed. Its boarded return continues to the corner
  // of the inset chapel so the narrow lane has the surveyed boundary.
  k.box(17.481, 1.187, -0.943, 0.143, 2.489, 1.961, white, 0, -0.036)
  k.box(16.804, 1.187, -0.047, 1.434, 2.489, 0.137, white)
  k.box(16.804, 1.099, 0.042, 1.108, 2.251, 0.062, '#20406b')
  k.box(16.235, 1.181, 0.104, 0.136, 0.234, 0.095, iron)
  k.box(17.207, 1.088, 0.099, 0.054, 0.429, 0.058, 'metal:#b7b3a4')
}

export default {
  id: 'w131636839',
  name: 'Old Music School chapel front',
  wall: stock,
  eaves: 7.745,
  roof: 'slate:#72747a',
  roofRise: 0,
  view: [357.967, 130.837, 368.64, 121.5, 4.244],
  shell(b) {
    // Pull the chapel back behind the one-storey annexe and railings.
    return {
      ...b,
      points: b.points.flatMap(([x, z]): [number, number][] => {
        if (x === 379.79 && z === 136.27)
          return [
            [381.315, 135.203],
            [371.228, 121.848],
            [369.744, 122.969],
          ]
        if (x === 374.12 && z === 128.77) return []
        return [[x, z]]
      }),
    }
  },
  extra(k) {
    k.at(369.25, 0, 122.315, Math.atan2(-27.91, 21.08), () => {
      eastBuilding(k)
      entrance(k)
      chapel(k)
      k.box(-5.27, 8.656, -17.516, 5.79, 2.008, 7.33, dark)
      k.box(-5.27, 9.719, -17.516, 5.846, 0.164, 7.442, slate)
    })
  },
  facade(k, { x, z, w, h }) {
    if ((z < 107 && x > 374) || (z > 114 && x < 383)) return true
    k.box(0, 0.277, 0.032, w, 0.593, 0.128, base)
    k.box(0, h - 0.092, 0.048, w, 0.171, 0.214, iron)
    if (x < 365 || w < 3) return true
    // White sashes on the court and at the rear of the ranges.
    const n = Math.floor(w / 2.68)
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) / n - 0.5) * w
      for (const y of [2.126, 5.797]) {
        if (z > 130 && y < 3 && i > 1) continue
        const tall = z < 108
        const wh = tall ? 2.068 : 1.591
        k.box(u, y, 0.034, 1.381, wh, 0.1, white)
        casement(k, u, y, 0.097, 1.236, wh - 0.14, 3, 2, white, glass)
        k.box(u, y - wh / 2, 0.06, 1.538, 0.127, 0.193, stone)
        if (tall) k.box(u, y + wh / 2 + 0.101, 0.052, 1.519, 0.199, 0.134, stone)
      }
    }
    if (w > 7) k.cyl(-w / 2 + 0.267, h / 2, 0.111, 0.063, 0.063, h, iron, 7)
    return true
  },
} satisfies BuildingDetail
