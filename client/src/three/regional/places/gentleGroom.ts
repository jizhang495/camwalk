import { rigid, type Kit } from '../../kit'
import { letterBox } from '../millFixtures'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import { forecourt, letterbox, notice } from './plans/gentleGroom'

// The cabinet survives on the splayed return beside the old post office.
// Two framed leaves have notices and smaller pale slips behind the glass.
function cabinet(k: Kit) {
  const green = 'enamel:#374631'
  k.box(0, 1.442, 0.206, 1.425, 0.924, 0.123, green)
  for (const x of [-0.342, 0.342]) {
    k.box(x, 1.447, 0.274, 0.611, 0.759, 0.039, '#48583b')
    k.box(x + 0.274, 1.39, 0.321, 0.02, 0.072, 0.036, 'metal:#d0c692')
  }
  for (const [x, y, w, h] of [
    [-0.493, 1.634, 0.144, 0.232],
    [-0.262, 1.652, 0.157, 0.238],
    [0.168, 1.397, 0.226, 0.435],
    [0.358, 1.738, 0.111, 0.097],
    [0.493, 1.501, 0.177, 0.331],
  ]) {
    k.box(x, y, 0.301, w, h, 0.006, '#e6e2d2')
    for (const row of [1, 2, 3])
      k.box(x, y + h * (0.431 - 0.107 * row), 0.306, w * 0.707, h * 0.035, 0.005, '#897e62')
  }
  k.box(0, 1.443, 0.317, 0.064, 0.793, 0.054, green)
  k.box(0, 1.012, 0.264, 1.482, 0.069, 0.163, green)
  for (const s of [-1, 1]) k.box(s * 0.359, 1.952, 0.231, 0.777, 0.069, 0.214, green, 0, 0, -s * 0.165)
}
export default {
  *paint(k) {
    pave(k, forecourt, 0.033, 'asphalt:#b09a82')
    gardenWall(k, notice, 2.235, 'stock:#daa878', 'stock:#c8966d', 0.284)
    const [b, a] = notice,
      x = (a[0] + b[0]) / 2,
      z = (a[1] + b[1]) / 2
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, Math.atan2(a[1] - b[1], b[0] - a[0]), () => cabinet(k)))
    yield
    rigid(k, k.ground(...letterbox), () =>
      k.at(letterbox[0], 0.029, letterbox[1], Math.atan2(-9.3, -1.8), () => letterBox(k))
    )
  },
} satisfies Place
