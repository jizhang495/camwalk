import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { sheet } from '../regional/placeParts'
import { apex, arm, half, posts } from '../regional/places/plans/scienceParkLabs'
import { revolver } from '../regional/stationOffices'
import { panel } from '../wallPanel'
import { pendant } from './greenStreetFittings'
import { base, clear, frame, iron, ochre, roof, sky, soffit, verge, wing } from './scienceParkLabParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// 183. The two wings share the corner above the revolving door. The
// fitters' photographs show the lobby and the yellow brick by the bays.
// https://www.footprintsignsandgraphics.com/case-studies/owlstone-medical/
const eaves = 4.03,
  ridge = 8.046,
  part = 0.546,
  sill = 1.311
const p: Vec2[] = [
  [0, 0],
  [44.942, 0],
  [44.779, -15.493],
  [6.115, -15.972],
  [-15.065, -36.375],
  [-25.346, -25.18],
]
const white = '#eae8df',
  orange = 'enamel:#ee742b',
  steel = 'metal:#bdafa1'

function drum(k: Kit) {
  const h = 2.278,
    r = 1.245
  revolver(k, 0, 0, r, h, steel, clear)
  for (const turn of [0.5, 0.5 + Math.PI / 2])
    k.at(0, 0, 0, turn, () => {
      k.box(0, 1.124, 0, 2 * r - 0.23, 0.171, 0.03, '#cbceca')
      for (const y of [0.863, 1.704]) k.box(0, y, 0, 2 * r - 0.206, 0.073, 0.041, steel)
    })
  const letters = { font: 'Arial,sans-serif', weight: 800, height: 0.913, raised: true }
  k.at(0, 0, 0, -0.307, () =>
    k.sign(0, 2.467, 1.321, 0.783, 0.111, 'OWLSTONE', 'transparent', '#202124', 0, letters)
  )
  k.at(0, 0, 0, 0.289, () =>
    k.sign(0, 2.467, 1.321, 0.704, 0.111, 'MEDICAL', 'transparent', '#23398a', 0, letters)
  )
  k.box(0, 4.132, -0.223, 5.337, 0.189, 2.536, soffit)
  for (const x of posts) k.cyl(x, 1.947, 0.613, 0.147, 0.147, 4.398, orange, 16)
}

function lobby(k: Kit) {
  deck(
    k,
    [
      [0, 0.03],
      [5.829, -2.38],
      [5.829, -5.764],
      [-5.829, -5.764],
      [-5.829, -2.38],
    ],
    0.037,
    'flags:#c2bcb2'
  )
  for (const s of [-1, 1]) k.box(s * 5.754, 2.086, -4.096, 0.145, 4.374, 3.445, white)
  k.box(0.107, 2.703, -5.674, 11.584, 5.673, 0.143, white)
  k.box(-4.414, 2.738, -5.562, 2.734, 5.53, 0.103, ochre)
  k.box(-4.4, 3.17, -5.489, 1.92, 1.32, 0.053, white)
  panel(k, -4.4, 3.17, -5.451, 1.736, 1.142, '#c4543a')
  for (const y of [0, 3.254]) {
    k.at(-3.007, y, -5.562, 0, () => glazing(k, 7.223, 2.168, 8, 'glass:#8d938f', white))
    for (const a of [0.791, 1.61]) k.box(0.577, y + a, -5.514, 7.205, 0.041, 0.062, white)
  }
  for (const h of [3.293, 3.584]) k.box(0.598, h, -5.249, 7.344, 0.062, 0.063, white)
  for (const x of [-2.978, -1.208, 0.562, 2.332, 4.102]) k.box(x, 3.324, -5.254, 0.051, 0.613, 0.052, white)
  k.box(-1.176, 5.457, -4.674, 0.153, 0.134, 1.877, white)
  k.box(1.327, 0.564, -3.696, 3.544, 1.061, 0.884, white)
  k.box(1.327, 1.109, -3.696, 3.587, 0.066, 0.923, iron)
  k.box(1.44, 1.331, -3.714, 0.518, 0.391, 0.063, iron)
  k.cyl(0.069, 1.305, -3.584, 0.101, 0.113, 0.322, 'glass:#7c8a72', 9)
  for (let i = -2; i <= 2; i++) {
    const x = 0.067 + i * 0.091,
      y = 1.714 + (i % 2) * 0.053
    k.rod(0.069, 1.429, -3.584, x, y, -3.594, 0.014, '#698049', 5)
    k.ball(x, y, -3.592, 0.073, 0.104, 0.071, i % 2 ? '#957151' : '#a53653')
  }
  pendant(k, -1.172, -3.82, 5.535, 3.348, iron)
}

function entry(k: Kit, left: boolean) {
  const l = left ? -6.264 : 1.245,
    r = left ? -1.245 : 6.264
  frame(k, l, r, 0.035, eaves, 4, [1.773, 2.554, 3.493], clear)
  frame(k, left ? -1.245 : 0, left ? 0 : 1.245, 2.557, eaves, 1, [3.493], clear)
  for (let i = 0; i < 4; i++) {
    const x = l + ((i + 0.5) * (r - l)) / 4
    k.box(x, 1.621, 0.036, 1.192, 0.032, 0.047, iron)
  }
}

function bays(k: Kit) {
  const l = 6.264,
    r = 12.794
  base(k, l, r, sill)
  frame(k, l, r, sill, eaves, 5, [2.39, 3.473])
  for (const [x, h] of [
    [6.92, 0.341],
    [11.87, 0.914],
    [12.43, 0.733],
  ])
    panel(k, x, sill + h / 2, 0.012, 0.503, h, '#ada597')
  k.cyl(10.36, 1.873, 0.123, 0.059, 0.059, 4.227, iron, 10)
  for (const y of [0.369, 1.382, 2.743]) k.cyl(10.36, y, 0.123, 0.078, 0.078, 0.055, iron, 10)
  k.box(8.917, 0.555, 0.221, 0.113, 1.201, 0.119, 'metal:#8a9192')
  k.box(9.068, 1.102, 0.222, 0.41, 0.111, 0.122, 'metal:#8a9192')
}

function side(k: Kit, l: number, r: number) {
  const n = Math.round((r - l) / 1.327)
  base(k, l, r, sill)
  frame(k, l, r, sill, eaves, n, [2.41, 3.504])
  for (let j = 4; j < n; j += 5) k.box(l + (j * (r - l)) / n, 1.607, 0.09, 0.101, 4.817, 0.111, iron)
}

function delivery(k: Kit, w: number) {
  side(k, 0, w - 3.38)
  frame(k, w - 3.38, w, 0, eaves, 2, [0.77, 2.58, 3.51])
  panel(k, w - 2.522, 1.939, 0.037, 1.528, 0.931, '#e1e2de')
  k.sign(w - 2.522, 1.919, 0.054, 1.106, 0.221, 'Goods In', 'transparent', '#3e4247', 0)
  k.box(w - 1.889, 1.163, 0.084, 0.037, 0.582, 0.083, soffit)
}

const model: BuildingDetail = {
  id: 'w36539919',
  name: 'Owlstone Medical, 183 Cambridge Science Park',
  view: [2069.78, -3339.94, 2066.9, -3347.5, 2.492],
  eaves,
  wall: ochre,
  roof,
  roofRise: ridge - eaves,
  mass(k) {
    k.at(apex[0], 0, apex[1], arm, () => {
      wing(k, p, eaves, ridge, part)
      wing(k, [p[5], p[0], p[3], p[4]], eaves, ridge, part)
      along(k, p[0], p[1], (w) => {
        entry(k, false)
        bays(k)
        side(k, 12.794, w)
      })
      along(k, p[5], p[0], (w) => {
        k.at(w, 0, 0, 0, () => entry(k, true))
        side(k, 0, w - 6.264)
      })
      for (const i of [1, 4])
        along(k, p[i], p[i + 1], (w) => {
          const x = w * (i === 1 ? part : 1 - part)
          sheet(
            k,
            [
              [0, eaves, 0],
              [w, eaves, 0],
              [x, ridge, 0],
            ],
            ochre
          )
          panel(k, x, 5.006, 0.012, 4.27, 1.356, sky)
          for (let j = -2; j <= 2; j++) k.box(x + j * 1.056, 5.004, 0.072, 0.071, 1.389, 0.074, iron)
          verge(k, w, eaves, ridge, x)
          if (i === 4) delivery(k, w)
          else side(k, 0, w)
        })
      for (const i of [2, 3]) along(k, p[i], p[i + 1], (w) => side(k, 0, w))
      k.at(0, 0, 0, -half, () => {
        drum(k)
        lobby(k)
      })
    })
    return true
  },
}
export default model
