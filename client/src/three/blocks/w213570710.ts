import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { furness } from '../regional/hillsPavilions'
import { sheet, type P3 } from '../regional/placeParts'
import { quad } from '../regional/wychfieldParts'

// The Furness house, 8B Hills Avenue. The long path runs past Keelson
// to a low black roof in the trees. The west door and the south windows
// use the 2002 archive view. The living room has the later dark interior grid.
const { width, end, wing } = furness
const beam = 'weatheredOak:#332a29'
const steel = 'metal:#294e75'
const panel = 'enamel:#e1e2d9'
const dark = '#282729'
const glass = 'plateGlass:#728994'

// Two circular lights through a white door. The square corners of
// each panel fall on the diagonal rays of the matching annulus.
function doorway(k: Kit) {
  const x = 2.2845,
    r = 0.4395
  const panelPart = (y: number) => {
    const point = (i: number, radius: number, z: number): P3 => {
      const a = (i * Math.PI) / 12
      const c = Math.cos(a),
        s = Math.sin(a)
      const length = radius || r / Math.max(Math.abs(c), Math.abs(s))
      return [x + length * c, y + length * s, z]
    }
    for (let i = 0; i < 24; i++) {
      const j = i + 1
      sheet(k, [point(i, 0.26, 0), point(i, 0, 0), point(j, 0, 0), point(j, 0.26, 0)], panel)
      sheet(k, [point(i, 0.26, 0), point(j, 0.26, 0), point(j, 0.26, -0.041), point(i, 0.26, -0.041)], dark)
      k.tri([x, y, -0.041], point(i, 0.26, -0.041), point(j, 0.26, -0.041), glass)
    }
  }
  panelPart(0.989)
  panelPart(1.958)
  for (const [a, b] of [
    [0.369, 0.989 - r],
    [0.989 + r, 1.958 - r],
    [1.958 + r, 2.524],
  ])
    quad(k, x - r, x + r, a, b, 0, panel)
  k.box(2.627, 1.462, 0.043, 0.128, 0.026, 0.063, 'metal:#a39984')
  k.box(x, 0.358, 0, 0.934, 0.069, 0.121, beam)
}

function ribbon(k: Kit, divisions: number[], clear: number, door = -1) {
  const span = divisions.at(-1)!
  k.box(span / 2, 0.107, -0.083, span, 0.631, 0.15, dark)
  k.box(span / 2, 2.619, -0.021, span, 0.192, 0.118, beam)
  for (const [i, l] of divisions.entries()) {
    k.box(l, 1.459, 0.033, 0.051, 2.134, 0.088, steel)
    if (i === door || i === divisions.length - 1) continue
    const r = divisions[i + 1]
    quad(k, l, r, 0.401, 0.98, -0.019, panel)
    quad(k, l, r, 0.98, 2.54, -0.02, i < clear ? glass : 'glass:#506367')
    for (const y of [0.421, 0.974, 1.488, 2.003]) k.box((l + r) / 2, y, 0.017, r - l, 0.043, 0.064, steel)
  }
}

function structure(k: Kit) {
  ribbon(k, [0, 1.845, 2.724, 4.551, width], 4, 1)
  doorway(k)
  const span = -end / 8
  k.at(width, 0, 0, Math.PI / 2, () =>
    ribbon(
      k,
      Array.from({ length: 9 }, (_, i) => i * span),
      3
    )
  )
  k.at(width, 0, end, Math.PI, () => ribbon(k, [0, 2.413, 4.826, 7.239, 9.652], 0))
  // The stepped north edge is more private.
  k.at(0, 0, wing, -Math.PI / 2, () => ribbon(k, [0, 2.641, 5.282, -wing], 0))
  k.box(-1.526, 1.304, wing - 0.086, 3.052, 2.848, 0.172, beam)
  k.box(-2.984, 1.304, (end + wing) / 2, 0.136, 2.848, wing - end, beam)
  // The main perimeter beams stand proud of the edge of the roof.
  k.box(3.316, 2.87, end / 2, 7.59, 0.432, -end + 0.72, dark)
  k.box(-2.0075, 2.87, (end + wing) / 2, 3.057, 0.432, wing - end + 0.72, dark)
  k.box(3.544, 2.986, 1.054, 8.651, 0.317, 0.18, beam)
  k.box(7.756, 2.993, (end + 0.628) / 2, 0.197, 0.316, -end + 1.576, beam)
  for (let i = 0; i <= 8; i++) {
    const z = -i * span
    k.box(7.15, 2.714, z, 1.578, 0.225, 0.164, beam)
    if (i < 8) k.box(7.173, 2.861, z - span / 2, 1.164, 0.106, span, beam)
  }
  for (const x of [0, 1.845, 4.551, width]) k.box(x, 2.716, 0.491, 0.146, 0.219, 1.352, beam)
  k.box(3.508, 2.86, 0.672, 8.57, 0.12, 0.72, beam)
  k.box(3.2, 3.128, -3.194, 2.752, 0.094, 4.893, 'metal:#545553')
  // The deck wraps the glazed corner.
  const board = 'weatheredOak:#958879'
  k.box(3.51, 0.153, 0.642, 8.74, 0.198, 1.393, board)
  k.box(7.231, 0.154, end / 2, 1.29, 0.2, -end + 0.01, board)
  quad(k, -0.829, 7.87, 0.11, 0.12, 1.341, '#5c5146')
  for (let i = 1; i < 9; i++) {
    const across = 0.144 * i
    k.box(3.51, 0.253, across, 8.72, 0.006, 0.012, '#776959')
    k.box(width + across, 0.255, end / 2, 0.012, 0.007, -end, '#776959')
  }
}

function interior(k: Kit) {
  // The low spandrels reveal a strip of floor beneath the seating.
  k.box(3.299, 0.362, -3.988, 6.6, 0.087, 7.989, 'weatheredOak:#c6a16f')
  k.box(0.196, 1.502, -3.94, 0.118, 2.389, 7.881, '#ddd6c4')
  k.box(3.281, 1.514, -7.876, 6.522, 2.398, 0.148, '#c4b7a2')
  k.box(3.289, 2.649, -3.933, 6.477, 0.123, 7.862, '#dddcce')
  for (let i = 0; i <= 3; i++) {
    const z = -i * 2.615
    k.box(3.269, 2.49, z, 6.491, 0.176, 0.132, dark)
    k.box(6.51, 1.505, z, 0.105, 2.326, 0.113, dark)
  }
  k.box(3.337, 0.418, -3.57, 3.967, 0.018, 3.358, '#c6bdb0')
  k.box(3.491, 0.667, -5.508, 3.772, 0.37, 0.92, '#d4cbbc')
  for (let i = 0; i < 3; i++) {
    const x = 2.252 + i * 1.24
    k.box(x, 1.037, -5.835, 1.196, 0.533, 0.205, '#e2d8ca', -0.129)
    k.box(x, 0.824, -5.421, 1.213, 0.15, 0.764, '#f0eee2')
  }
  k.box(3.336, 0.848, -3.546, 1.546, 0.075, 0.771, dark)
  for (const x of [2.681, 3.974]) k.box(x, 0.628, -3.55, 0.064, 0.401, 0.6, dark)
  for (let i = 0; i <= 6; i++) k.box(0.49 + i * 0.957, 1.482, -7.449, 0.044, 2.167, 0.473, dark)
  for (let i = 0; i <= 5; i++) k.box(3.359, 0.477 + i * 0.39, -7.433, 5.799, 0.038, 0.459, dark)
  // The central screen occupies two bays of the fitted shelves.
  k.box(3.373, 1.564, -7.166, 1.667, 0.996, 0.087, dark)
  k.box(3.373, 1.568, -7.111, 1.588, 0.904, 0.025, 'glass:#454248')
  for (let i = 0; i < 2; i++) {
    const z = -4.718 + i * 1.558
    k.box(5.863, 0.671, z, 0.789, 0.374, 0.942, dark)
    k.box(6.209, 1.008, z, 0.116, 0.621, 0.887, '#403f3c')
    for (const a of [z - 0.44, z + 0.44]) k.box(5.876, 1.029, a, 0.901, 0.066, 0.069, 'weatheredOak:#a57643')
    for (let j = 0; j < 4; j++)
      k.box(
        1.73 + j * 0.116,
        0.751 + i * 0.79,
        -7.373,
        0.091,
        0.262,
        0.237,
        ['#926f43', '#d2d0c5', '#5a5251', '#958678'][j]
      )
  }
  k.box(6.39, 0.939, -3.811, 0.307, 0.074, 7.557, 'weatheredOak:#bd9158')
  k.box(3.493, 2.324, -3.97, 0.014, 0.431, 0.014, dark)
  k.ball(3.493, 1.95, -3.97, 0.269, 0.269, 0.269, '#f8f4dc')
}

export default {
  id: 'w213570710',
  name: 'Furness House, 8B Hills Avenue',
  view: [1660.57, 2345.001, 1669.316, 2337.805, 1.49],
  wall: panel,
  roof: beam,
  eaves: 3.1,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 6) return false
    k.at(furness.origin[0], 0, furness.origin[1], furness.yaw, () => {
      structure(k)
      interior(k)
    })
    return true
  },
} satisfies BuildingDetail
