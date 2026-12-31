import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { gravelUV, pave, shrub } from '../placeParts'
import { frameAt } from '../solidSpans'

// The shared wall of 3 and 4. Measurements from the corner photograph
// are relative to its front. The gate, wing and bay are in w4008108.
const yaw = Math.atan2(-4.1, 3.9)
const at = frameAt([1179.5, -1548.6], yaw)

function fittings(k: Kit) {
  const pipe = 'enamel:#ebd5a0'
  k.box(3.91, 2.981, 0.045, 0.037, 0.693, 0.037, pipe)
  k.box(4.792, 2.648, 0.045, 1.784, 0.036, 0.039, pipe)
  k.box(5.684, 2.648, -0.261, 0.04, 0.038, 0.639, pipe)
  // The flat wing has a broad painted fascia under a thin felt lip.
  k.box(8.335, 5.054, -3.12, 5.411, 0.256, 0.166, 'enamel:#ede9df')
  k.box(8.335, 5.207, -3.125, 5.458, 0.047, 0.216, 'metal:#726d62')
  k.box(2.03, 0.076, 1.215, 3.751, 0.119, 0.134, '#ab916a')
  const cable = 'metal:#39352f'
  k.box(0.772, 2.778, 0.027, 0.021, 4.635, 0.02, cable)
  k.box(0.444, 0.497, 0.039, 0.668, 0.021, 0.02, cable)
  k.box(0.438, 2.396, 0.059, 0.239, 0.226, 0.121, '#b6ab8a')
  for (const [x, y, r] of [
    [-1.515, 4.428, 0.347],
    [-0.867, 3.822, 0.239],
  ]) {
    k.box(x, y - 0.121, 0.139, 0.061, 0.081, 0.282, cable)
    k.cyl(x, y, 0.312, r * 0.76, r, 0.084, 'metal:#373732', 12, 1.19, -0.436)
    k.rod(x, y - r * 0.89, 0.228, x - 0.103, y - r * 0.6, 0.493, 0.025, cable, 5)
  }
}

function screens(k: Kit) {
  const timber = '#866b56'
  for (const x of [10.98, 12.638, 14.23]) k.box(x, 0.986, -3.178, 0.112, 2.014, 0.124, timber)
  k.box(12.591, 1.931, -3.177, 3.192, 0.065, 0.067, timber)
  for (let i = 0; i < 21; i++) k.box(11.114 + i * 0.149, 1.747, -3.177, 0.037, 0.345, 0.041, timber)
  k.box(12.507, 0.935, -3.086, 0.172, 0.051, 0.076, 'metal:#594c42')
  // The lattice sits on the solid fence dividing the gravel courts.
  for (let i = 0; i <= 3; i++) k.box(-0.018, 0.818, 0.183 + i * 1.579, 0.091, 1.647, 0.098, '#725441')
  k.box(-0.018, 1.588, 2.552, 0.081, 0.063, 4.814, timber)
  for (let i = 0; i < 15; i++) {
    const z = 0.215 + i * 0.284
    k.box(-0.034, 1.294, z + 0.291, 0.033, 0.827, 0.039, timber, 0.79)
    k.box(0.001, 1.294, z + 0.291, 0.03, 0.827, 0.039, '#6e523d', -0.79)
  }
}

export default {
  *paint(k) {
    onGround(k, at(0, 0), yaw, () => {
      fittings(k)
      screens(k)
    })
    yield
    pave(
      k,
      [at(0.03, 1.265), at(5.89, 1.265), at(11.864, 2.413), at(8.98, 9.416), at(0.024, 9.416)],
      -0.012,
      'aggregate:#c7ac83',
      gravelUV
    )
    pave(
      k,
      [at(5.645, -3.138), at(14.19, -3.138), at(11.864, 2.413), at(5.89, 1.265)],
      -0.014,
      'asphalt:#aaa093'
    )
    pave(k, [at(0.05, 0.016), at(3.878, 0.016), at(3.878, 1.224), at(0.05, 1.224)], -0.011, '#68543f')
    for (const x of [0.637, 2.959, 3.49])
      shrub(k, ...at(x, 0.904), x < 2 ? 0.37 : 0.65, x < 2 ? '#726946' : '#776542')
  },
} satisfies Place
