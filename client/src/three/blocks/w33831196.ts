import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { side302 } from '../regional/places/plans/sciencePark300'
import { panel } from '../wallPanel'
import { eaves, frame, hip, stone } from './sciencePark300Parts'
import { doors, lounge } from './scienceParkNorthParts'
import { clear, ribbon } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const wall = 'stock:#d4ba85',
  pier = 'brick:#654331',
  cap = 'slate:#656466'
const ring: Vec2[] = [
  [29.284, -40.211],
  [18.533, -13.001],
  [0.058, -12.801],
  [0, 0],
  [27.478, 0],
  [41.559, -35.077],
]

// Continuous brown bands turn both corners. The narrow piers stand
// proud of the buff masonry between the two runs of windows.
function bays(k: Kit, w: number, count: number, slit = false) {
  k.box(w / 2, 3.108, -0.174, w + 0.036, 6.794, 0.263, wall)
  k.box(w / 2, 0.103, -0.028, w + 0.093, 0.401, 0.156, stone)
  for (const y of [2.726, 2.91, 3.545, 3.712]) k.box(w / 2, y, 0.014, w + 0.033, 0.092, 0.125, pier)
  const step = (w - 0.64) / count
  for (let i = 0; i <= count; i++) {
    const x = 0.32 + step * i
    k.box(x, 3.313, 0.064, slit ? 0.649 : 0.412, 6.381, 0.274, pier)
    if (i === count) break
    const width = slit ? 1.011 : step - 0.822,
      c = x + step / 2
    for (const y of [0.281, 3.821]) {
      ribbon(k, c - width / 2, c + width / 2, y, y + 2.314, slit ? 1 : 2, frame)
      k.box(c, y - 0.045, 0.051, width + 0.101, 0.099, 0.164, frame)
      for (const h of [y + 0.272, y + 2.07]) panel(k, c, h, 0.036, width, 0.065, frame)
    }
    if (slit && i === 2)
      for (const u of [c - 0.886, c + 0.889]) panel(k, u, 3.114, 0.034, 0.352, 0.29, 'ribbedMetal:#42494b')
    if (slit && (i === 3 || i === 6)) {
      k.cyl(x + 0.477, 3.23, 0.093, 0.055, 0.055, 6.516, frame, 7)
      k.rod(x + 0.477, 6.102, 0.093, x + 0.477, 6.411, 0.407, 0.071, frame, 6)
    }
  }
}

// The shared foyer is visible beyond the parking court of 300.
// Keep both leaves closed and omit the old occupier sign.
function foyer(k: Kit, w: number) {
  const end = 7.14
  k.at(end, 0, 0, 0, () => bays(k, w - end, 3))
  k.box(end / 2, -0.039, -2.114, end, 0.263, 4.385, 'flags:#bda889')
  k.box(end / 2, 3.184, -4.243, end, 6.71, 0.144, 'render:#d3c7b1')
  for (const x of [0.202, end - 0.202]) k.box(x, 3.097, -2.122, 0.407, 6.728, 4.448, wall)
  k.box(end / 2, 6.441, -2.127, end, 0.157, 4.381, 'render:#d6cfbf')
  k.at(0.4, 0.097, -0.082, 0, () => glazing(k, end - 0.8, 6.287, 6, clear, frame))
  k.at(0, 0.102, 0.047, 0, () => doors(k, end / 2, frame))
  for (const y of [2.494, 3.227, 4.502]) k.box(end / 2, y, -0.005, end, 0.085, 0.097, frame)
  k.box(end / 2, 2.829, 0.405, end + 0.126, 0.21, 1.041, frame)
  k.box(end / 2, 0.112, -0.952, 2.316, 0.028, 1.101, 'matte:#403e3a')
  k.at(5.013, 0.095, -3.446, 0, () => lounge(k, 2.337, 'matte:#61635d'))
  k.box(1.928, 6.337, -2.767, 1.174, 0.053, 0.574, 'light:#f2ead7')
}

function roof(k: Kit) {
  const a: Vec2 = [33.056, -31.656],
    b: Vec2 = [23.024, -6.524],
    c: Vec2 = [6.448, -6.427]
  hip(k, ring, [a, b, c, c, b, a], 9.131, cap)
  for (const [x, z] of [a, c]) k.rod(b[0], 9.157, b[1], x, 9.157, z, 0.089, cap, 6)
  k.box(17.521, 9.426, -7.512, 1.241, 2.721, 0.941, 'brick:#635554')
  k.box(17.521, 10.813, -7.512, 1.393, 0.187, 1.062, stone)
  k.cyl(17.556, 11.271, -7.512, 0.047, 0.059, 0.958, frame, 8)
  k.box(17.556, 11.581, -7.512, 0.175, 0.312, 0.178, stone)
  for (const x of [5.169, 8.521, 12.057, 15.287, 18.624, 22.027]) {
    k.box(x, 7.781, -2.962, 0.526, 0.621, 0.457, frame)
    k.box(x, 8.088, -2.962, 0.65, 0.085, 0.632, stone)
  }
}

export default {
  id: 'w33831196',
  name: '302 Cambridge Science Park',
  view: [1681.227, -3203.01, 1662.907, -3199.361, 4.031],
  wall,
  roof: '#656466',
  eaves,
  roofRise: 2.595,
  mass(k) {
    k.at(...side302, () => {
      ring.forEach((a, i) =>
        along(k, a, ring[(i + 1) % ring.length], (w) => {
          if (i === 1) foyer(k, w)
          else bays(k, w, [8, 0, 4, 8, 11, 4][i], i === 3)
        })
      )
      roof(k)
    })
    return true
  },
} satisfies BuildingDetail
