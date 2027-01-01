import {
  dormer,
  estateFence,
  iron,
  light,
  lowerWing,
  panels,
  rail,
  red,
  screen,
  silver,
  volume,
} from '../avalonMeadows'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { houses, rails, yards } from './plans/beadBend'

type House = (typeof houses)[keyof typeof houses]

function large(k: Kit, home: House, end = false) {
  const {
    roofs: [main, wing],
    doors: [door],
  } = home
  const w = main.width / 2
  const brick = end ? 'brick:#b76245:#9d775f:0.683' : red
  volume(k, main, brick, () => {
    light(k, -2.376, 0.125, 1.548, 2.157)
    light(k, -2.376, 2.939, 1.548, 1.978)
    rail(k, -2.376, 2.907, 1.628)
    light(k, 0.013, 3.489, 0.391, 1.288)
    light(k, 2.531, 3.365, 1.293, 1.339)
    light(k, 2.531, 0.622, 1.293, 1.542)
    for (const x of [-2.534, 2.537]) dormer(k, main, x, 1.706)
    k.box(-w + 0.293, main.ridge + 0.255, -main.depth / 2, 0.656, 2.028, 0.787, silver)
    k.box(-w + 0.293, main.ridge + 1.281, -main.depth / 2, 0.735, 0.082, 0.838, iron)
    if (end)
      k.at(-w, 0, -main.depth / 2, -Math.PI / 2, () => {
        light(k, 0.774, 0.146, 0.57, 2.072)
        light(k, 0.774, 3.507, 0.561, 1.325)
        light(k, -2.039, 0.941, 1.125, 1.078)
      })
    if (home === houses.w389547787) {
      panels(k, main, 0.467, 4)
      k.at(w, 0, -main.depth / 2, Math.PI / 2, () => light(k, 0, 3.117, 0.591, 1.311))
    }
    k.at(0, 0, -main.depth, Math.PI, () => {
      light(k, -2.056, 0.149, 2.217, 2.043)
      light(k, 2.168, 0.138, 1.62, 2.017)
      for (const x of [-2.22, 2.162]) light(k, x, 3.042, 1.556, 1.614)
    })
  })
  if (wing) lowerWing(k, wing, brick)
  screen(k, door)
}

export default {
  homes: {
    w389547793: (k) => large(k, houses.w389547793, true),
    w389547785: (k) => large(k, houses.w389547785),
    w389547787: (k) => large(k, houses.w389547787),
    w389547789(k) {
      const {
        roofs: [body],
        doors: [door],
      } = houses.w389547789
      volume(k, body, 'brick:#bb694f:#a1826f:0.721', () => {
        for (const x of [-2.687, 2.835]) light(k, x, 3.172, 1.253, 1.428)
        light(k, 0.466, 3.2, 0.544, 1.427)
        k.box(-2.687, 1.38, 0.193, 1.577, 1.663, 0.489, silver)
        k.at(-2.687, 0, 0.443, 0, () => light(k, 0, 0.649, 1.296, 1.377))
        light(k, 2.835, 0.743, 1.199, 1.321)
        k.at(0, 0, -body.depth, Math.PI, () => {
          for (const x of [-2.657, 2.631]) {
            light(k, x, 0.161, 1.644, 1.943)
            light(k, x, 3.086, 1.323, 1.316)
          }
        })
      })
      screen(k, door)
    },
  },
  *paint(k) {
    yield* paintYard(k, yards)
    for (const line of rails) estateFence(k, line)
  },
} satisfies Place
