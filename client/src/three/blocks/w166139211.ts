import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  coping,
  eaves,
  eye,
  glass,
  hip,
  lantern,
  lead,
  light,
  oriel,
  pipe,
  podium,
  ribbon,
  shadow,
  slate,
  steel,
  stock,
  stone,
} from './blueBoarCourt'
import type { BuildingDetail } from './types'

// The accommodation and common room meet at precisely the same sill.
// Their median terrain samples differ by 0.85 m across this sloping site.
const datum = 0.85
const entrance = 2.378
const towerWidth = 3.38
const crown = 12.506
type Point = [number, number, number]

function curvedTreads(k: Kit) {
  // Only the leading edge of the stair projects into the present walk.
  // Broaden the three lowest treads into arcs at the foot of the doorway.
  for (let step = 0; step < 3; step++) {
    const width = 1.91 - step * 0.304
    const y = step * 0.145 - 0.266
    const lip = (a: number): Point => [width * Math.sin(a), y, 0.028 + (0.215 - 0.054 * step) * Math.cos(a)]
    for (let j = -4; j < 4; j++) {
      const a = lip((Math.PI * j) / 8),
        b = lip((Math.PI * (j + 1)) / 8)
      const base = step === 0 ? -0.69 : y - 0.16
      const bottomA: Point = [a[0], base, a[2]],
        bottomB: Point = [b[0], base, b[2]]
      k.tri(a, b, [0, y, 0], coping)
      k.tri(bottomA, bottomB, b, stone)
      k.tri(bottomA, b, a, stone)
    }
  }
}

function stairDoor(k: Kit) {
  curvedTreads(k)
  k.box(0, 1.62, 0.084, 2.137, 3.38, 0.15, shadow)
  for (const s of [-1, 1]) {
    panel(k, s * 0.445, 1.82, 0.167, 0.862, 2.883, 'glass:#252325')
    panel(k, s * 0.829, 1.9, 0.179, 0.087, 2.84, '#80593b')
    k.box(s * 0.943, 0.977, 0.224, 0.043, 0.726, 0.044, lead)
    k.box(s * 1.067, 2.847, 0.114, 0.151, 1.059, 0.172, stone)
  }
  for (let j = 0; j < 4; j++) panel(k, 0, 0.103 + 0.139 * j, 0.187, 1.794 - j * 0.039, 0.108, '#716856')
  k.box(0, 3.412, 0.098, 2.394, 0.216, 0.208, coping)
  k.sign(0, 3.408, 0.215, 2.258, 0.182, 'WINSTANLEY LECTURE THEATRE', '#e2ccab', '#745f47', 0, {
    font: 'serif',
  })
  eye(k, 0, 5.498, 0.71)
}

// A continuous barrel roof running back from the arched twin light. Its
// far end faces the small cloister in front of the auditorium.
function campanile(k: Kit) {
  const depth = 10.854,
    r = 1.035
  k.box(0, (crown + eaves) / 2 - 0.098, -depth / 2 + 0.023, towerWidth, crown - eaves + 0.196, depth, stock)
  k.box(0, crown, -depth / 2, towerWidth + 0.225, 0.134, depth + 0.35, lead)
  for (const s of [-1, 1])
    k.at(0, 0, s === 1 ? 0 : -depth, s === 1 ? 0 : Math.PI, () => {
      light(k, 0, 8.227, 0.073, 0.563, 0.789)
      k.box(0, 7.783, 0.122, 0.714, 0.092, 0.23, coping)
      for (const j of [-1, 1]) light(k, 0.449 * j, 11.167, 0.097, 0.889, 2.496, j === 1 ? -0.213 : 0.15)
      k.box(0, 9.862, 0.158, 2.003, 0.112, 0.249, coping)
    })
  const arch = (i: number, z: number): Point => [
    -r * Math.cos((i * Math.PI) / 12),
    crown + r * Math.sin((i * Math.PI) / 12),
    z,
  ]
  for (let i = 0; i < 12; i++) {
    const a = arch(i, 0.184),
      b = arch(i + 1, 0.184),
      c = arch(i + 1, -depth - 0.186),
      d = arch(i, -depth - 0.186)
    k.tri(a, b, c, lead)
    k.tri(a, c, d, lead)
    k.tri(a, [0, crown, 0.184], b, glass)
    k.tri(c, [0, crown, -depth - 0.186], d, steel)
    k.rod(...a, ...b, 0.075, steel, 6)
  }
}

function courtFront(k: Kit) {
  const split = entrance - towerWidth / 2
  // The common room is taller than the residential oriel to its right.
  k.box(-3.394, eaves + 0.49, -4.676, 8.155, 1.119, 9.365, stock)
  ribbon(k, -3.41, 8.089, 5, eaves + 1.048)
  k.box(-3.411, 6.762, 0.36, 6.953, 0.32, 0.747, stone)
  k.box(-4.784, 2.246, 0.287, 3.945, 0.487, 0.746, stone)
  for (const s of [-1, 1]) {
    light(k, -4.786 + s * 0.945, 4.548, 0.593, 1.892, 4.113)
    k.at(-4.786 + s * 1.862, 0, 0.31, (s * Math.PI) / 2, () => light(k, 0, 4.55, 0, 0.639, 4.13))
  }
  k.at(entrance, 0, 0, 0, () => {
    stairDoor(k)
    campanile(k)
  })
  oriel(k, 5.736, 2.518, 0.083)
  ribbon(k, 5.776, 3.371, 2)
  k.at((split - 7.447) / 2, eaves + 1.047, -4.637, 0, () => hip(k, 8.951, 10.184, 1.758))
  k.at(-4.464, eaves + 2.363, -5.269, 0, () => lantern(k, 2.753, 2.847, 0.984))
  k.at(5.772, eaves, -4.013, Math.PI / 2, () => hip(k, 8.438, 3.997, 1.082))
}

export default {
  id: 'w166139211',
  name: 'Blue Boar Court entrance tower',
  view: [95.3, -318.62, 104.91, -330.1, 6.372],
  wall: stock,
  roof: slate,
  roofRise: 0,
  eaves: eaves + datum,
  facade(k, { x, w }) {
    // Match the mapped wall midpoint in metres.
    const face = Math.round(x * 10) / 10
    if (face === 111.1 || face === 119.8 || face === 122.4) return true
    k.at(0, datum, 0, 0, () => {
      podium(k, w)
      switch (face) {
        case 104.9:
          courtFront(k)
          break
        case 106.9: // overlooking the stepped brickwork of Wolfson
          ribbon(k, 0, w, 6, eaves + 1.048)
          for (const u of [-2.415, 0.063, 2.544]) light(k, u, 4.308, 0.097, 1.837, 3.121)
          pipe(k, 4.135, eaves + 0.943)
          break
        case 118.3:
          ribbon(k, 0, w, 6)
          eye(k, 0.884, 4.122, 0.661)
          oriel(k, -2.875, 2.028)
          pipe(k, 3.978)
          break
        case 115.6:
          light(k, 1.987, 3.511, 0.094, 1.423, 1.772)
          for (const u of [-2.063, 1.985]) light(k, u, 6.708, 0.097, 1.554, 1.865)
          break
        case 116.0:
        case 117.7:
        case 119.5: // the three sides of the cloister
          for (const s of [-1, 1]) {
            light(k, (s * w) / 4, 3.386, 0.115, w / 2 - 0.428, 1.797)
            light(k, (s * w) / 4, 6.674, 0.111, w / 2 - 0.621, 1.891)
          }
          k.box(0, 4.518, 0.156, w, 0.171, 0.483, stone)
          break
        case 114.4:
          eye(k, 0, 4.111, 0.522)
          light(k, 0, 6.658, 0.096, 1.425, 1.898)
          break
      }
    })
    return true
  },
} satisfies BuildingDetail
