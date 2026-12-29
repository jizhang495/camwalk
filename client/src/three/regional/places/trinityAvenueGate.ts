import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { at, booth, centre, leaf, posts, yaw } from './plans/trinityAvenueGate'

// Looking east from the crossing. Stephen Craven, 27 April 2024.
// https://www.geograph.org.uk/photo/7796788
// Estimate the proportions from the width of the culvert. The small
// curls, heraldry and weathering are simplified for the street view.
const black = 'enamel:#171c1b'
const edge = 'enamel:#3e4238'
const worn = 'enamel:#55584b'
const gilt = 'enamel:#c89b41'
const red = 'enamel:#a22827'
const sides = [-1, 1]
type P = [number, number, number]

// The narrow flat-iron scrolls share double-sided triangles. Keep the
// stiles, collars and through bars solid for oblique views in the passage.
function band(
  k: Kit,
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
  start: number,
  turn: number,
  width: number,
  spiral = false,
  colour = black
) {
  const n = spiral ? 15 : 20
  const point = (i: number, side: number): P => {
    const t = i / n
    const a = start + turn * t
    const r = 1 - (spiral ? 0.81 * t : 0) + (side * width) / (2 * Math.abs(rx))
    return [x + rx * r * Math.cos(a), y + ry * r * Math.sin(a), z]
  }
  let a = point(0, -1),
    b = point(0, 1)
  for (let i = 1; i <= n; i++) {
    const c = point(i, -1),
      d = point(i, 1)
    k.tri(a, b, d, colour)
    k.tri(a, d, c, colour)
    a = c
    b = d
  }
}

function curl(k: Kit, x: number, y: number, z: number, rx: number, ry: number, start = 0) {
  band(k, x, y, z, rx, ry, start * Math.PI, 2.88 * Math.PI, Math.min(0.034, Math.abs(rx) * 0.165), true)
}

function finial(k: Kit, y: number) {
  k.cyl(0, y, 0, 0.1, 0.075, 0.08, edge, 8)
  k.ball(0, y + 0.094, 0, 0.077, 0.085, 0.077, black)
  k.cyl(0, y + 0.24, 0, 0.009, 0.047, 0.18, black, 6)
}

// The dark field beneath the shield narrows at its foot. The photo
// resolves the two turned ends and a central drop, but no inscription.
function backplate(k: Kit, x: number, y: number, scale: number) {
  const u = 0.338 * scale
  const v = 0.234 * scale
  const h = y + v
  const foot = y - v
  const z = 0.042
  k.box(x, y, 0, 1.32 * u, 2 * v, 2 * z, black)
  k.box(x, h, 0, 2.14 * u, 0.039 * scale, 0.104, edge)
  for (const s of sides) {
    const corner = x + s * u
    const toe = x + s * u * 0.66
    for (const t of sides) k.tri([toe, h, t * z], [corner, h, t * z], [toe, foot, t * z], black)
    k.rod(corner, h, 0, toe, foot, 0, 0.045 * scale, edge, 5)
    band(
      k,
      x + s * 0.151 * scale,
      y - 0.079 * scale,
      0.054,
      s * 0.137 * scale,
      0.119 * scale,
      0.122 * Math.PI,
      -2.9 * Math.PI,
      0.027 * scale,
      true,
      worn
    )
    k.box(x + s * u * 0.134, y + v * 0.39, 0.058, 0.039 * scale, 0.205 * scale, 0.021, edge, 0, 0, -s * 0.39)
  }
  k.cyl(x, y + v * 0.15, 0.076, 0.057 * scale, 0.042 * scale, 0.037, worn, 6, Math.PI / 2)
  k.cyl(x, y - v * 0.26, 0.055, 0.042 * scale, 0.008 * scale, v * 0.67, edge, 5)
}

function shield(k: Kit) {
  // Escutcheon, red chief and chevron over a pale field.
  for (const [w, top, foot, z, colour] of [
    [0.217, 5.571, 5.032, 0.07, black],
    [0.192, 5.548, 5.067, 0.082, gilt],
    [0.169, 5.525, 5.099, 0.094, 'enamel:#efe5ca'],
  ] as const) {
    k.box(0, (top + 5.21) / 2, z, w * 2, top - 5.21, 0.011, colour)
    k.tri([-w, 5.21, z], [0, foot, z], [w, 5.21, z], colour)
  }
  k.box(0, 5.469, 0.106, 0.337, 0.112, 0.014, red)
  for (const s of sides) {
    k.box(s * 0.077, 5.282, 0.106, 0.204, 0.056, 0.011, red, 0, 0, -s * 0.66)
    k.box(s * 0.115, 5.469, 0.12, 0.051, 0.067, 0.012, gilt)
    k.box(s * 0.115, 5.469, 0.129, 0.032, 0.041, 0.007, red)
    k.box(s * 0.033, 5.473, 0.122, 0.063, 0.026, 0.014, gilt, 0, 0, s * 0.55)
    curl(k, s * 0.141, 5.636, 0.077, s * 0.121, 0.082, 1)
  }
  for (const [x, y] of [
    [-0.113, 5.362],
    [0.113, 5.362],
    [0, 5.194],
  ]) {
    k.cyl(x, y, 0.108, 0.032, 0.03, 0.014, red, 7, Math.PI / 2)
    k.cyl(x, y, 0.119, 0.012, 0.012, 0.009, gilt, 5, Math.PI / 2)
  }
  k.box(0, 5.455, 0.124, 0.024, 0.06, 0.012, gilt)
}

function overthrow(k: Kit) {
  // The passage has a level head. Only the crest above it is arched.
  k.box(0, 4.127, 0, 3.64, 0.092, 0.145, black)
  k.box(0, 4.412, 0, 3.66, 0.061, 0.105, black)
  for (const s of sides) {
    for (const x of [0.345, 1.035, 1.725]) k.box(s * x, 4.278, 0, 0.028, 0.253, 0.051, black)
  }
  for (let i = -2; i <= 2; i++) {
    for (const s of sides) curl(k, 0.69 * i + s * 0.16, 4.279, 0, s * 0.177, 0.133, 1)
  }
  for (const r of [0.745, 0.858]) band(k, 0, 4.955, 0, r, r * 1.085, 0, Math.PI, 0.044)
  k.box(0, 4.946, 0, 2.88, 0.057, 0.1, black)
  backplate(k, 0, 4.681, 1)
  k.box(0, 5.409, 0, 0.064, 0.93, 0.069, black)
  for (const s of sides) {
    k.box(s * 1.313, 4.88, 0, 0.076, 0.91, 0.092, black)
    k.box(s * 1.36, 5.046, 0, 1.02, 0.049, 0.078, black)
    curl(k, s * 1.578, 4.68, 0, s * 0.237, 0.316, 1)
    curl(k, s * 1.074, 4.64, 0, -s * 0.233, 0.308, 1)
    curl(k, s * 0.616, 4.71, 0, s * 0.259, 0.299, 1)
    curl(k, s * 1.137, 5.22, 0, s * 0.179, 0.172)
    curl(k, s * 0.464, 5.216, 0, -s * 0.259, 0.278)
    curl(k, s * 0.29, 5.549, 0, s * 0.178, 0.156, 1)
    curl(k, s * 0.312, 5.071, 0.043, s * 0.113, 0.122, 1)
    curl(k, s * 0.438, 4.682, 0.038, s * 0.109, 0.148, 1)
    curl(k, s * 1.543, 5.217, 0, s * 0.219, 0.203, 1)
    for (let i = 0; i < 4; i++) {
      const angle = 0.354 + i * 0.301
      curl(
        k,
        s * 0.966 * Math.cos(angle),
        4.955 + 1.042 * Math.sin(angle),
        0,
        s * 0.139,
        0.142,
        1 + angle / Math.PI
      )
    }
    k.at(1.313 * s, 5.328, 0, 0, () => finial(k, 0))
    curl(k, s * 0.138, 6.028, 0, s * 0.138, 0.145, 1)
    curl(k, s * 0.098, 6.337, 0, -s * 0.109, 0.182)
  }
  k.box(0, 6.228, 0, 0.057, 0.743, 0.072, black)
  k.cyl(0, 6.29, 0, 0.116, 0.072, 0.194, black, 8)
  finial(k, 6.581)
  shield(k)
}

function pier(k: Kit) {
  k.box(0, 0.042, 0, 0.68, 0.223, 0.68, 'stone:#827758')
  k.box(0, 0.164, 0, 0.655, 0.051, 0.655, edge)
  for (const s of sides) {
    for (const t of sides) k.box(s * 0.292, 2.144, t * 0.292, 0.066, 4.01, 0.066, black)
    for (const u of [-0.117, 0.117]) {
      k.box(u, 2.14, s * 0.292, 0.024, 4, 0.026, black)
      k.box(s * 0.292, 2.14, u, 0.026, 4, 0.024, black)
    }
    for (const y of [0.204, 1.745, 2.081, 3.384, 4.06, 4.529]) {
      k.box(0, y, s * 0.302, 0.68, 0.036, 0.047, edge)
      k.box(s * 0.302, y, 0, 0.047, 0.036, 0.66, edge)
    }
    for (let i = 0; i < 5; i++) {
      const y = 1.988 + 0.45 * i
      curl(k, s * 0.13, y, 0.322, s * 0.149, 0.218, i % 2)
    }
    k.rod(s * 0.246, 4.528, 0, s * 0.046, 5.497, 0, 0.021, black, 6)
    k.rod(0, 4.528, s * 0.246, 0, 5.497, s * 0.046, 0.021, black, 6)
    curl(k, s * 0.18, 4.744, 0.117, s * 0.182, 0.196, 1)
    curl(k, s * 0.21, 5.024, 0, s * 0.158, 0.173, 1)
  }
  k.box(0, 4.258, 0, 0.721, 0.311, 0.721, black)
  for (const [y, w] of [
    [4.118, 0.762],
    [4.321, 0.779],
    [4.395, 0.854],
  ]) {
    k.box(0, y, 0, w, 0.051, w, edge)
  }
  k.box(0, 4.983, 0, 0.052, 1.109, 0.052, black)
  for (const y of [4.504, 4.836, 5.402]) k.cyl(0, y, 0, y === 5.402 ? 0.1 : 0.229, 0.173, 0.061, edge, 8)
  finial(k, 5.486)

  // Only reproduce the legible college heading. The smaller notice
  // lettering is indicated by broken strokes, without adding access rules.
  k.box(0, 1.272, 0.347, 0.665, 0.666, 0.04, 'enamel:#ece9dd')
  k.box(0, 1.272, 0.369, 0.644, 0.643, 0.013, 'enamel:#172126')
  k.sign(0, 1.529, 0.381, 0.602, 0.092, 'TRINITY COLLEGE', '#172126', '#f9f3e5', 0, {
    border: false,
    height: 0.86,
    pixelsPerMetre: 620,
  })
  const lines = [0.54, 0.459, 0.35, 0.54, 0.491, 0.513, 0.408, 0.49, 0.374]
  lines.forEach((w, i) => {
    const split = w * (0.52 + 0.18 * Math.cos(4 * i))
    const y = 1.453 - i * 0.055
    const h = i < 2 || i > 6 ? 0.025 : 0.017
    k.box((split - w) / 2, y, 0.38, split - 0.017, h, 0.005, 'enamel:#e8e5d6')
    k.box(split / 2, y, 0.38, w - split - 0.017, h, 0.005, 'enamel:#e8e5d6')
  })
}

function sideGate(k: Kit, s: number) {
  const x = s * 3.318
  // A shorter, pointed rank in the gaps below the waist rail.
  for (let i = 1; i < 12; i++) {
    const u = s * (2.441 + i * 0.142)
    k.box(u, 1.726, 0, 0.025, 3.303, 0.034, black)
    const spike = u + s * 0.071
    k.box(spike, 0.874, 0, 0.021, 1.509, 0.023, edge)
    k.cyl(spike, 1.679, 0, 0.003, 0.032, 0.112, edge, 5)
    if (i % 2) curl(k, u, 1.487, 0.027, s * 0.092, 0.085, 1)
  }
  for (const y of [0.121, 1.411, 1.562, 3.354, 3.437]) k.box(x, y, 0, 1.81, 0.045, 0.059, black)
  for (const t of sides) {
    k.box(s * 4.285 + t * 0.146, 1.878, 0, 0.053, 3.783, 0.077, black)
    curl(k, x + t * 0.531, 3.744, 0, t * 0.325, 0.334)
    curl(k, x + t * 0.183, 3.623, 0, t * 0.189, 0.189, 1)
    curl(k, s * 4.285 + t * 0.089, 3.86, 0, t * 0.125, 0.167, 1)
  }
  k.box(s * 4.285, 1.936, 0, 0.037, 3.966, 0.057, black)
  k.box(s * 4.285, 3.707, 0, 0.531, 0.051, 0.084, black)
  for (let i = 0; i < 7; i++) curl(k, s * 4.285, 1.613 + 0.322 * i, 0, s * 0.151, 0.178, i % 2)
  k.at(s * 4.285, 3.966, 0, 0, () => finial(k, 0))
  k.box(x, 4.024, 0, 0.961, 0.046, 0.066, black)
  backplate(k, x, 3.925, 0.448)
  k.box(x, 3.733, 0, 0.068, 0.573, 0.07, black)
  // The return rail sits on a low moss-darkened stone sill. Keep the
  // main opening, side threshold and crossing at their original levels.
  k.box(s * 4.285, 0.03, 0, 0.317, 0.199, 0.235, 'stone:#827954')
  k.box(s * 5.72, -0.025, 0, 2.56, 0.266, 0.186, 'stone:#625a41')
  for (let i = 0; i < 4; i++) {
    k.box(s * (4.76 + 0.64 * i), 0.136, 0, 0.637, 0.056, 0.211, i % 2 ? 'stone:#8a7f57' : 'stone:#7e7654')
  }
  for (let i = 1; i <= 19; i++) {
    const u = s * (4.44 + (2.56 * i) / 19)
    const width = i === 19 ? 0.058 : 0.029
    k.box(u, 0.972, 0, width, 1.636, width, black)
    k.cyl(u, 1.838, 0, 0.004, 0.035, 0.113, black, 5)
  }
  for (const y of [0.187, 1.641]) k.box(s * 5.72, y, 0, 2.56, 0.049, 0.065, black)
  k.at(s * 7, 1.779, 0, 0, () => finial(k, 0))
  curl(k, s * 4.806, 2.027, 0, s * 0.371, 0.401, 1)
  curl(k, s * 5.295, 1.822, 0, -s * 0.201, 0.201)
}

function openLeaf(k: Kit, s: number) {
  const [[x, z], [u, v]] = leaf(s)
  const w = Math.hypot(u - x, v - z)
  k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
    for (let i = 0; i <= 12; i++) {
      const width = i === 0 || i === 12 ? 0.058 : 0.029
      k.box((w * i) / 12, 2.025, 0, width, 3.79, width, black)
    }
    for (const y of [0.186, 1.413, 1.531, 3.68, 3.884]) k.box(w / 2, y, 0, w, 0.051, 0.063, black)
    for (let i = 0; i < 8; i++) curl(k, (w * (i + 0.5)) / 8, 3.774, 0, 0.119, 0.091, i % 2)
  })
}

function shelter(k: Kit) {
  const timber = 'wood:#29372d'
  const bead = 'wood:#46503f'
  k.box(0, 0.646, 0, 1.119, 1.418, 1.098, timber)
  // Clear sight through both rows of narrow lights, with the existing
  // meadow visible beyond the keeper’s hut.
  k.box(0, 1.765, 0, 1.064, 0.838, 1.043, 'plateGlass:#87998c')
  k.box(0, 2.285, 0, 1.119, 0.277, 1.098, timber)
  for (const s of sides) {
    for (const t of sides) k.box(0.531 * s, 1.214, t * 0.521, 0.095, 2.443, 0.095, bead)
    for (const x of [-0.32, -0.105, 0.105, 0.32]) {
      k.box(x, 0.723, 0.563 * s, 0.023, 1.19, 0.018, bead)
      k.box(0.569 * s, 0.723, x, 0.018, 1.19, 0.023, bead)
    }
    for (const x of [-0.183, 0.183]) {
      k.box(x, 1.743, 0.543 * s, 0.052, 0.856, 0.055, bead)
      k.box(0.554 * s, 1.743, x, 0.055, 0.856, 0.052, bead)
    }
  }
  for (const y of [0.088, 1.339, 2.142, 2.417]) k.box(0, y, 0, 1.199, 0.08, 1.18, bead)
  k.box(0, 2.46, 0, 1.26, 0.067, 1.26, black)
  k.cyl(0, 2.66, 0, 0.04, 0.935, 0.287, 'enamel:#606960', 4, 0, Math.PI / 4)
  k.box(0, 2.51, 0, 1.326, 0.057, 1.326, 'metal:#6e7771')
  for (const s of sides)
    for (const t of sides) k.rod(0, 2.816, 0, 0.654 * s, 2.538, 0.654 * t, 0.016, 'metal:#5a625f', 5)
  k.cyl(0, 2.831, 0, 0.036, 0.066, 0.07, edge, 8)
}

function approach(k: Kit) {
  const colours = ['wood:#736344', 'wood:#6e5d40', 'wood:#625538']
  posts.forEach(([x, z], i) => {
    const [u, v] = at(x, z)
    rigid(k, k.ground(u, v), () =>
      k.at(u, 0, v, yaw, () => {
        // Carry the grain into the damp foot rather than giving each
        // timber an identical raised dark shoe.
        const colour = colours[(i * 2 + Math.floor(i / 3)) % 3]
        for (let side = 0; side < 4; side++) {
          k.at(0, 0, 0, (side * Math.PI) / 2, () => {
            const a: P = [-0.087, -0.055, 0.087]
            const b: P = [0.087, -0.055, 0.087]
            const c: P = [0.087, 0.69, 0.087]
            const d: P = [-0.087, 0.69, 0.087]
            const foot = 0.31 + 0.07 * Math.sin(i + side)
            const u = (i + side) * 0.147
            k.tri(
              a,
              b,
              c,
              colour,
              [
                [u, 0],
                [u + 0.174, 0],
                [u + 0.174, 0.745],
              ],
              [foot, foot, 1]
            )
            k.tri(
              a,
              c,
              d,
              colour,
              [
                [u, 0],
                [u + 0.174, 0.745],
                [u, 0.745],
              ],
              [foot, 1, 1]
            )
          })
        }
        k.cyl(0, 0.708, 0, 0.08, 0.123, 0.037, 'wood:#776643', 4, 0, Math.PI / 4)
      })
    )
  })
}

export default {
  *paint(k) {
    const level = k.ground(...centre) + 0.028
    const gate = (draw: () => void) => rigid(k, level, () => k.at(centre[0], 0, centre[1], yaw, draw))
    gate(() => overthrow(k))
    yield
    for (const s of sides) {
      gate(() => k.at(s * 2.12, 0, 0, 0, () => pier(k)))
      yield
      gate(() => {
        sideGate(k, s)
        openLeaf(k, s)
      })
      yield
    }
    const [x, z] = at(...booth)
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => shelter(k)))
    approach(k)
  },
} satisfies Place
