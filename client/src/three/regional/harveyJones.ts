import type { Kit } from '../kit'
import { panel, sheet, stroke, type Point } from '../blocks/botolphMasonry'
import { disc } from './downingWest'
import { ellipse } from './millPanels'
import { sheet as face } from './placeParts'
import { cup } from './shopProps'
import { horizontal } from './stationJoinery'

// Harvey Jones, 44 Regent Street. Reopening photographs and estimates in
// tools/buildings/sites/w191546277.json. X runs towards the adjacent shop.
const navy = '#21283a',
  brass = 'metal:#c99c61',
  chalk = '#ede7de',
  walnut = '#845b3f',
  slate = '#343239',
  glass = 'plateGlass:#adbdc5',
  marble = 'honedStone:#faf2e9'

function frontage(k: Kit, w: number) {
  const x = 2.19
  k.box(w / 2, 3.427, 0.144, w, 0.932, 0.122, navy)
  k.sign(w / 2, 3.407, 0.212, 2.19, 0.39, 'HARVEY JONES', 'transparent', '#e3bc87', 0, {
    weight: 400,
    border: false,
    raised: true,
    height: 0.95,
  })
  for (const [a, b] of [
    [0.14, x - 0.431],
    [x + 0.431, w - 0.13],
  ]) {
    const u = (a + b) / 2
    k.box(u, 0.103, -0.13, b - a, 0.614, 0.352, 'stock:#e5c29d')
    k.box(u, 0.429, -0.122, b - a, 0.064, 0.439, navy)
    panel(k, u, 1.719, -0.136, b - a, 2.536, glass)
  }
  for (const u of [0.075, w - 0.069]) k.box(u, 1.427, -0.083, 0.15, 3.35, 0.382, navy)
  k.box(w / 2, 3.005, -0.066, w, 0.186, 0.34, navy)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.439, 1.45, -0.123, 0.078, 3.056, 0.22, navy)
    k.box(x + s * 0.369, 1.235, -0.161, 0.055, 2.115, 0.088, navy)
  }
  k.box(x, 0.022, -0.116, 0.8, 0.271, 0.294, 'honedStone:#bfb7a9')
  k.box(x, 0.308, -0.161, 0.796, 0.312, 0.088, navy)
  k.box(x, 0.367, -0.107, 0.263, 0.079, 0.03, brass)
  k.box(x, 0.371, -0.089, 0.228, 0.044, 0.016, '#654430')
  for (const z of [-0.096, -0.226]) k.box(x + 0.367, 1.113, z, 0.052, 0.365, 0.05, brass)
  panel(k, x, 1.351, -0.161, 0.686, 1.78, glass)
  k.box(x, 2.292, -0.132, 0.812, 0.114, 0.17, navy)
  panel(k, x, 2.639, -0.136, 0.802, 0.591, glass)
  k.sign(x, 2.632, -0.126, 0.206, 0.202, 'HJ', 'transparent', '#ead9b7', 0, { weight: 400, height: 0.91 })
  // The large stone vase stands inside the right-hand window.
  k.box(w - 0.798, 0.262, -0.426, 1.28, 0.362, 0.313, chalk)
  cup(k, w - 0.355, 0.698, -0.448, 0.129, 0.081, 0.51, 'honedStone:#d2c5ad', 10)
  cup(k, w - 0.355, 0.998, -0.448, 0.087, 0.129, 0.09, 'honedStone:#d2c5ad', 10)
  face(
    k,
    disc(w - 0.355, -0.448, 0.068, 10).map(([x, z]): Point => [x, 1.046, z]),
    '#605747'
  )
}

function cabinets(k: Kit, w: number, n: number, paint: string) {
  k.box(0, 0.067, 0.29, w, 0.134, 0.492, '#514b45')
  k.box(0, 0.486, 0.289, w, 0.744, 0.578, paint)
  k.box(0, 0.881, 0.32, w + 0.013, 0.053, 0.65, marble)
  const width = w / n
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * width
    panel(k, x, 0.484, 0.581, width - 0.016, 0.719, paint, 1.12)
    panel(k, x, 0.484, 0.585, width - 0.121, 0.602, paint, 0.93, 0.68)
    k.box(x, 0.755, 0.611, 0.089, 0.024, 0.054, brass)
  }
}

// The front display has a broad arched marble recess beside a tall
// open appliance cupboard. Shelves span the chord at each height.
function coffee(k: Kit) {
  const green = '#293a37'
  cabinets(k, 3.02, 5, green)
  panel(k, 0, 1.888, 0.018, 3.016, 2.08, 'honedStone:#e2c4ac')
  const arc = (i: number, z: number): Point => {
    const a = (i * Math.PI) / 20
    return [1.484 * Math.cos(a), 1.109 + 1.475 * Math.sin(a), z]
  }
  for (let i = 0; i < 20; i++) {
    const a = arc(i, 0.314),
      b = arc(i + 1, 0.314)
    sheet(k, a, [a[0], 2.983, 0.314], [b[0], 2.983, 0.314], b, chalk)
    sheet(k, b, a, arc(i, 0.015), arc(i + 1, 0.015), '#dbc6ae')
  }
  for (const s of [-1, 1]) k.box(s * 1.516, 1.94, 0.16, 0.068, 2.08, 0.312, chalk)
  for (const [y, span] of [
    [1.49, 2.879],
    [1.936, 2.49],
  ])
    k.box(0, y, 0.178, span, 0.024, 0.325, walnut)
  for (let i = 0; i < 4; i++) {
    const x = 0.43 + i * 0.129
    panel(k, x, 1.999, 0.214, 0.018, 0.107, brass)
    cup(k, x, 2.089, 0.214, 0.051, 0.023, 0.086, '#ba8862')
  }
  cup(k, -0.524, 2.008, 0.169, 0.036, 0.096, 0.129, brass)
  cup(k, -0.524, 2.114, 0.169, 0.039, 0.027, 0.09, brass)
  cup(k, -0.206, 1.557, 0.194, 0.102, 0.063, 0.121, '#996f50')
  for (const [x, z] of disc(-0.206, 0.194, 0.126, 8, 0.092)) {
    k.tri([-0.206, 1.56, 0.194], [x, 1.731, z], [x - 0.078, 1.68, z + 0.033], '#657240')
  }
  // Espresso machine and its drip tray.
  k.box(1.033, 1.098, 0.441, 0.307, 0.36, 0.242, chalk)
  k.box(1.033, 1.081, 0.568, 0.233, 0.234, 0.027, slate)
  k.box(1.033, 1.205, 0.587, 0.274, 0.082, 0.091, 'metal:#d7c9b6')
  k.box(1.033, 0.942, 0.542, 0.312, 0.063, 0.22, slate)
  k.at(-2.07, 0, 0, 0, () => {
    cabinets(k, 1.017, 2, green)
    k.box(0, 1.791, 0.072, 1, 1.78, 0.104, '#66422f')
    for (const s of [-1, 1]) k.box(s * 0.476, 1.762, 0.331, 0.096, 1.72, 0.563, green)
    k.box(0, 2.768, 0.329, 1.062, 0.411, 0.608, green)
    for (const y of [1.223, 1.788, 2.12]) k.box(0, y, 0.344, 0.878, 0.038, 0.445, walnut)
    k.box(0, 1.5, 0.397, 0.687, 0.501, 0.401, '#211d20')
    k.box(0, 1.653, 0.611, 0.629, 0.023, 0.051, 'metal:#aca49a')
    for (let i = 0; i < 5; i++)
      cup(k, -0.324 + i * 0.163, 1.903, 0.415, 0.057, 0.057, 0.189, i % 2 ? brass : '#8d6844')
  })
}

function island(k: Kit) {
  k.box(0, 0.424, 0, 1.069, 0.848, 2.247, '#211f24')
  for (const s of [-1, 1]) {
    k.box(s * 0.26, 0.46, 1.131, 0.51, 0.732, 0.032, slate)
    panel(k, s * 0.26, 0.46, 1.15, 0.44, 0.662, '#2a282d')
    for (let i = -1; i <= 1; i++) k.box(s * 0.547, 0.46, i * 0.743, 0.034, 0.732, 0.733, slate)
  }
  k.box(0, 0.906, 0, 1.198, 0.13, 2.353, marble)
  // Continue the stone veins over the front edge.
  for (const [x, dx] of [
    [-0.403, 0.083],
    [-0.36, 0.04],
    [0.254, -0.103],
  ]) {
    const p: Point = [x, 0.973, 1.178],
      q: Point = [x + dx * 0.43, 0.973, 1.178]
    k.tri(p, q, [x - 2 * dx, 0.973, 0.592], '#a9a2a1')
    k.tri(p, q, [x + dx, 0.842, 1.178], '#807c7c')
  }
  horizontal(k, 0, 0.981, -0.249, 0.637, 0.756, 'glass:#323238')
  horizontal(k, 0, 0.987, 0.442, 0.42, 0.426, 'metal:#a29482')
  cup(k, -0.177, 1.083, 0.881, 0.093, 0.071, 0.22, slate)
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.088 - 0.177,
      y = 1.55 - 0.062 * Math.abs(i)
    stroke(k, -0.177, 1.161, x, y, 0.868, 0.018, '#655c36')
    for (const s of [-1, 1])
      k.tri([x, y - 0.116, 0.868], [x + s * 0.072, y, 0.918], [x, y + 0.116, 0.864], '#6c784c')
  }
  k.cyl(0.11, 1.01, -1.261, 0.525, 0.525, 0.052, '#51392e', 18)
  cup(k, 0.11, 0.493, -1.374, 0.066, 0.084, 0.984, '#342722', 8)
  for (const x of [-0.282, 0.492]) {
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        k.box(x + s * 0.166, 0.34, -1.941 + t * 0.166, 0.04, 0.682, 0.04, slate, -t * 0.073, 0, s * 0.073)
    k.cyl(x, 0.702, -1.941, 0.249, 0.224, 0.079, '#d7bf9e', 12)
    k.box(x, 0.895, -2.138, 0.439, 0.321, 0.104, '#e2d2b8')
  }
}

// Salt-coloured range, return counter and pink laundry further in.
function range(k: Kit) {
  for (const s of [-1, 1]) k.at(s * 1.04, 0, 0, 0, () => cabinets(k, 1.111, 2, chalk))
  k.box(0, 0.475, 0.324, 0.956, 0.863, 0.645, '#242025')
  for (const s of [-1, 1]) {
    panel(k, s * 0.229, 0.411, 0.659, 0.369, 0.295, 'glass:#474348')
    k.box(s * 0.229, 0.624, 0.672, 0.389, 0.023, 0.047, 'metal:#bdb8ae')
  }
  for (let i = -4; i <= 4; i++) ellipse(k, i * 0.096, 0.773, 0.654, 0.033, 0.033, '#bab1a3', 8)
  k.box(0, 1.512, 0.124, 3.192, 0.026, 0.24, marble)
  k.box(0, 2.239, 0.209, 1.168, 1.447, 0.423, marble)
  k.box(1.231, 1.717, 0.078, 0.351, 0.39, 0.038, walnut)
  k.box(1.231, 1.954, 0.078, 0.062, 0.126, 0.038, walnut)
  k.box(0, 0.454, 1.867, 3.114, 0.908, 0.844, '#d8d3cc')
  k.box(0, 0.928, 1.875, 3.264, 0.048, 0.929, marble)
  for (const x of [-0.601, 0.601]) {
    panel(k, x, 2.555, 1.867, 0.024, 0.83, brass)
    cup(k, x, 2.072, 1.867, 0.05, 0.148, 0.225, '#f8d699')
  }
  k.rod(0.513, 0.946, 2.138, 0.513, 1.308, 2.138, 0.019, brass)
  k.rod(0.513, 1.302, 2.138, 0.513, 1.302, 1.946, 0.019, brass)
  k.rod(0.513, 1.302, 1.946, 0.513, 1.212, 1.946, 0.019, brass)
  k.box(-2.477, 1.306, 0.288, 1.604, 2.612, 0.573, '#b99491')
  for (const x of [-2.805, -2.145]) {
    panel(k, x, 1.081, 0.603, 0.633, 0.821, '#ede8df')
    ellipse(k, x, 1.021, 0.617, 0.255, 0.255, slate, 12)
    ellipse(k, x, 1.021, 0.623, 0.203, 0.203, 'glass:#262833', 12)
    panel(k, x, 2.034, 0.603, 0.636, 0.947, '#bc9a98', 1, 0.88)
  }
}

export function harveyJones(k: Kit, bay: number) {
  frontage(k, bay)
  // The room widens behind the end of the neighbouring window case.
  k.box(2.602, 0.013, -7.043, 4.928, 0.139, 13.795, 'honedStone:#c0b7aa')
  k.box(2.602, 3.033, -7.145, 4.928, 0.128, 13.591, chalk)
  k.box(bay / 2, 3.033, -0.24, bay, 0.128, 0.222, chalk)
  k.box(0.159, 1.527, -7.043, 0.111, 2.953, 13.795, chalk)
  k.box(5.034, 1.527, -7.145, 0.111, 2.953, 13.591, chalk)
  k.box((bay + 5.04) / 2, 1.521, -0.393, 5.04 - bay + 0.071, 2.913, 0.121, chalk)
  k.box(bay - 0.059, 1.521, -0.339, 0.112, 2.913, 0.179, chalk)
  k.box(2.602, 1.527, -13.887, 4.928, 2.953, 0.107, '#65434b')
  k.at(0, 0.083, 0, 0, () => {
    // Recessed lights and joints are flush with the suspended ceiling.
    for (let i = 1; i < 8; i++) horizontal(k, 0.196 + i * 0.6, 2.88, -7.125, 0.012, 13.508, '#bcafa1')
    for (let i = 1; i <= 22; i++) horizontal(k, 2.588, 2.879, -0.218 - i * 0.6, 4.791, 0.012, '#bcafa1')
    for (const x of [1.097, 3.496])
      for (let i = 0; i < 7; i++)
        face(
          k,
          disc(x, -1.118 - 1.8 * i, 0.073, 8).map(([u, z]): Point => [u, 2.868, z]),
          '!#fff3d6'
        )
    k.at(4.978, 0, -2.131, -Math.PI / 2, () => coffee(k))
    k.at(1.41, 0, -2.041, 0, () => island(k))
    k.at(4.978, 0, -7.295, -Math.PI / 2, () => range(k))
    k.at(0.211, 0, -7.371, Math.PI / 2, () => {
      cabinets(k, 3.894, 6, '#64424b')
      for (const x of [-1.377, 1.377]) k.box(x, 1.759, 0.241, 1.112, 1.662, 0.472, '#674049')
      for (const y of [1.458, 1.941]) k.box(0, y, 0.149, 1.678, 0.042, 0.293, walnut)
    })
    // Consultation table, banquette and cabinetry samples in the back room.
    k.box(2.53, 0.232, -13.399, 3.445, 0.464, 0.824, '#bd927d')
    k.box(2.53, 0.702, -13.718, 3.445, 0.656, 0.191, '#ac7c6a')
    k.box(2.53, 0.732, -12.362, 2.64, 0.074, 1.1, walnut)
    for (const x of [1.49, 3.57]) k.box(x, 0.354, -12.362, 0.086, 0.708, 0.883, slate)
    for (const [i, c] of [chalk, '#ccd0be', '#9b8a69', '#754555', '#434f4a', slate].entries()) {
      const x = 1.232 + i * 0.521
      panel(k, x, 1.789, -13.819, 0.482, 0.74, c, 1, 0.75)
      panel(k, x, 1.53, -13.812, 0.152, 0.024, brass)
    }
  })
}
