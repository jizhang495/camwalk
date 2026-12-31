import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { along, gardenWall, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { at, back, gate, north, pole, pot, side, south, wicket } from './plans/ivyDene'

const gault = 'gault:#c8ad7f'
const black = '#292626'

function boarded(k: Kit, w: number, h: number, n: number, paint: string) {
  k.box(0, h / 2, 0, w, h, 0.067, '#222123')
  const space = w / n
  for (let i = 0; i < n; i++)
    k.box((i + 0.5) * space - w / 2, h / 2, 0.039, space - 0.011, h - 0.027, 0.049, paint)
  for (const s of [-1, 1]) k.box((s * w) / 2, h / 2, 0, 0.123, h + 0.153, 0.14, paint)
  for (const y of [0.317, h - 0.287]) k.box(0, y, -0.064, w, 0.113, 0.053, paint)
  k.box(0.197 - w / 2, 0.997, 0.082, 0.041, 0.154, 0.039, 'metal:#b2a482')
  k.box(0.24 - w / 2, 0.943, 0.099, 0.14, 0.028, 0.052, 'metal:#b2a482')
}

function wirePost(k: Kit) {
  const [x, z] = pole
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(-7.1, -3), () => {
      k.cyl(0, 4.517, 0, 0.091, 0.104, 9.548, '#77604b', 8)
      for (const y of [0.21, 1.821, 8.794, 9.071]) k.cyl(0, y, 0, 0.111, 0.111, 0.059, 'metal:#4e4a43', 8)
      k.box(0.161, 8.464, 0, 0.335, 0.582, 0.189, '#444447')
      k.box(0, 8.911, 0, 0.501, 0.047, 0.084, 'metal:#766d50')
      k.box(0, 1.704, 0.108, 0.116, 0.172, 0.036, '#dfdbbf')
    })
  )
}

function sapling(k: Kit) {
  const [x, z] = pot
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.236, z, 0.283, 0.203, 0.537, '#ad6243', 12)
    k.cyl(x, 0.496, z, 0.297, 0.291, 0.084, '#b9784e', 12)
    k.cyl(x, 0.54, z, 0.253, 0.253, 0.012, '#594630', 12)
    k.rod(x, 0.531, z, x + 0.039, 1.327, z + 0.026, 0.019, '#6a502f', 6)
    leafyShrub(k, [x, 0.763, z], 0.824, 0.689, foliage('#738435'), { seed: 21 })
  })
}

export default {
  *paint(k) {
    for (const line of [north, south]) gardenWall(k, line, 1.137, gault, 'gault:#af9677', 0.271)
    gardenWall(k, back, 1.149, 'render:#d8cabb', 'stone:#bab09c', 0.223)
    gardenWall(k, side, 0.367, gault, 'gault:#c9b492', 0.217)
    along(k, gate, Infinity, (w) => boarded(k, w, 1.779, 31, black))
    along(k, wicket, Infinity, (w) => boarded(k, w, 1.341, 10, '#574636'))
    pave(k, [at(5.563, 0.139), at(7.021, 0.129), at(7.227, 2.685), at(5.558, 2.654)], 0.019, 'stone:#aa9d86')
    wirePost(k)
    sapling(k)
    yield
    clippedHedge(k, [at(-14.439, 1.176), at(-10.875, 1.116)], 2.423, 0.951, '#4d602d')
    clippedHedge(
      k,
      [at(-9.897, 1.048), at(-5.707, 1.025), at(-0.412, 1.268), at(-0.477, 0.319)],
      2.689,
      1.084,
      '#485629'
    )
    // Taller loose growth and the climbers either side of the timber gates.
    for (const [u, v, h] of [
      [-12.983, 0.943, 3.727],
      [-8.318, 0.856, 3.834],
      [-5.802, 0.417, 3.964],
      [-3.144, 0.679, 3.406],
      [-1.517, 1.033, 3.25],
    ]) {
      const [x, z] = at(u, v)
      rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0, z], 2.134, h, foliage('#64793c'), { seed: u }))
      yield
    }
    for (const [u, v, h] of [
      [7.246, 0.345, 1.967],
      [10.923, 1.996, 2.238],
      [-0.361, 1.441, 3.195],
    ]) {
      const [x, z] = at(u, v)
      rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0, z], 0.731, h, foliage('#617735'), { seed: u }))
    }
  },
} satisfies Place
