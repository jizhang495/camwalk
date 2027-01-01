import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { office410, stair } from '../regional/places/plans/sciencePark410'
import { panel } from '../wallPanel'
import { spiralEscape } from './scienceParkEscape'
import { revolving } from './scienceParkGatewayParts'
import { doors, lounge } from './scienceParkNorthParts'
import { charcoal, clear, ribbon, silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const wall = 'stock:#f5d7a5',
  white = 'metal:#e9e7df',
  trim = 'metal:#969c9d'
const joint: Vec2 = [7.032, 0],
  back: Vec2 = [9.891, -32.506],
  inside: Vec2 = [7.032, -5.771]
const left: Vec2[] = [[-16.055, -26.954], [-13.655, -5.514], [-0.221, -5.724], [0, 0], joint, inside, back]
const right: Vec2[] = [joint, [13.51, 0], [15.555, 7.869], [40.521, 2.335], [30.651, -36.948], back, inside]

// The 2010–11 report shows two tiers of glass above the entrance,
// a small revolving door and a flat overhanging roof.
function entrance(k: Kit) {
  k.box(3.495, -0.034, -2.917, 7.078, 0.278, 5.919, 'flags:#c6bcaf')
  k.box(3.541, 4.71, -5.853, 7.236, 9.539, 0.145, 'render:#576271')
  for (const x of [0.025, 7.073]) k.box(x, 4.694, -2.878, 0.129, 9.541, 5.801, wall)
  k.box(3.458, 9.394, -2.811, 7.302, 0.151, 5.892, trim)
  k.box(4.471, 9.787, -0.213, 10.473, 0.161, 4.817, silver)
  k.box(4.471, 9.867, 2.207, 10.571, 0.112, 0.152, charcoal)
  k.box(4.324, 4.673, -4.374, 5.491, 0.183, 2.958, trim)
  for (const [x, w] of [
    [0.235, 0.381],
    [5.314, 3.312],
  ])
    panel(k, x, 1.473, -0.051, w, 2.783, clear)
  for (let i = 0; i < 4; i++) {
    const x = 0.882 + i * 1.758
    panel(k, x, 6.055, -0.069, 1.756, 6.438, i % 2 ? 'glass:#496d98' : 'glass:#43668c')
    k.box(x + 0.879, 6.046, -0.006, 0.063, 6.504, 0.109, charcoal)
  }
  for (const y of [2.885, 4.55, 5.307, 7.646, 9.211]) k.box(3.511, y, -0.013, 7.062, 0.084, 0.149, charcoal)
  k.at(2.041, -0.068, 0.09, 0, () => revolving(k, 0))
  k.box(2.082, 0.118, -3.812, 2.167, 0.023, 1.378, 'matte:#313135')
  k.at(5.232, 0.109, -4.316, 0, () => lounge(k, 1.992, 'matte:#505457'))
  k.box(5.634, 2.689, -1.138, 1.818, 0.047, 0.147, 'light:#f4ebe0')
}

// The older right wing has a bright strip above each ribbon of glass.
// Wrap it around the projecting corner before the stair landing.
function band(k: Kit, l: number, r: number, count: number) {
  for (const y of [0.733, 5.193]) {
    ribbon(k, l, r, y, y + 2.456, count, trim)
    k.box((l + r) / 2, y + 2.967, 0.013, r - l, 1.011, 0.092, white)
  }
}
function ordinary(k: Kit, w: number, h: number) {
  k.box(w / 2, h / 2 - 0.117, -0.154, w + 0.059, h + 0.246, 0.254, wall)
  band(k, 0.652, w - 0.652, Math.max(2, Math.round((w - 1.304) / 1.617)))
}

function wing(k: Kit) {
  along(k, right[0], right[1], (w) => {
    k.box(w / 2, 4.862, -0.116, w, 10.221, 0.182, wall)
    band(k, 0.419, 1.24, 1)
    band(k, 3.661, w - 0.486, 2)
    panel(k, 2.357, 1.409, 0.031, 2.393, 2.746, 'glass:#33485a')
    k.at(2.357, 0.049, 0.048, 0, () => doors(k, 0, trim))
  })
  along(k, right[1], right[2], (w) => ordinary(k, w, 9.969))
  along(k, right[2], right[3], (w) => {
    k.box(w / 2, 4.887, -0.169, w + 0.049, 10.418, 0.258, wall)
    band(k, 0.831, 6.674, 4)
    band(k, 17.923, w - 1.027, 4)
    panel(k, 7.241, 5.864, 0.031, 1.017, 2.188, 'metal:#555f62')
    for (const x of [6.742, 7.738]) k.box(x, 5.862, 0.071, 0.054, 2.212, 0.077, silver)
    k.box(7.26, 5.747, 0.086, 0.791, 0.077, 0.089, silver)
    ribbon(k, 7.816, 17.22, 0.197, 9.948, 6, charcoal)
    for (const y of [2.133, 4.497, 5.889, 7.998]) k.box(12.509, y, 0.013, 9.411, 0.083, 0.109, charcoal)
    k.box(w / 2, 9.995, 0.023, w, 0.126, 0.291, silver)
    k.box(w / 2, 10.365, -0.085, w, 0.031, 0.042, trim)
    for (let i = 0; i <= 15; i++) k.box((w * i) / 15, 10.197, -0.083, 0.04, 0.39, 0.054, trim)
  })
  k.at(stair[0], 0, stair[1], stair[2], () => spiralEscape(k, 4.77, 1.111))
}

function cap(k: Kit, ring: Vec2[], height: number, peak: [number, number, number]) {
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    k.tri(peak, [a[0], height, a[1]], [b[0], height, b[1]], 'metal:#9d9fa1')
    k.rod(a[0], height, a[1], b[0], height, b[1], 0.071, silver, 5)
  })
}

function shell(k: Kit) {
  for (const [a, b] of [
    [left[0], left[1]],
    [left[1], left[2]],
    [back, left[0]],
  ])
    along(k, a, b, (w) => ordinary(k, w, 9.431))
  for (const [a, b] of [
    [right[3], right[4]],
    [right[4], back],
  ])
    along(k, a, b, (w) => ordinary(k, w, 9.969))
  for (const [a, b] of [
    [back, inside],
    [inside, joint],
  ])
    along(k, a, b, (w) => k.box(w / 2, 9.695, 0, w, 0.583, 0.123, trim))
  cap(k, left, 9.431, [2.158, 10.123, -12.381])
  cap(k, right, 9.969, [19.106, 10.31, -11.77])
  // A high metal screen survives in the measured silhouette. Keep the
  // upper level opaque and omit the old tenant signs.
  const plant: Vec2[] = [
    [8.119, -2.143],
    [14.751, 7.174],
    [37.269, 1.985],
    [29.449, -34.859],
    [10.874, -30.924],
  ]
  // Return the plant deck to the stepped wall below the grille.
  const soffit = 'metal:#747e86'
  const under = ([x, z]: Vec2): [number, number, number] => [x, 9.928, z]
  k.tri(under(plant[0]), under(right[1]), under(plant[1]), soffit)
  k.tri(under(right[2]), under(plant[1]), under(right[1]), soffit)
  plant.forEach((a, j) =>
    along(k, a, plant[(j + 1) % plant.length], (w) => {
      k.box(w / 2, 11.083, -0.093, w + 0.09, 2.622, 0.199, j === 0 ? 'ribbedMetal:#848c92' : white)
      if (j === 0)
        for (let i = 0; i < 13; i++) k.box(w / 2, 10.041 + i * 0.186, 0.071, w, 0.046, 0.141, silver, 0.114)
      for (let i = 0; i < Math.ceil(w / 2.585); i++) k.box(2.585 * i, 11.199, 0.044, 0.052, 2.363, 0.066, trim)
    })
  )
  cap(k, plant, 12.398, [21.116, 12.93, -13.915])
}

export default {
  id: 'w32554576',
  name: '410 Cambridge Science Park',
  aliases: ['Dr Reddy’s Laboratories (UK)'],
  view: [1351.09, -3444.84, 1330.12, -3433.429, 5.23],
  wall,
  roof: '#9d9fa1',
  eaves: 9.623,
  roofRise: 3.227,
  mass(k) {
    k.at(...office410, () => {
      entrance(k)
      wing(k)
      shell(k)
    })
    return true
  },
} satisfies BuildingDetail
