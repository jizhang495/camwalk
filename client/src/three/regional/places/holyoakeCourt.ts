import type { Kit } from '../../kit'
import { rigid } from '../../kit'
import { streetLamp } from '../eddingtonGround'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, back, lawnLamp, sign, steps, street, yard, yaw } from './plans/holyoakeCourt'

const zinc = 'metal:#888789'
const white = 'enamel:#edeae2'
const ink = '#292627'
const danger = '#b6382f'

function restrictions(k: Kit) {
  const [x, z] = sign
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw + 0.226, () => {
      k.cyl(0, 1.659, 0, 0.037, 0.039, 3.454, zinc, 8)
      k.box(0, 3.146, 0.037, 0.531, 0.537, 0.04, white)
      k.box(0, 3.146, 0.06, 0.483, 0.486, 0.017, 'enamel:#234e90')
      k.box(0, 3.112, 0.072, 0.064, 0.32, 0.011, white)
      k.box(0, 3.264, 0.077, 0.336, 0.093, 0.011, danger)
      k.rod(0, 2.496, 0.024, 0, 2.496, 0.064, 0.327, danger, 22)
      k.rod(0, 2.496, 0.06, 0, 2.496, 0.072, 0.271, white, 22)
      // Two small silhouettes on the no-motor-vehicles sign.
      k.box(0, 2.407, 0.083, 0.337, 0.089, 0.016, ink)
      k.box(0, 2.471, 0.083, 0.258, 0.064, 0.017, ink)
      for (const s of [-1, 1]) {
        k.box(0.121 * s, 2.338, 0.083, 0.051, 0.061, 0.016, ink)
        k.rod(0.107 * s, 2.579, 0.076, 0.107 * s, 2.579, 0.09, 0.048, ink, 8)
      }
      k.box(0, 2.592, 0.081, 0.164, 0.041, 0.013, ink)
      k.box(-0.023, 2.644, 0.082, 0.046, 0.114, 0.016, ink, 0, 0, -0.58)
      k.rod(0.013, 2.716, 0.079, 0.013, 2.716, 0.097, 0.033, ink, 8)
      k.box(0, 1.979, 0.051, 0.615, 0.304, 0.054, white)
      k.sign(0, 2.044, 0.083, 0.511, 0.107, 'Except for', 'transparent', ink)
      k.sign(0, 1.919, 0.083, 0.356, 0.093, 'access', 'transparent', ink)
    })
  )
  const [sx, sz] = street
  rigid(k, k.ground(sx, sz), () =>
    k.at(sx, 0, sz, 1.217, () => {
      for (const q of [-0.486, 0.486]) k.box(q, 0.504, 0, 0.041, 1.171, 0.044, 'metal:#313332')
      k.box(0, 0.931, 0.039, 1.048, 0.438, 0.061, ink)
      k.box(0, 0.931, 0.073, 0.993, 0.4, 0.023, white)
      k.sign(0, 1.012, 0.091, 0.865, 0.145, 'ELFLEDA', 'transparent', ink)
      k.sign(0, 0.834, 0.091, 0.55, 0.135, 'ROAD', 'transparent', ink)
    })
  )
  const [bx, bz] = back
  rigid(k, k.ground(bx, bz), () =>
    k.at(bx, 0, bz, yaw - 0.898, () => {
      k.cyl(0, 1.359, 0, 0.042, 0.043, 2.814, zinc, 8)
      k.box(0, 2.46, -0.051, 0.677, 0.644, 0.072, 'metal:#767677')
      for (const y of [2.29, 2.65]) k.box(0, y, -0.01, 0.618, 0.045, 0.038, zinc)
    })
  )
}

function approaches(k: Kit) {
  // The datum at the court stays fixed. Only the number and height of
  // risers to that datum change as the road climbs towards the corner.
  const level = 5.06
  for (const [u, w, v, h] of steps) {
    const [x, z] = at(u, 0)
    const ground = k.ground(...at(u, v))
    const top = level + h,
      bottom = Math.min(top - 0.08, ground)
    const n = Math.max(1, Math.round((top - bottom) / 0.148))
    const run = v / n
    rigid(k, bottom, () =>
      k.at(x, 0, z, yaw, () => {
        for (let i = 0; i < n; i++) {
          const y = ((top - bottom) * (n - i)) / n
          k.box(0, y / 2 - 0.138, (i + 0.5) * run, w, y + 0.276, run, 'stone:#918778')
          k.box(0, y - 0.013, (i + 1) * run, w + 0.02, 0.046, 0.065, 'stone:#b6ae9d')
        }
        k.box(0, (top - bottom) / 2 - 0.142, -0.477, w, top - bottom + 0.284, 0.96, 'stone:#867a6c')
      })
    )
  }
}

export default {
  *paint(k) {
    approaches(k)
    streetLamp(k, ...lawnLamp, yaw, 4.73)
    restrictions(k)
    yield* paintYard(k, yard)
  },
} satisfies Place
