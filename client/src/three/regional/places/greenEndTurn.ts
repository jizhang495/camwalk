import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { drives, gates, pair, pairYaw, porch, porchYaw } from './plans/greenEndTurn'

const dark = '#322e2a'
const pale = '#ede9df'

function hood(k: Kit, from: number, to: number, height: number, material: string) {
  const mid = (from + to) / 2
  k.box(mid, height, 0.503, to - from, 0.109, 1.157, material, 0.377)
  k.box(mid, height - 0.215, 1.022, to - from, 0.109, 0.127, dark)
  k.box(mid, height - 0.288, 0.539, to - from, 0.056, 0.964, pale)
  k.box(mid, height + 0.223, 0.055, to - from, 0.069, 0.129, 'metal:#605f5c')
}

// Long hood across both brick bays. There is a painted timber bracket to
// the right of the entrance and a pipe beside the second bay.
// https://www.rightmove.co.uk/house-prices/details/fe919f19-e145-46ce-9f44-3d531848b40e
function detached(k: Kit) {
  hood(k, 0.081, 9.073, 2.837, 'concreteTile:#484237')
  k.box(4.939, 2.134, 0.147, 0.089, 0.797, 0.102, pale)
  k.box(4.939, 2.238, 0.476, 0.077, 0.053, 0.933, pale, -0.713)
  k.box(5.574, 2.624, 0.117, 0.085, 5.274, 0.096, dark)
  k.box(5.119, 1.593, 0.149, 0.172, 0.368, 0.206, dark)
  k.box(5.119, 1.611, 0.168, 0.176, 0.178, 0.21, 'light:#f4dfbc')
  k.box(4.848, 1.165, 0.087, 0.276, 0.347, 0.166, '#352d29')
  k.box(4.848, 1.362, 0.102, 0.328, 0.062, 0.215, dark, -0.16)
  for (const x of [3.437, 5.137, 5.579, 6.397, 8.523]) {
    k.cyl(x, 0.168, 0.988, 0.172, 0.129, 0.345, '#a95c3f', 8)
    k.cyl(x, 0.318, 0.988, 0.19, 0.19, 0.059, '#b46f53', 8)
    k.cyl(x, 0.423, 0.988, 0.146, 0.192, 0.24, '#576e2d', 8)
  }
}

// The gault wall runs into this downpipe. The left slope stops short of
// the front door, the darker one continues as far as the brick pier.
function semis(k: Kit) {
  hood(k, -3.393, 0, 2.872, 'plainClay:#c66644')
  hood(k, 0, 5.607, 2.872, 'plainClay:#934932')
  for (const x of [-4.444, 4.446]) {
    k.box(x, 2.249, 0.034, 0.946, 0.198, 0.071, 'glass:#7c8888')
    k.box(x, 2.374, 0.031, 1.056, 0.077, 0.094, pale)
    k.box(x, 0.476, 0.071, 0.026, 0.672, 0.045, dark)
    k.box(x, 1.4, 0.071, 0.036, 0.716, 0.039, dark)
  }
  k.box(0, 1.309, 0.684, 0.079, 2.716, 0.095, dark)
  k.box(5.356, 1.243, 0.4, 0.307, 2.698, 0.816, 'stock:#c7bca5')
  k.box(0.253, 0.647, 0.703, 0.312, 0.338, 0.118, '#bdbcb7')
}

function leaf(k: Kit, w: number, h: number) {
  const iron = 'enamel:#2b2a2a'
  const tall = h > 2
  const count = Math.round(w / 0.168)
  for (const y of [0.062, h - 0.093]) k.box(0, y, 0, w, 0.031, 0.032, iron)
  for (let i = 0; i <= count; i++) {
    const x = w * (i / count - 0.5)
    const post = i === 0 || i === count
    const size = post ? 0.056 : 0.018
    k.box(x, h / 2, 0, size, h, size, iron)
    if (tall) k.cyl(x, h - 0.021, 0, 0.004, 0.035, 0.122, iron, 5)
  }
  if (tall) {
    k.box(0, 0.942, 0, w, 0.041, 0.035, iron)
    k.box(0, 1.959, 0, w, 0.031, 0.033, iron)
  } else {
    for (const sign of [-1, 1]) {
      k.box(0.126 * sign, 0.439, 0.022, 0.023, 0.747, 0.021, iron, 0, 0, sign * 0.297)
      k.box(0.126 * sign, 0.813, 0.022, 0.116, 0.02, 0.021, iron)
    }
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, drives)
    onGround(k, porch(0, 0), porchYaw, () => detached(k))
    onGround(k, pair(0, 0), pairYaw, () => semis(k))
    yield
    for (const [[x, z], [u, v], height] of gates) {
      const w = Math.hypot(u - x, v - z)
      onGround(k, [(x + u) / 2, (z + v) / 2], Math.atan2(z - v, u - x), () => leaf(k, w, height))
    }
  },
} satisfies Place
