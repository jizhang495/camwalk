import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { pitched, stack } from '../regional/placeParts'
import { entrance, run } from './grantchesterCottages'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// A short arched casement below a taller one shows through the ivy.
// The long side faces Mill Way and the gable faces the gravel fork.
// https://www.geograph.org.uk/photo/6829493
const brick = 'gault:#ac9577'
const paint = '#e4dfd2'
const trim = '#353439'
const roof = 'slate:#525052'
const eaves = 5.158
const ridge = 6.814

function arched(k: Kit, x: number, y: number, h: number) {
  const w = 0.819
  k.box(x, y, 0.013, w + 0.086, h + 0.032, 0.056, '#5b4f44')
  k.box(x, y, 0.052, w, h, 0.056, 'glass:#323e41')
  for (let i = -3; i <= 3; i++) {
    const dx = i * 0.133
    const up = 0.099 * (1 - (dx / 0.456) ** 2)
    k.box(
      x + dx,
      y + h / 2 + up + 0.107,
      0.039,
      0.129,
      0.202,
      0.083,
      i % 3 === 1 ? 'gault:#b59574' : 'gault:#967754',
      0,
      0,
      -dx * 0.444
    )
    k.box(x + dx, y + h / 2 + up, 0.079, 0.146, 0.062, 0.069, paint, 0, 0, -dx * 0.444)
  }
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y, 0.084, 0.059, h, 0.074, paint)
    k.box(x + s * 0.136, y + 0.042, 0.085, 0.031, h + 0.073, 0.046, paint)
  }
  for (const dy of [-h / 2, -h * 0.097, h * 0.227]) k.box(x, y + dy, 0.091, w, 0.039, 0.051, paint)
  k.box(x, y - h / 2 - 0.068, 0.078, w + 0.184, 0.112, 0.235, 'stone:#b9ae94')
}

function gable(k: Kit, w: number) {
  for (const x of [1.783, 5.384]) {
    arched(k, x, 3.852, 1.319)
    arched(k, x, 1.52, 0.877)
  }
  k.cyl(w - 0.713, 2.513, 0.097, 0.064, 0.064, 5.359, 'metal:#414849', 8)
  k.rod(w - 0.713, 4.729, 0.097, w - 0.094, 4.999, 0.097, 0.062, 'metal:#414849', 8)
  for (const [x, y, h, width] of [
    [0.849, 0.117, 4.438, 1.472],
    [3.483, -0.023, 5.447, 1.521],
    [4.479, 0.135, 5.649, 0.74],
    [6.056, 1.374, 3.723, 0.671],
    [3.41, 4.635, 1.527, 1.63],
  ]) {
    leafyShrub(k, [x, y, 0.09], width, h, foliage(x < 3 ? '#44582f' : '#425034'), { seed: x })
  }
}

function wing(k: Kit, w: number, d: number) {
  const side = 4.489
  const front = 5.358
  const depth = d - front
  k.box(w + side / 2, 2.414, -(front + d) / 2, side, 6.015, depth, brick)
  k.at(w + side / 2, 0, -(front + d) / 2, Math.PI / 2, () =>
    pitched(k, {
      w: depth / 2,
      d: side / 2,
      eaves: 5.421,
      ridge: 7.414,
      over: 0.141,
      verge: 0.164,
      wall: brick,
      finish: roof,
      trim,
    })
  )
  k.at(w, 0, -front, 0, () => {
    entrance(k, 1.148, 0.081, '#465453')
    plainSash(k, 3.193, 1.537, 0.017, 0.96, 1.411)
    plainSash(k, 2.263, 4.078, 0.017, 0.96, 1.411)
  })
  k.at(w + side, 0, -front, Math.PI / 2, () => {
    for (const x of [1.543, 4.604, 7.512])
      for (const y of [1.592, 4.079]) plainSash(k, x, y, 0.024, 1.087, 1.448)
  })
}

export default {
  id: 'w108883383',
  name: 'Gabled house beside Mill Way',
  view: [-1494.92, 3008.17, -1509.35, 3021.4, 3.662],
  wall: brick,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1510.278, 3022.961) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[1], p[2], (w) => {
        const d = 11.008
        k.box(w / 2, (eaves - 0.686) / 2, -d / 2, w, eaves + 0.686, d, brick)
        k.at(w / 2, 0, -d / 2, Math.PI / 2, () =>
          pitched(k, {
            w: d / 2,
            d: w / 2,
            eaves,
            ridge,
            over: 0.221,
            verge: 0.16,
            wall: brick,
            finish: roof,
            trim,
          })
        )
        stack(k, w - 0.134, -0.521, eaves - 0.421, 6.846, brick, 2)
        stack(k, w / 2, -d + 0.689, ridge - 0.765, 7.226, brick, 1)
        gable(k, w)
        k.at(0, 0, -d, -Math.PI / 2, () => {
          for (const x of [2.132, 5.372, 8.764])
            for (const y of [1.729, 4.029]) plainSash(k, x, y, 0.018, 1.119, 1.431)
        })
        const back = 14.652
        // The rear eaves drop to the height of the lean-to in the survey.
        k.box(w / 2, 0.975, -(d + back) / 2, w, 3.386, back - d, brick)
        k.box(w / 2, 3.087, -(d + back) / 2, w + 0.264, 0.138, 4.112, roof, -0.211)
        for (const x of [0, w]) k.tri([x, 2.663, -back], [x, 2.663, -d], [x, 3.448, -d], brick)
        k.at(w, 0, -back, Math.PI, () => {
          for (const x of [1.733, 5.017, 7.02]) plainSash(k, x, 1.484, 0.018, 1.059, 1.297)
        })
        wing(k, w, back)
      })
    )
    return true
  },
} satisfies BuildingDetail
