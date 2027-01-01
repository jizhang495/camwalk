import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { bins, boards, face, posts, terrace, yaw } from './plans/scotlandRoadCafe'

const timber = 'weatheredOak:#946e58'
const metal = 'metal:#807b76'
const dark = 'metal:#353332'

// A shallow corrugated shed roof on braced posts. The high return hides
// the yard to the left but leaves the pavement side of the terrace open.
function canopy(k: Kit) {
  k.box(-1.917, 1.672, -0.112, 3.845, 3.895, 0.151, timber)
  for (let i = 0; i < 20; i++) {
    const x = -3.842 + (i + 0.5) * 0.192
    k.box(x, 1.238, -0.004, 0.181, 2.941, 0.105, i % 3 ? 'weatheredOak:#916b51' : 'weatheredOak:#85624b')
    k.box(x, 3.157, 0.083, 0.181, 1.054, 0.075, i % 3 ? 'weatheredOak:#ad9a85' : 'weatheredOak:#948271')
  }
  k.box(1.676, 2.582, 1.867, 11.183, 0.082, 3.491, 'metal:#a09d90', 0.103)
  for (let i = 0; i < 95; i++)
    k.box(-3.862 + i * 0.118, 2.622, 1.867, 0.059, 0.034, 3.526, 'metal:#b5aea2', 0.103)
  for (const z of [0.316, 3.3]) k.box(1.661, 2.688 - z * 0.103, z, 11.168, 0.148, 0.136, timber)
  posts.forEach((x, i) => {
    k.box(x, 1.092, 3.3, 0.148, 2.416, 0.148, timber)
    k.box(x, 0.047, 3.3, 0.161, 0.284, 0.161, metal)
    k.box(x, 2.513, 1.855, 0.108, 0.101, 3.376, timber, 0.103)
    for (const side of [-1, 1]) {
      if ((i === 0 && side < 0) || (i === 3 && side > 0)) continue
      k.box(x + side * 0.263, 2.057, 3.3, 0.113, 0.679, 0.123, 'weatheredOak:#af8f77', 0, 0, -side * 0.822)
    }
  })
  // A small timber-topped table and two iron chairs, outside the glazing.
  k.box(4.553, 0.716, 1.239, 0.854, 0.059, 0.738, timber)
  for (const s of [-1, 1]) {
    const x = 4.553 + s * 0.704
    k.box(x, 0.421, 1.239, 0.437, 0.034, 0.46, timber)
    for (const z of [0.998, 1.478]) {
      k.box(4.553 + s * 0.334, 0.325, z, 0.031, 0.746, 0.031, dark)
      k.box(x + s * 0.212, 0.386, z, 0.028, 0.882, 0.028, dark)
      k.box(x - s * 0.212, 0.19, z, 0.028, 0.466, 0.028, dark)
    }
    for (const y of [0.683, 0.809]) k.box(x + s * 0.212, y, 1.239, 0.032, 0.033, 0.504, dark)
  }
}

function tradeBin(k: Kit, side: string, lid: string) {
  k.box(0, 0.638, 0, 1.197, 0.902, 0.881, side)
  k.box(0, 1.101, 0, 1.251, 0.118, 0.941, lid)
  for (const x of [-0.48, 0.48]) for (const z of [-0.326, 0.326]) k.box(x, 0.081, z, 0.118, 0.249, 0.114, dark)
  k.box(0, 0.713, 0.449, 0.548, 0.231, 0.022, '#d6d1c6')
  k.box(0, 0.726, 0.465, 0.327, 0.045, 0.013, side)
}

export default {
  *paint(k) {
    yield* paintYard(k, terrace)
    onGround(k, face(0, 0), yaw, () => canopy(k))
    bins.forEach(([x, z, colour], i) =>
      onGround(k, face(x, z), yaw, () => tradeBin(k, colour, i === 1 ? '#2376bd' : dark))
    )
    boards.forEach(([x, z, turn], i) =>
      onGround(k, face(x, z), yaw + turn, () => {
        const tint = ['#efa735', '#e9e0ce', '#674432'][i]
        k.box(0, 0.044, 0, 0.459, 0.095, 0.469, dark)
        k.box(0, 0.505, 0, 0.46, 0.887, 0.058, tint, 0.081)
        k.box(0, 0.532, 0.041, 0.406, 0.193, 0.026, '#fdedb9', 0.081)
        k.box(0, 0.532, 0.061, 0.273, 0.073, 0.025, '#594238', 0.081)
        k.box(0, 0.173, 0.071, 0.457, 0.081, 0.065, '#433c32')
      })
    )
    yield
  },
} satisfies Place
