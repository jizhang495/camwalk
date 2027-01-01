import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { beam } from '../regional/conduitShell'
import { porch, stair } from '../regional/places/plans/scienceParkNorth'
import { panel } from '../wallPanel'
import { doors, lounge, officeRoof } from './scienceParkNorthParts'
import { clear, ribbon } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'stock:#eab98d',
  white = 'metal:#e7e8e4',
  roof = 'slate:#6f6868',
  eave = 7.164
const [l, r, f] = stair
const side: Vec2[] = [
  [17.961, 0],
  [17.844, -29.644],
  [10.184, -29.617],
  [10.167, -51.159],
  [-7.434, -51.175],
  [-7.213, -12.069],
  [-0.052, -12.102],
  [0, -4.237],
]

function elevation(k: Kit, w: number) {
  panel(k, w / 2, 3.36, -0.058, w, 7.59, brick)
  const n = Math.max(1, Math.round(w / 5.17)),
    bay = w / n
  for (let i = 0; i < n; i++) {
    const left = i * bay + 0.39,
      right = left + bay - 0.78
    for (const y of [1.731, 5.185]) {
      ribbon(k, left, right, y - 0.971, y + 0.961, 4, white)
      k.box((left + right) / 2, y + 0.264, 0.025, right - left, 0.087, 0.077, white)
      k.box((left + right) / 2, y - 0.867, 0.033, right - left, 0.102, 0.127, white)
    }
  }
}

function entry(k: Kit) {
  // Porch, glazed return and suspended glass canopy, seen from the path
  // behind the shrubs in the council report.
  glazing(k, l, 6.739, 3, clear, white)
  k.at(0, 0, -4.237, -Math.PI / 2, () => glazing(k, 4.237, 6.739, 3, clear, white))
  for (const y of [1.129, 2.488, 3.196, 4.185, 5.649]) {
    k.box(l / 2, y, 0.063, l, 0.082, 0.124, white)
    k.box(-0.044, y, -2.113, 0.116, 0.08, 4.231, white)
  }
  k.box(l / 2, 3.69, -0.027, l, 0.876, 0.084, 'glass:#9bbdbb')
  k.box(0.031, 3.69, -2.106, 0.073, 0.876, 4.229, 'glass:#a2bbba')
  doors(k, 2.377, white, 2.36)
  k.box(2.403, 2.767, 0.916, 3.694, 0.095, 1.816, 'glass:#729c9c')
  for (const x of [0.752, 4.061]) {
    k.box(x, 2.827, 0.941, 0.056, 0.071, 1.938, white)
    k.rod(x, 2.888, 1.66, x, 4.179, 0.14, 0.023, white, 6)
  }
  k.box(2.398, 2.769, 1.87, 3.679, 0.081, 0.075, white)
  k.box(l / 2, -0.031, -3.713, l, 0.199, 7.457, 'matte:#c5baa8')
  k.box(l / 2, 6.743, -3.741, l, 0.138, 7.457, 'render:#dbdcd5')
  k.box(l / 2, 3.447, -7.445, l, 6.933, 0.139, 'render:#9c8c81')
  k.box(l, 3.34, -4.776, 0.121, 6.858, 5.342, 'render:#bfb8aa')
  k.box(l / 2, 3.292, -5.482, l, 0.181, 3.866, white)
  k.box(3.401, 0.57, -3.671, 1.569, 0.991, 0.873, 'matte:#d7c6ab')
  k.at(0.627, 0.082, -2.386, Math.PI / 2, () => lounge(k, 1.745, 'matte:#778379'))
}

function stairBay(k: Kit) {
  k.at(l, 0, f, 0, () => glazing(k, r - l, 6.213, 2, clear, white))
  k.at(l, 0, 0, -Math.PI / 2, () => glazing(k, f, 6.213, 2, clear, white))
  k.at(r, 0, f, Math.PI / 2, () => glazing(k, f, 6.213, 2, clear, white))
  const x = (l + r) / 2
  for (let j = 1; j <= 7; j++) {
    const y = j * 0.782
    k.box(x, y, f + 0.018, r - l, 0.082, 0.103, white)
    for (const u of [l, r]) k.box(u, y, f / 2, 0.106, 0.078, f, white)
  }
  k.box(x, 6.196, f / 2, r - l + 0.119, 0.224, f + 0.171, white)
  k.box(x, 3.126, -2.088, r - l, 6.343, 0.134, 'glass:#465051')
  k.box(x, 0.021, -0.049, r - l, 0.186, 4.101, 'matte:#aba198')
  for (const u of [l, r]) k.box(u, 3.103, -1.041, 0.123, 6.32, 2.082, 'render:#9c9f99')
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? 1 : -1
    const h = 1.146 + 1.683 * i,
      z = 0.604 + 1.21 * i
    k.rod(x - 1.247 * s, h, z, x + 1.247 * s, h + 1.517, z, 0.033, white, 6)
    for (const j of [0, 4, 9])
      k.box(x + s * (j - 4.5) * 0.273, h - 0.409 + j * 0.169, z, 0.046, 0.915, 0.046, white)
    for (let j = 0; j < 10; j++)
      k.box(
        x + s * (j - 4.5) * 0.273,
        0.222 + 1.683 * i + j * 0.169,
        0.074 + 1.21 * i,
        0.278,
        0.124,
        1.142,
        'matte:#c8c5bc'
      )
    k.box(x + s * 1.592, 1.695 + i * 1.68, 0.624, 0.702, 0.161, 2.316, white)
  }
}

function gardenFront(k: Kit) {
  entry(k)
  stairBay(k)
  panel(k, r + (17.961 - r) / 2, 3.341, -0.08, 17.961 - r, 7.571, white)
  for (let j = 0; j < 2; j++) {
    const x = r + 0.116 + j * 4.385
    for (const y of [1.149, 4.623]) {
      ribbon(k, x, x + 4.22, y, y + 1.751, 3, white)
      k.box(x + 2.107, y + 1.227, 0.037, 4.214, 0.114, 0.136, white)
    }
    for (const y of [0.523, 3.641]) k.box(x + 2.13, y, 0.012, 4.267, 0.047, 0.088, white)
  }
  k.box(17.624, 3.375, -0.024, 0.655, 7.425, 0.217, brick)
  k.box(l / 2, 6.852, -1.993, l, 0.422, 4.223, white)
  k.box((r + l) / 2, 6.598, -0.045, r - l, 0.815, 0.149, white)
  // Small louvred gable over the two projecting bays.
  k.tri([0.284, 7.173, -0.283], [11.67, 7.173, -0.283], [5.971, 8.933, -0.283], 'ribbedMetal:#63666b')
  for (const x of [0.273, 11.674]) beam(k, [x, 7.196, -0.164], [5.971, 8.984, -0.164], 0.128, 0.139, white)
}

export default {
  id: 'w36538255',
  name: '296 Cambridge Science Park',
  view: [1690.35, -3570.78, 1684.41, -3587.67, 3.174],
  wall: brick,
  roof,
  eaves: eave,
  roofRise: 3.277,
  mass(k) {
    k.at(...porch, () => {
      side.slice(1).forEach((v, j) => along(k, side[j], v, (w) => elevation(k, w)))
      gardenFront(k)
      officeRoof(k, -7.997, 10.794, -51.617, -11.542, eave, 10.43, roof, 8.665)
      officeRoof(k, -0.736, 18.56, -30.057, 0.757, eave + 0.018, 10.441, roof, 8.637)
    })
    return true
  },
} satisfies BuildingDetail
