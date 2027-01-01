import type { Kit } from '../kit'
import { office430 } from '../regional/places/plans/astex430'
import { panel, windowGlass } from '../wallPanel'
import { doors, lounge } from './scienceParkNorthParts'
import { clear, ribbon, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const wall = 'stock:#edcb91',
  white = 'metal:#ecece8',
  trim = 'metal:#989899'
const glass = ['glass:#486e76', 'glass:#547680', 'glass:#547981', 'glass:#4e726c']
const length = 66.39,
  split = 50.74

// On the drive side the windows run straight through the office bays.
// Narrow white frames break up the upper strip above the deeper sill.
function offices(k: Kit) {
  const bay = split / 42
  k.box(split / 2, 5.878, -0.124, split, 12.407, 0.199, white)
  ribbon(k, 0, split, 0.124, 2.643, 42, trim)
  for (let i = 0; i < 42; i++) {
    windowGlass(k, (i + 0.5) * bay, 5.438, 0, bay, 2.728, i + 41, false, glass[i % 4])
    if (i) panel(k, i * bay, 5.438, 0.029, 0.057, 2.728, silver)
    if (i % 4 === 0) panel(k, i * bay, 8.034, 0.003, 0.022, 2.471, trim)
  }
  for (const y of [4.071, 5.054, 6.818]) k.box(split / 2, y, 0.026, split, 0.055, 0.072, silver)
  for (const y of [3.408, 7.591, 8.394]) panel(k, split / 2, y, -0.011, split, 0.021, trim)
  k.box(split / 2, 2.72, 0.097, split, 0.132, 0.393, white)
  k.box(split / 2, 0.052, 0.035, split, 0.189, 0.132, 'castConcrete:#716e68')
  // Recessed louvre strip below the roof shadow.
  panel(k, split / 2, 9.991, -0.009, split, 1.442, 'ribbedMetal:#736e67')
  for (let i = 0; i < 13; i++) k.box(split / 2, 9.332 + i * 0.111, 0.018, split, 0.037, 0.119, trim, 0.148)
}

// Behind the birches the brick end has a tall cut-out. Show a shallow
// private vestibule through the glass with a seat and reception counter.
function lobby(k: Kit) {
  const l = 58.341,
    r = 64.45,
    w = r - l,
    x = (l + r) / 2
  for (const [a, b] of [
    [split, l],
    [r, length],
  ])
    k.box((a + b) / 2, 4.482, -0.093, b - a, 9.573, 0.217, wall)
  k.box(x, 8.188, -0.097, w, 2.174, 0.225, wall)
  k.box((split + length) / 2, 10.731, -0.118, length - split, 2.914, 0.212, white)
  for (const y of [10.204, 11.149]) panel(k, (split + length) / 2, y, 0.003, length - split, 0.021, trim)
  for (const u of [split, length - 0.04]) k.box(u, 5.939, 0.043, 0.158, 12.179, 0.163, silver)
  k.box(x, 0.018, -2.264, w, 0.188, 4.662, 'flags:#beb4a3')
  for (const u of [l, r]) k.box(u, 3.544, -2.299, 0.146, 7.144, 4.731, 'render:#eee5d6')
  k.box(x, 3.536, -4.619, w, 7.164, 0.219, 'matte:#87816e')
  k.box(x, 7.062, -2.315, w, 0.147, 4.781, 'matte:#f3e5cf')
  k.at(l, 0, -0.228, 0, () => {
    glazing(k, w, 7.117, 4, clear, trim)
    doors(k, w / 2, 'metal:#49474a')
    for (const y of [2.607, 4.112, 6.415]) k.box(w / 2, y, 0.037, w, 0.096, 0.112, silver)
  })
  k.box(x, 0.124, -1.16, 2.891, 0.025, 1.733, 'matte:#4c4642')
  k.box(x + 0.479, 0.597, -3.572, 2.166, 0.982, 0.722, 'matte:#b69b77')
  k.box(x + 0.484, 1.119, -3.582, 2.297, 0.071, 0.817, 'matte:#dfd7c4')
  k.at(l + 0.616, 0.111, -2.436, Math.PI / 2, () => lounge(k, 2.118, 'matte:#596766'))
  for (const u of [x - 1.463, x + 1.424]) k.box(u, 3.428, -2.326, 0.229, 0.081, 2.267, 'light:#ffeacd')
}

function rear(k: Kit) {
  // The roof rises towards the smaller wing. Keep the lower rear range
  // distinct from the higher strip and pair of measured projections.
  const slope = Math.atan2(1.789, 28.36)
  k.box(length / 2, 13.256, -14.175, length + 1.746, 0.364, 30.327, 'metal:#d9dcde', slope)
  k.box(length / 2, 12.433, 0.908, length + 1.758, 0.428, 0.154, white)
  k.box(length / 2, 12.513, 0.994, length + 1.766, 0.068, 0.061, 'metal:#535257')
  along(k, [length, 0], [66.483, -27.974], (w) => flank(k, w, true))
  along(k, [0.12, -28.694], [0, 0], (w) => flank(k, w, false))
  along(k, [66.483, -27.974], [0.12, -28.694], (w) => {
    k.box(w / 2, 6.815, -0.103, w, 14.297, 0.204, 'ribbedMetal:#c8c6bd')
    k.box(w / 2, 1.664, -0.09, w, 3.597, 0.226, wall)
    ribbon(k, w - 24.017, w - 2.346, 4.159, 6.764, 16, trim)
  })
  k.box(43.48, 3.951, -35.281, 30.34, 8.244, 14.57, 'ribbedMetal:#cbc9c2')
  k.box(43.48, 8.12, -35.338, 30.832, 0.219, 14.912, trim)
  k.box(43.48, 10.448, -30.574, 29.625, 4.936, 5.177, 'ribbedMetal:#adb3b4')
  for (const x of [22.83, 24.2]) {
    k.box(x, 14.42, -21.35, 1.207, 1.347, 1.795, 'metal:#989a99')
    k.cyl(x, 15.768, -21.35, 0.376, 0.376, 2.219, trim, 8)
    k.cyl(x, 16.899, -21.35, 0.418, 0.417, 0.094, silver, 8)
  }
}

function flank(k: Kit, w: number, right: boolean) {
  k.box(w / 2, 1.655, -0.107, w, 3.974, 0.241, wall)
  k.box(w / 2, 7.826, -0.131, w, 8.367, 0.218, white)
  const a = right ? 12.2 : 13.991,
    b = right ? 13.991 : 12.2
  k.tri([0, 11.982, -0.028], [w, 11.982, -0.028], [w, b, -0.028], white)
  k.tri([0, 11.982, -0.028], [w, b, -0.028], [0, a, -0.028], white)
  for (let i = 1; i < 9; i++) panel(k, w / 2, 3.628 + i * 0.916, -0.009, w, 0.019, trim)
  ribbon(k, 3.898, w - 4.327, 4.101, 6.781, 14, silver)
}

export default {
  id: 'w552220639',
  name: '430 Cambridge Science Park',
  aliases: ['Astex Pharmaceuticals, 430'],
  view: [1445.26, -3561.42, 1444.17, -3595.32, 5.394],
  wall,
  roof: '#b6b9ba',
  eaves: 12.43,
  roofRise: 1.789,
  mass(k) {
    k.at(...office430, () => {
      offices(k)
      lobby(k)
      rear(k)
    })
    return true
  },
} satisfies BuildingDetail
