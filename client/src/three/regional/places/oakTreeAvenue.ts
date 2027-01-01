import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { gravelUV, pave, sheet, shrub, type P3 } from '../placeParts'
import { frameAt } from '../solidSpans'

// Pocock+Shaw, 70 Oak Tree Avenue. The shared lean-to, casements,
// paths, hedging and fences belong to the street study on w4008090.
const yaw = Math.atan2(4.2, 5.4)
const at = frameAt([1107.5, -1616.2], yaw)
const wire = 'metal:#423f39'

// A gate under a half-round brick arch. The fitted planks continue the
// closed store door. No through passage is shown in the photograph.
function gate(k: Kit) {
  const spring = 1.792,
    r = 0.604
  const outer = (i: number, d: number, z: number): P3 => {
    const a = (Math.PI * i) / 14
    return [d * Math.cos(a), spring + d * Math.sin(a), z]
  }
  const board = 'enamel:#bdaea0'
  for (let i = 0; i < 14; i++) {
    const a = outer(i, r, 0.036),
      b = outer(i + 1, r, 0.036)
    sheet(k, [[0, spring, 0.036], a, b], board)
    sheet(k, [a, outer(i, r + 0.147, 0.054), outer(i + 1, r + 0.147, 0.054), b], i % 2 ? '#b69870' : '#bfa47a')
    sheet(k, [outer(i, r, 0.016), a, b, outer(i + 1, r, 0.016)], '#695842')
  }
  for (let i = -4; i < 5; i++) {
    const x = i * 0.13
    const h = Math.sqrt(r * r - x * x)
    k.box(x, spring + h / 2, 0.04, 0.011, h, 0.009, '#94826f')
  }
  for (const s of [-1, 1]) {
    k.box(0.708 * s, spring - 0.045, 0.056, 0.203, 0.092, 0.092, '#986953')
    k.box(0.527, 1.147 + s * 0.239, 0.049, 0.061, 0.201, 0.055, wire)
  }
  k.box(0.49, 1.131, 0.08, 0.119, 0.049, 0.073, wire)
}

function aerial(k: Kit, x: number, y: number) {
  k.box(x, y - 0.081, 0.131, 0.067, 0.131, 0.307, wire)
  k.cyl(x, y, 0.293, 0.21, 0.263, 0.083, 'metal:#5c5a56', 14, 1.19, -0.343)
  k.box(x - 0.101, y - 0.09, 0.421, 0.024, 0.029, 0.376, wire, -0.367, -0.361)
  k.box(x - 0.167, y - 0.038, 0.598, 0.061, 0.074, 0.087, wire)
}

export default {
  *paint(k) {
    onGround(k, at(0, 0), yaw, () => {
      k.at(6.049, 0, 0, 0, () => gate(k))
      aerial(k, 3.295, 3.627)
      aerial(k, -1.887, 3.416)
      const box = 'enamel:#bbb3a5'
      k.box(2.235, 0.652, 0.108, 0.455, 0.51, 0.212, box)
      k.box(2.235, 0.652, 0.228, 0.386, 0.445, 0.035, '#ada397')
      k.box(2.196, 0.325, 0.103, 0.044, 0.243, 0.046, wire)
      k.box(3.325, 2.072, 0.054, 0.023, 3.114, 0.025, wire)
      k.box(2.893, 0.525, 0.054, 0.877, 0.026, 0.027, wire)
      k.box(3.131, 2.902, 0.065, 7.886, 0.024, 0.022, wire)
    })
    yield
    pave(
      k,
      [at(1.62, 1.41), at(5.37, 1.41), at(5.31, 5.735), at(1.286, 5.88)],
      -0.015,
      'aggregate:#c7ae8e',
      gravelUV
    )
    pave(k, [at(5.487, 0.043), at(6.614, 0.043), at(6.652, 5.649), at(5.487, 5.739)], -0.012, 'asphalt:#8a7b71')
    for (const [x, z, h] of [
      [4.074, 0.467, 0.532],
      [4.497, 0.629, 0.615],
      [5.014, 0.419, 0.467],
    ])
      shrub(k, ...at(x, z), h, x < 4.6 ? '#938052' : '#686f37')
  },
} satisfies Place
