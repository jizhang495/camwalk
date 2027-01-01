import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { office400 } from '../regional/places/plans/sciencePark400'
import { panel } from '../wallPanel'
import { courtyard } from './sciencePark400'
import { doors, lounge } from './scienceParkNorthParts'
import { clear, ribbon, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const wall = 'stock:#e4c592',
  trim = 'metal:#f0ede4',
  zinc = 'metal:#858589'
const tile = 'slate:#948e8b',
  bronze = 'metal:#60564b'

// Two broad ridges read in the surface survey. The slate finishes in
// shiny white verges instead of hips at the ends of the parking elevation.
function range(k: Kit, l: number, r: number, b: number, f: number, eave: number, ridge: number) {
  const inset = 4.13,
    run = r - l,
    middle = (l + r) / 2
  for (const s of [-1, 1]) {
    const edge = s === 1 ? f : b,
      inner = edge - s * inset
    if (s > 0)
      sheet(
        k,
        [
          [l, eave, edge],
          [r, eave, edge],
          [r, ridge, inner],
          [l, ridge, inner],
        ],
        tile
      )
    else
      sheet(
        k,
        [
          [r, eave, edge],
          [l, eave, edge],
          [l, ridge, inner],
          [r, ridge, inner],
        ],
        tile
      )
    k.box(middle, eave - 0.079, edge, run, 0.193, 0.145, trim)
    k.box(middle, eave - 0.161, edge - s * 0.416, run, 0.141, 0.841, trim)
    for (const x of [l, r]) {
      const a = x === l ? -1 : 1
      const side = x - a * 0.137
      k.tri(
        [side, eave, a === s ? edge : inner],
        [side, eave, a === s ? inner : edge],
        [side, ridge, inner],
        zinc
      )
      k.box(
        x,
        (eave + ridge) / 2,
        (edge + inner) / 2,
        0.231,
        0.201,
        Math.hypot(inset, ridge - eave) + 0.106,
        trim,
        s * Math.atan2(ridge - eave, inset)
      )
    }
  }
  k.box(middle, ridge - 0.079, (b + f) / 2, run, 0.16, f - b - 2 * inset, zinc)
  for (const x of [l, r])
    k.box(x, (eave + ridge) / 2, (b + f) / 2, 0.222, ridge - eave, f - b - 2 * inset + 0.01, zinc)
}

function roof(k: Kit) {
  range(k, -0.593, 42.646, -16.548, 0.862, 7.925, 10.623)
  range(k, -19.399, 32.984, -37.117, -19.251, 7.868, 10.067)
  k.box(18.465, 7.867, -18.123, 28.784, 0.275, 3.417, trim)
  k.box(18.524, 8.963, -18.027, 28.237, 2.145, 8.939, 'ribbedMetal:#a4a19c')
  // Short grille behind the right verge. The higher plant room survives
  // in the LiDAR samples between the two eaves at this end.
  k.box(37.839, 10.857, -7.474, 6.429, 1.043, 7.772, trim)
  for (let j = 0; j < 3; j++) k.box(37.839, 10.714 + j * 0.238, -3.549, 6.308, 0.065, 0.11, zinc, 0.145)
}

function returns(k: Kit, a: Vec2, b: Vec2) {
  along(k, a, b, (w) => {
    k.box(w / 2, 3.832, -0.154, w + 0.056, 8.156, 0.246, wall)
    if (w < 4.5) return
    const n = Math.round(w / 6.549)
    for (let j = 0; j < n; j++) {
      const l = 0.493 + (j * w) / n,
        r = ((j + 1) * w) / n - 0.493
      for (const y of [0.716, 4.459]) {
        ribbon(k, l, r, y, y + 2.348, Math.max(2, Math.round((r - l) / 1.224)), bronze)
        k.box((l + r) / 2, y + 0.924, 0.027, r - l, 0.068, 0.089, bronze)
      }
    }
    k.box(w / 2, 7.336, 0.473, w, 0.095, 1.159, trim, 0.23)
  })
}

// The plan steps back between the ranges. Keep the inferred glass lobby
// inside the mapped recess. The office is private.
function recess(k: Kit, w: number) {
  k.box(w / 2, -0.052, -2.173, w, 0.308, 4.456, 'flags:#c8c1b6')
  k.box(w / 2, 3.937, -2.124, w, 0.261, 4.464, trim)
  k.box(w / 2, 3.811, -4.341, w, 8.113, 0.141, 'render:#d9d2c8')
  k.at(0, 0.103, 0, 0, () => glazing(k, w, 3.679, 4, clear, bronze))
  doors(k, w / 2, bronze)
  k.box(w / 2, 0.113, -0.944, 2.514, 0.027, 1.687, 'matte:#414347')
  k.at(0.569, 0.104, -2.846, Math.PI / 2, () => lounge(k, 1.642, 'matte:#545862'))
  k.box(w - 1.153, 1.328, -4.206, 1.465, 2.451, 0.196, bronze)
  for (const x of [w - 1.473, w - 0.826]) k.box(x, 1.266, -4.096, 0.616, 2.296, 0.065, silver)
  panel(k, w / 2, 5.977, 0, w, 3.86, 'glass:#3a4d59')
  for (let i = 0; i <= 4; i++) k.box((w * i) / 4, 6.003, 0.018, 0.071, 3.923, 0.083, bronze)
}

export default {
  id: 'w36538544',
  name: '400 Cambridge Science Park',
  aliases: ['Pragmatic Semiconductor'],
  view: [1439.47, -3415.14, 1448.84, -3451.28, 4.291],
  wall,
  roof: '#898787',
  eaves: 7.925,
  roofRise: 2.698,
  mass(k) {
    k.at(...office400, () => {
      courtyard(k, wall)
      const plan: Vec2[] = [
        [42.161, -5.807],
        [42.163, -16.199],
        [32.483, -16.249],
        [32.599, -36.69],
        [-18.965, -36.682],
        [-19.031, -19.846],
        [4.324, -19.828],
        [4.343, -15.196],
        [0.017, -15.255],
        [0, 0],
      ]
      for (let i = 0; i < plan.length - 1; i++) {
        if (i === 6) along(k, plan[i], plan[i + 1], (w) => recess(k, w))
        else returns(k, plan[i], plan[i + 1])
      }
      roof(k)
    })
    return true
  },
} satisfies BuildingDetail
