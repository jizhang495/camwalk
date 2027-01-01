import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { along, glazed, sheet } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import {
  back,
  front,
  gardens,
  left,
  origin,
  pickets,
  recess,
  right,
  step,
  yaw,
} from './plans/greenEndCourtSouth'

const wall = 'render:#eae8e0',
  seam = 'metal:#22242a',
  grey = 'matte:#313338'
const dark = { frame: '#212127', sill: 'enamel:#2d2a28', glass: 'glass:#454952' }
const divide = 2.992

// The slate-coloured lean-to meets the taller, off-centre white gable.
// Rear lights and the length of each roof slope are estimates.
// https://www.onthemarket.com/details/15752959/
function wing(k: Kit, z: number, profile: Vec2[], finish: string) {
  const [a, ah] = profile[0],
    [b, bh] = profile[profile.length - 1]
  k.box((a + b) / 2, (divide - 0.264) / 2, (z + back) / 2, b - a, divide + 0.264, z - back, wall)
  sheet(
    k,
    [
      [a, divide, back],
      [a, divide, z],
      [a, ah, z],
      [a, ah, back],
    ],
    finish
  )
  sheet(
    k,
    [
      [b, divide, z],
      [b, divide, back],
      [b, bh, back],
      [b, bh, z],
    ],
    finish
  )
  for (let i = 1; i < profile.length; i++) {
    const [u, h] = profile[i - 1],
      [v, top] = profile[i]
    sheet(
      k,
      [
        [u, divide, z],
        [v, divide, z],
        [v, top, z],
        [u, h, z],
      ],
      finish
    )
    sheet(
      k,
      [
        [v, divide, back],
        [u, divide, back],
        [u, h, back],
        [v, top, back],
      ],
      finish
    )
    sheet(
      k,
      [
        [u, h, z + 0.071],
        [v, top, z + 0.071],
        [v, top, back - 0.071],
        [u, h, back - 0.071],
      ],
      grey
    )
    sheet(
      k,
      [
        [u, h - 0.104, z + 0.071],
        [v, top - 0.104, z + 0.071],
        [v, top, z + 0.071],
        [u, h, z + 0.071],
      ],
      seam
    )
    sheet(
      k,
      [
        [v, top - 0.104, back - 0.071],
        [u, h - 0.104, back - 0.071],
        [u, h, back - 0.071],
        [v, top, back - 0.071],
      ],
      seam
    )
  }
  for (const [x, h] of [profile[0], profile[profile.length - 1]])
    k.box(x, h - 0.055, (z + back) / 2, 0.081, 0.118, z - back + 0.155, seam)
}

function entrance(k: Kit) {
  glazed(k, -2.823, 2.702, 0.934, 2.043, { ...dark, lights: 1, transom: 0.394 })
  k.box(-2.625, 2.327, 0.417, 2.719, 0.193, 0.856, grey)
  k.box(-2.625, 2.376, 0.861, 2.774, 0.282, 0.061, seam)
  k.box(-1.332, 1.143, 0.111, 0.282, 2.28, 0.223, grey)
  k.box(-2.619, 1.122, 0.026, 1.784, 2.157, 0.088, 'matte:#252529')
  k.box(-3.02, 1.095, 0.086, 0.911, 2.037, 0.058, 'enamel:#222226')
  k.box(-2.097, 1.119, 0.086, 0.617, 1.977, 0.043, 'glass:#434447')
  k.box(-2.632, 1.079, 0.151, 0.025, 1.791, 0.031, 'metal:#c6baa8')
  k.box(-3.031, 0.89, 0.123, 0.331, 0.064, 0.025, 'metal:#c7b699')
  for (const y of [0.189, 0.429, 0.669, 1.109, 1.349, 1.589, 1.829])
    k.box(-3.025, y, 0.112, 0.909, 0.013, 0.015, 'matte:#151519')
  k.box(-2.606, 0.046, 0.137, 1.888, 0.091, 0.325, 'stone:#8c8072')
}

// The corner pipe at 205 collects the flat bay roof as well as the
// gutter. The box and bracket are on the narrow pier beside the door.
function endHouse(k: Kit) {
  const pipe = 'enamel:#302d2e'
  k.rod(0.171, -0.154, 0.068, 0.171, 5.463, 0.068, 0.041, pipe)
  k.rod(0.171, 5.443, 0.068, 0.171, 5.582, 0.184, 0.041, pipe)
  k.rod(0.172, 2.184, 0.069, 0.748, 2.427, 0.069, 0.036, pipe)
  k.box(3.248, 0.622, 0.081, 0.399, 0.486, 0.179, 'enamel:#c0b69f')
  k.box(3.248, 0.624, 0.18, 0.365, 0.402, 0.026, 'enamel:#e1dbcf')
  k.box(3.129, 0.186, 0.072, 0.037, 0.437, 0.041, pipe)
  k.rod(3.262, 2.208, 0, 3.262, 2.208, 0.273, 0.016, pipe, 5)
  k.rod(3.262, 2.01, 0, 3.262, 2.208, 0.239, 0.009, pipe, 4)
  for (const s of [-1, 1]) k.rod(3.262, 2.207, 0.264, 3.262 + s * 0.176, 1.727, 0.264, 0.005, pipe, 4)
  k.cyl(3.262, 1.691, 0.264, 0.173, 0.101, 0.113, 'matte:#514533', 8)
  for (const s of [-1, 0, 1])
    k.ball(3.262 + s * 0.124, 1.78 - s * s * 0.073, 0.265, 0.159, 0.108, 0.146, 'foliage:#4e622e')
}

export default {
  homes: {
    w1302276753(k) {
      k.at(origin[0], 0, origin[1], yaw, () => {
        wing(
          k,
          recess,
          [
            [left, 3.987],
            [step, 5.643],
          ],
          grey
        )
        wing(
          k,
          front,
          [
            [step, 5.996],
            [-3.316, 6.824],
            [right, 4.379],
          ],
          wall
        )
        for (let i = 0; i < 25; i++) {
          const t = (i + 0.5) / 25,
            h = 3.969 + t * 1.656
          k.box(left + t * (step - left), (h + divide) / 2, recess + 0.017, 0.025, h - divide, 0.032, seam)
        }
        k.box((left + step) / 2, divide, recess + 0.038, step - left, 0.092, 0.127, seam)
        k.at(0, 0, recess, 0, () => glazed(k, -5.479, 1.061, 1.479, 1.052, dark))
        k.at(0, 0, front, 0, () => entrance(k))
        k.at(0, 0, back, Math.PI, () => {
          glazed(k, 5.376, 1.044, 1.497, 1.076, dark)
          glazed(k, 2.904, 3.254, 1.214, 1.217, dark)
          glazed(k, 2.944, 0.108, 2.014, 1.997, dark)
        })
      })
    },
  },
  *paint(k) {
    yield* paintYard(k, gardens)
    onGround(k, origin, yaw, () => endHouse(k))
    along(k, pickets, 1.83, (w, _, last) => {
      for (const y of [0.171, 0.823]) k.box(0, y, 0.018, w, 0.096, 0.042, 'matte:#a48965')
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.47, 0, 0.087, 1.093, 0.086, 'matte:#887052')
      const n = Math.round(w / 0.159)
      for (let i = 0; i < n; i++)
        k.box(
          ((i + 0.5) * w) / n - w / 2,
          0.54,
          -0.018,
          0.082,
          0.963,
          0.024,
          i % 3 ? 'matte:#ac966e' : 'matte:#978565'
        )
    })
  },
} satisfies Place
