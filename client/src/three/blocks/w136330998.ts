import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, iron, panel, sides } from './oldPress'

// The street wall w136331002 already runs along the southern edge.
// The 1 m survey shows a low roof dropping into the yard, not a house.
// https://www.greatercambridgeplanning.org/media/cc4dc5wr/mill-lane-site-analysis.pdf#page=22
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const steel = 'metal:#626665'

// Richard Hollick's 2025 view from Mill Lane shows the warehouse on
// the left, Walker's range behind, and the old Press arms over the gate.
// https://rhollick.wordpress.com/2025/12/15/hinc-lucem-et-pocula-sacra/
// https://capturingcambridge.org/centre/mill-lane/17-mill-lane/
function serviceGate(k: Kit) {
  const brick = 'stock:#af9e85'
  const cap = 'slate:#706963'
  const cast = 'metal:#5c6063'
  const wood = 'enamel:#493e37'
  // The physical wall w136331002 turns at (-23.33, 251.48), 44 mm
  // behind the straight lintel. Hinge the leaves along its two chords
  // so the faces just cover the existing 420 mm wide coping.
  const seam = 0.165
  const setback = 0.0444
  for (const s of sides) {
    k.box(s * 2.302, 1.859, -0.004, 0.421, 4.528, 0.466, brick)
    const yaw = -Math.atan(setback / (s * 2.501 - seam))
    k.at(seam, 0, -setback, yaw, () => {
      const width = 2.104 - s * seam
      const pitch = width / 13
      for (let i = 0; i < 13; i++) {
        const t = (i + 0.5) / 13
        const h = 2.555 + 0.409 * t * t
        const x = s * width * t
        k.box(x, (h - 0.35) / 2, 0, pitch, h + 0.35, 0.447, wood)
        panel(k, x + s * pitch * 0.419, 1.386, 0.236, 0.015, 2.136, '#302d2a')
        k.box(x, h, 0, pitch + 0.024, 0.063, 0.476, iron, 0, 0, s * t * 0.372)
      }
      for (const y of [0.476, 1.863]) {
        k.box(s * width * 0.795, y, 0.229, width * 0.409, 0.072, 0.032, iron)
        k.box((s * width) / 2, y, -0.228, width, 0.11, 0.035, iron)
      }
      k.box(s * 0.053, 1.186, 0.225, 0.094, 2.513, 0.029, iron)
    })
  }
  k.box(seam, 1.208, 0.187, 0.36, 0.157, 0.034, 'metal:#534c43')
  k.box(0, 3.487, -0.041, 4.413, 0.418, 0.464, 'portland:#a59b8b')
  k.box(0, 3.908, -0.024, 5.034, 0.441, 0.449, brick)
  k.box(0, 4.121, -0.038, 5.101, 0.085, 0.577, cap)
  for (let i = -7; i <= 7; i++) k.box(i * 0.321, 3.766, 0.182, 0.211, 0.122, 0.17, 'stock:#977f67')
  k.box(0, 4.329, -0.039, 1.884, 0.474, 0.381, brick)
  for (const z of [0.154, -0.232]) {
    const s = Math.sign(z)
    k.tri([-s * 0.942, 4.562, z], [s * 0.942, 4.562, z], [0, 4.854, z], brick)
  }
  for (const s of sides) {
    k.box(s * 0.955, 4.344, -0.025, 0.097, 0.524, 0.464, cap, 0, 0, s * 0.121)
    k.box(s * 0.471, 4.709, -0.039, 1.029, 0.104, 0.461, cap, 0, 0, -s * 0.306)
  }
  // The shield and two halves of the motto are cast in one dark relief.
  k.box(0, 4.265, 0.195, 1.521, 0.427, 0.101, cast)
  k.tri([-0.761, 4.47, 0.229], [0.761, 4.47, 0.229], [0, 4.709, 0.229], cast)
  k.box(0, 4.411, 0.258, 0.482, 0.416, 0.072, 'metal:#47494a')
  k.tri([-0.241, 4.219, 0.291], [0, 4.078, 0.291], [0.241, 4.219, 0.291], cast)
  k.box(0, 4.391, 0.298, 0.061, 0.537, 0.039, 'metal:#82817b')
  k.box(0, 4.419, 0.296, 0.496, 0.068, 0.041, 'metal:#82817b')
  for (const s of sides) {
    for (const y of [4.297, 4.523]) k.box(s * 0.133, y, 0.309, 0.091, 0.058, 0.047, cast)
    k.sign(
      s * 0.494,
      4.326,
      0.263,
      0.464,
      0.136,
      s < 0 ? 'HINC LUCEM ET' : 'POCULA SACRA',
      '#5d6063',
      '#afb2b1',
      0,
      { font: 'serif', border: false, raised: true }
    )
  }
}

export default {
  id: 'w136330998',
  name: 'Old Press service gate and yard shelter',
  view: [-17.84, 256.82, -19.591, 250.368, 2.417],
  wall: 'stock:#bcaa90',
  roof: 'metal:#969b9a',
  eaves: 2.106,
  roofRise: 0.384,
  mass(k, { points }) {
    const [x, z] = points[0],
      [u, v] = points[3]
    const w = Math.hypot(u - x, v - z)
    const [endX, endZ] = [-25.87, 252.29]
    k.at((x + endX) / 2, 0, (z + endZ) / 2, Math.atan2(endZ - z, x - endX), () => serviceGate(k))
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      // Set the rear brickwork inside the existing coping. Only the
      // end piers and shallow sheet roof stand clear on the lane side.
      k.box(0, 1.052, -0.372, w - 0.49, 2.452, 0.256, 'stock:#b7a384')
      k.box(0, 2.276, -0.332, w - 0.44, 0.114, 0.318, aged)
      for (const s of sides) {
        const a = s * (w / 2 - 0.271)
        k.box(a, 1.325, -0.304, 0.486, 2.884, 0.667, 'stock:#c2ae93')
        k.box(a, 2.756, -0.301, 0.619, 0.18, 0.777, aged)
        k.box(a, 2.91, -0.303, 0.514, 0.17, 0.686, 'portland:#cfc2aa')
        for (const y of [0.537, 1.069]) k.box(a, y, -1.639, 0.101, 0.091, 2.577, iron)
      }
      const rake = -0.147
      k.box(0, 2.313, -1.55, w - 0.755, 0.09, 2.579, 'metal:#959793', rake)
      k.box(0, 2.091, -2.841, w - 0.654, 0.123, 0.117, steel)
      for (let i = -9; i <= 9; i++) k.box(i * 0.508, 2.362, -1.56, 0.038, 0.039, 2.561, steel, rake)
      for (const i of [-2, -1, 0, 1, 2]) {
        const a = i * 2.411
        k.box(a, 1.036, -2.721, 0.093, 2.233, 0.084, iron)
        k.box(a, 2.227, -1.525, 0.088, 0.124, 2.52, steel, rake)
        k.box(a, 1.827, -2.439, 0.066, 0.067, 0.727, steel, 0.757)
        k.box(a, 0.106, -2.721, 0.26, 0.212, 0.239, aged)
      }
      // Outer rails keep the occupied rack strip distinct from the paving.
      for (const y of [0.536, 1.073]) k.box(0, y, -2.813, w - 0.418, 0.081, 0.086, steel)
      // Tubular hoops fill the occupied strip against the back wall.
      for (let i = -4; i <= 4; i++) {
        const a = i * 1.052
        for (const z of [-1.322, -2.283]) k.box(a, 0.414, z, 0.058, 0.989, 0.058, steel)
        k.box(a, 0.915, -1.802, 0.058, 0.063, 1.023, steel)
      }
    })
    return true
  },
} satisfies BuildingDetail
