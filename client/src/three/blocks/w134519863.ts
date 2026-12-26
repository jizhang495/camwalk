import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { both, brass, display, gauged, iron, lights, sill, step } from './peasHillFronts'
import type { BuildingDetail, Elevation } from './types'

// BenetStreet.tsx draws the photographed restaurant and its entrance on
// w134519866. Continue its joinery to the mapped Corpus Christi gate,
// leaving the only shop sign and the existing public approach in place.
// https://www.openstreetmap.org/node/1620675011
const id = 'w134519863'
const blue = '#212b32'
const trim = '#354049'
const stone = 'portland:#d8c5a2'

// Thin scrolls in the iron guards. Use flat ribbons for the small curves.
function ring(k: Kit, x: number, y: number, z: number, rx: number, ry: number) {
  const p = (i: number, t: number): [number, number, number] => [
    x + (rx + t) * Math.cos((i * Math.PI) / 7),
    y + (ry + t) * Math.sin((i * Math.PI) / 7),
    z,
  ]
  for (let j = 0; j < 14; j++) {
    k.tri(p(j, 0), p(j, 0.018), p(j + 1, 0.018), iron)
    k.tri(p(j, 0), p(j + 1, 0.018), p(j + 1, 0), iron)
  }
}

function guard(k: Kit, x: number, y: number) {
  k.box(x, y, 0.219, 1.627, 0.078, 0.458, iron)
  for (const v of [0.145, 0.667]) k.box(x, y + v, 0.426, 1.641, 0.032, 0.046, iron)
  for (const s of both) {
    k.box(x + s * 0.795, y + 0.37, 0.426, 0.043, 0.716, 0.043, iron)
    k.box(x + s * 0.795, y + 0.667, 0.211, 0.048, 0.049, 0.448, iron)
    k.box(x + s * 0.795, y + 0.357, 0.203, 0.023, 0.621, 0.025, iron)
    k.box(x + s * 0.296, y + 0.358, 0.414, 0.017, 0.638, 0.021, iron)
    ring(k, x + s * 0.535, y + 0.396, 0.439, 0.218, 0.232)
    ring(k, x + s * 0.538, y + 0.444, 0.448, 0.126, 0.157)
  }
  ring(k, x, y + 0.401, 0.439, 0.276, 0.239)
  k.box(x, y + 0.383, 0.418, 0.018, 0.746, 0.022, iron)
}

function passage(k: Kit, face: Elevation) {
  // Closed iron gate n1620675011 with radial transom. It is private,
  // and the underlying mapped wall remains the collision boundary.
  const x = 3.217
  const base = step(k, id, face, x, 1.274)
  k.box(x, 1.521, 0.038, 1.229, 3.324, 0.063, '#111518')
  for (let i = -5; i <= 5; i++) {
    const u = x + i * 0.103
    k.box(u, (base + 2.557) / 2, 0.137, 0.021, 2.557 - base, 0.028, 'enamel:#404042')
    k.box(u, base + 0.328, 0.147, 0.036, 0.437, 0.026, iron)
    const dx = i * 0.109
    const dy = Math.sqrt(1 - (i / 5.17) ** 2) * 0.587
    k.box(x + dx / 2, 2.559 + dy / 2, 0.141, 0.019, Math.hypot(dx, dy), 0.023, trim, 0, 0, -Math.atan2(dx, dy))
  }
  for (const y of [base + 0.091, base + 1.076, base + 1.238, 2.542, 3.184])
    k.box(x, y, 0.162, 1.213, 0.053, 0.052, trim)
  for (const s of both) k.box(x + s * 0.605, 1.613, 0.117, 0.074, 3.318, 0.177, blue)
  k.box(x - 0.479, base + 1.151, 0.193, 0.063, 0.219, 0.034, brass)
  k.box(x - 0.424, base + 1.174, 0.211, 0.133, 0.035, 0.042, iron)
}

function shopReturn(k: Kit, face: Elevation) {
  const w = face.w
  k.box(0, 1.71, 0.015, w, 4.019, 0.071, blue)
  for (const x of [-3.773, -0.636, 2.467, 3.836]) {
    k.box(x, 1.621, 0.107, 0.146, 3.633, 0.194, blue)
    k.box(x, 1.631, 0.189, 0.086, 3.281, 0.061, trim)
    k.box(x, 0.187, 0.118, 0.174, 0.514, 0.222, blue)
    k.box(x, 3.227, 0.144, 0.168, 0.148, 0.227, trim)
  }
  for (const x of [-2.197, 0.913]) {
    display(k, x, 0.705, 2.819, 2.517, blue, 3)
    k.box(x, 0.379, 0.061, 2.789, 0.457, 0.061, trim)
    k.box(x, 0.379, 0.107, 2.641, 0.323, 0.059, blue)
    k.box(x, 1.211, 0.103, 2.701, 0.062, 0.137, '#ab8355')
    for (const s of both) {
      const u = x + s * 0.841
      k.box(u, 2.788, 0.099, 0.011, 0.814, 0.016, iron)
      k.tri([u - 0.183, 2.367, 0.146], [u + 0.183, 2.367, 0.146], [u, 2.549, 0.091], '#928672')
      k.box(u, 2.339, 0.125, 0.273, 0.028, 0.083, '!#ffdfab')
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = 1.331 + i * 0.295,
      h = i === 1 ? 0.44 : 0.337
    k.box(x, 1.239 + h / 2, 0.132, 0.263, h, 0.027, '#d6c4a4')
    for (let j = 1; j < 5; j++) panel(k, x, 1.239 + (h * j) / 5, 0.151, j % 2 ? 0.151 : 0.216, 0.013, '#79624c')
  }
  passage(k, face)
  for (const [y, h, d] of [
    [3.347, 0.091, 0.205],
    [3.561, 0.386, 0.179],
    [3.791, 0.133, 0.291],
    [3.908, 0.099, 0.307],
  ])
    k.box(0, y, d / 2 - 0.044, w, h, d, y > 3.9 ? stone : blue)
  for (let j = 0; j < 13; j++) {
    const x = -3.511 + j * 0.484
    k.box(x, 3.675, 0.224, 0.039, 0.124, 0.046, iron)
    k.cyl(x, 3.594, 0.225, 0.04, 0.033, 0.072, '!#ffdc9f', 7)
  }
}

export default {
  id,
  name: 'Bene’t Street iron gate and balconies',
  view: [64.74, 0.066, 62, -5, 2.692],
  wall: 'stock:#f2d8b1',
  roof: 'slate:#998e83',
  eaves: 9.641,
  roofRise: 2.046,
  facade(k, face) {
    if (face.z < -6) return true
    shopReturn(k, face)
    for (const x of [-1.852, 1.623]) {
      for (const [base, h, rows] of [
        [4.244, 1.963, 6],
        [7.383, 1.382, 4],
      ]) {
        lights(k, x, base + h / 2, 1.247, h, 3, rows)
        sill(k, x, base, 1.247, stone)
        gauged(k, x, base + h, 1.247, '#bd8f69', '#d4b38a')
        guard(k, x, base - 0.063)
      }
    }
    for (const y of [9.075, 9.611]) k.box(0, y, 0.032, face.w, 0.123, 0.168, stone)
    k.cyl(-3.802, 6.792, 0.109, 0.054, 0.054, 5.666, 'metal:#706a61', 8)
    return true
  },
} satisfies BuildingDetail
