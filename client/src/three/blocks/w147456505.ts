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

// The marble island, slate-blue drawers and looping pendant are visible
// through the Sussex Street display. Use a single open room round the bend.
function kitchen(k: Kit, blue: boolean) {
  const paint = blue ? '#424957' : '#955f39',
    top = 'portland:#fff5e4'
  k.box(0, 0.591, -3.531, 4.144, 0.842, 0.644, paint)
  k.box(0, 1.023, -3.491, 4.256, 0.081, 0.761, top)
  k.box(0, 1.993, -3.826, 4.423, 1.946, 0.107, 'plaster:#e6daca')
  k.box(0, 2.296, -3.573, 4.091, 0.99, 0.481, paint)
  for (let j = 0; j < 6; j++) {
    const u = (j - 2.5) * 0.667
    for (const y of [0.616, 2.313]) {
      panel(k, u, y, y < 1 ? -3.199 : -3.326, 0.64, 0.749, blue ? '#555b66' : '#af774e')
      k.box(u, y + 0.253, y < 1 ? -3.183 : -3.315, 0.198, 0.027, 0.047, 'metal:#c7ad83')
    }
  }
  k.box(0.303, 0.61, -1.437, 2.296, 0.906, 1.116, blue ? '#71706b' : paint)
  k.box(0.303, 1.079, -1.437, 2.408, 0.099, 1.192, top)
  k.box(0.181, 1.14, -1.557, 0.737, 0.031, 0.434, 'metal:#514b42')
  k.rod(0.291, 1.09, -1.714, 0.291, 1.393, -1.714, 0.023, lead)
  k.rod(0.291, 1.393, -1.714, 0.291, 1.393, -1.542, 0.023, lead)
  k.rod(0.291, 1.393, -1.542, 0.291, 1.315, -1.542, 0.022, lead)
  if (blue) {
    // Mark the serving end of the island with the dark plate and the
    // small spray of leaves against the pale worktop in the showroom.
    k.cyl(0.961, 1.16, -1.126, 0.235, 0.235, 0.054, '#3a3834', 12)
    k.cyl(-0.42, 1.236, -1.273, 0.076, 0.076, 0.224, cream, 8)
    for (let j = 0; j < 7; j++) {
      const x = -0.42 + (j - 3) * 0.074,
        y = 1.669 - 0.025 * (j - 3) ** 2
      k.tri(
        [-0.42, 1.321, -1.273],
        [x - 0.044, y - 0.067, -1.261],
        [x + 0.023, y, -1.255],
        j % 2 ? '#56743d' : '#375736'
      )
    }
    // Three overlapping curls of warm brass, each with a luminous edge.
    for (const i of [-1, 0, 1]) {
      const x = 0.291 + i * 0.391,
        y = 2.144 + i * 0.055
      k.box(x, y + 0.689, -1.361, 0.012, 0.798, 0.012, iron)
      for (let j = 0; j < 10; j++) {
        const a = (j * Math.PI) / 5
        k.box(
          x + 0.322 * Math.sin(a),
          y + 0.322 * Math.cos(a),
          -1.36 + i * 0.033,
          0.211,
          0.032,
          0.029,
          j < 5 ? '!#ffe4b9' : 'metal:#ae8754',
          0,
          0,
          -a
        )
      }
    }
  } else {
    for (const x of [-0.437, 0.382, 1.187]) {
      k.box(x, 2.592, -1.225, 0.016, 1.138, 0.016, iron)
      k.cyl(x, 2.115, -1.225, 0.107, 0.107, 0.214, 'metal:#ac8760', 8)
      k.cyl(x, 2.006, -1.225, 0.091, 0.091, 0.023, '!#ffdfa3', 8)
    }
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
  k.at(at(6.114), 0, 0, 0, () => kitchen(k, false))
  k.box(at(8.237), 1.681, -3.894, 0.117, 3.205, 7.593, 'plaster:#e3d9c9')
  k.at(at(1.947), 0, 0, 0, () => {
    k.box(0, 0.684, -1.633, 2.407, 1.039, 0.93, '#ae7247')
    k.box(0, 1.208, -1.64, 2.488, 0.083, 1.074, 'portland:#f6e9d0')
    for (const x of [-0.861, 0.861]) k.box(x, 2.383, -1.57, 0.031, 1.651, 0.032, iron)
    for (const y of [1.897, 2.327]) k.box(0, y, -1.57, 1.744, 0.038, 0.396, iron)
    for (const x of [-0.435, -0.13, 0.159, 0.624]) k.cyl(x, 1.997, -1.57, 0.068, 0.068, 0.173, '#e1e1d3', 8)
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
      k.at(0.966, 0, 0, 0, () => kitchen(k, true))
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
