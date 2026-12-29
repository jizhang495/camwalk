import { panel } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import { length, yawOf } from '../../roadPlan'
import type { Place } from '../placePainters'
import { east, west } from './plans/zoologyScreen'

// The screen is lower and much more weathered than the building behind.
// Estimate the door position and four courses above the plinth from Geograph 7857163.
const coping = 'portland:#958c7f'
const dress = 'portland:#d2c7b8'
const faces = ['portland:#c4bdad', 'portland:#bbb4aa', 'portland:#c6b8a9', 'portland:#b2aea6']

// Soft patches on either side of the door cross bed joints and stop
// below the coping. Vary the stone itself, leaving its grain continuous.
function stain(x: number, y: number) {
  const spot = (u: number, v: number, w: number, h: number) =>
    Math.max(0, 1 - ((x - u) / w) ** 2 - ((y - v) / h) ** 2)
  return (
    1 -
    0.49 * spot(3.41, 1.31, 1.17, 0.41) -
    0.44 * spot(6.58, 1.17, 1.28, 0.57) -
    0.58 * spot(8.83, 1.36, 0.81, 0.44)
  )
}

function screen(k: Kit, a: number, b: number) {
  const mid = (a + b) / 2
  k.box(mid, 0.884, 0, b - a, 2.028, 0.246, '#57504a')
  const cuts = [-0.13, 0.57, 0.959, 1.324, 1.655, 1.909]
  for (let i = 1; i < cuts.length; i++) {
    const lo = cuts[i - 1],
      hi = cuts[i]
    const n = Math.round((b - a) / 1.15) + (i % 2)
    for (let j = 0; j < n; j++) {
      const l = a + (j * (b - a)) / n + 0.011,
        r = a + ((j + 1) * (b - a)) / n - 0.011
      const finish = faces[(j + 3 * i) % faces.length]
      const base = lo + 0.019,
        top = hi - 0.019
      const parts = i === 3 || i === 4 ? 3 : 1
      for (let part = 0; part < parts; part++) {
        const x = l + (part * (r - l)) / parts,
          u = l + ((part + 1) * (r - l)) / parts
        const bottom = i === 1 ? 0.57 : 0.99
        const upper = i === 5 ? 0.61 : 1.07
        const a = bottom * stain(x, base),
          b = bottom * stain(u, base)
        const c = upper * stain(u, top),
          d = upper * stain(x, top)
        k.tri([x, base, 0.134], [u, base, 0.134], [u, top, 0.134], finish, undefined, [a, b, c])
        k.tri([x, base, 0.134], [u, top, 0.134], [x, top, 0.134], finish, undefined, [a, c, d])
      }
    }
  }
  k.box(mid, 1.933, 0.024, b - a, 0.083, 0.307, 'portland:#746b62')
  k.box(mid, 2.011, 0.022, b - a, 0.078, 0.372, coping)
}

function door(k: Kit, x: number) {
  k.box(x, 0.931, -0.073, 0.974, 2.094, 0.11, 'weatheredOak:#645a53')
  // Recessed horizontal timber panels under the dark head of the door.
  for (let i = 0; i < 4; i++) {
    const h = 0.37 + i * 0.339
    panel(k, x, h, -0.005, 0.714, 0.31, 'weatheredOak:#82756b', 0.91, 0.71)
    k.box(x, h + 0.157, 0.008, 0.743, 0.042, 0.058, 'wood:#635851')
  }
  panel(k, x, 1.731, -0.004, 0.858, 0.313, '#231f20', 0.85, 0.3)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.574, 1.023, 0.034, 0.204, 2.286, 0.381, dress)
    k.box(x + side * 0.381, 0.86, -0.009, 0.086, 1.498, 0.067, 'wood:#594f4a')
    k.rod(x, 2.176, 0.245, x + side * 0.601, 2.034, 0.245, 0.026, coping, 6)
  }
  k.box(x, 0.182, 0.014, 0.897, 0.09, 0.068, 'wood:#4c433e')
  k.box(x + 0.36, 1.06, 0.044, 0.057, 0.154, 0.062, 'metal:#766656')
  k.tri([x - 0.574, 2.033, 0.236], [x + 0.574, 2.033, 0.236], [x, 2.176, 0.236], 'portland:#ece1cf')
  k.box(x, 2.079, 0.051, 0.984, 0.201, 0.355, dress)
  k.box(x, 2.192, 0.042, 1.391, 0.093, 0.413, coping)
}

export default {
  paint(k) {
    const span = length(west, east)
    k.at(west[0], 0, west[1], yawOf(west, east), () =>
      rigid(k, k.ground(span / 2, 0), () => {
        const x = 4.75
        screen(k, 0, x - 0.672)
        door(k, x)
        screen(k, x + 0.672, span)
      })
    )
  },
} satisfies Place
