import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { along, alongParts, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { at, bend, left, length, opening, right, wicket } from './plans/northEndHouse'

const wall = 'gault:#b4a280'
const stone = 'stone:#aaa081'

function pillar(k: Kit, w: number) {
  // Banded gatepier with a stone ball and small nameplate.
  k.box(0, 1.209, 0, w, 2.764, w, wall)
  for (const h of [0.163, 0.317, 0.784, 1.43, 2.074, 2.568]) k.box(0, h, 0, w + 0.057, 0.118, w + 0.057, stone)
  k.box(0, 2.694, 0, w + 0.21, 0.144, w + 0.211, stone)
  k.box(0, 2.797, 0, w - 0.016, 0.116, w - 0.016, stone)
  k.cyl(0, 2.954, 0, 0.192, 0.31, 0.201, stone, 12)
  k.ball(0, 3.224, 0, 0.297, 0.295, 0.297, stone)
  k.box(0, 1.674, w / 2 + 0.022, w * 0.697, 0.287, 0.061, '#464139')
  for (const s of [-1, 1])
    k.box(0, 1.677 + s * 0.056, w / 2 + 0.062, w * (s < 0 ? 0.286 : 0.498), 0.019, 0.018, '#c3bda9')
}

function* topiary(k: Kit, start: number, end: number, count: number) {
  const length = (end - start) / count
  for (let i = 0; i < count; i++) {
    const x = start + length * i
    clippedHedge(
      k,
      [at(x + 0.101, -0.617), at(x + length - 0.101, -0.623)],
      2.181 + 0.047 * Math.sin(2.71 * i),
      1.119,
      i % 3 === 1 ? '#44583a' : '#4d6442'
    )
    if (i % 5 === 4) yield
  }
}

export default {
  *paint(k) {
    for (const line of [left, right]) {
      yield* alongParts(k, line, 2.526, (w) => {
        k.box(0, 0.367, 0, w + 0.019, 1.106, 0.339, wall)
        k.box(0, 0.892, 0, w + 0.027, 0.114, 0.368, 'gault:#ac986d')
        k.box(0, 0.986, 0, w + 0.044, 0.081, 0.394, stone)
      })
    }
    yield* topiary(k, 0, opening - 0.498, Math.round(opening / 2.98))
    yield* topiary(k, opening + 0.498, length, Math.round((length - opening) / 2.731))
    along(k, wicket, 1.6, (w) => {
      k.box(0, 0.849, 0, w, 1.644, 0.119, '#50483b')
      for (let i = -3; i <= 3; i++) k.box((i * w) / 7, 0.848, 0.065, 0.015, 1.619, 0.021, '#42382e')
      for (const y of [0.37, 1.331]) k.box(0, y, 0.071, w, 0.083, 0.076, '#665545')
      for (const s of [-1, 1]) k.box((s * w) / 2, 0.747, 0, 0.128, 2.007, 0.154, '#5b4c34')
    })
    clippedHedge(k, bend, 2.254, 0.957, '#4f623d')
    const [x, z] = bend[2]
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, Math.atan2(bend[1][1] - z, x - bend[1][0]), () => pillar(k, 0.833))
    )
    for (const [u, h] of [
      [2.12, 2.815],
      [7.111, 2.416],
      [opening + 1.733, 3.185],
      [length - 7.763, 2.813],
      [length - 2.116, 3.691],
    ])
      shrub(k, ...at(u, -1.8), h, '#526338')
  },
} satisfies Place
