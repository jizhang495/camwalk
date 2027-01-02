import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { stand } from './yardParts'

// Near-side indicator at the Huntingdon Road / Victoria Road signals.
// Both the figure and the call button face the waiting pedestrian, often
// on the *other* side of the post from the traffic head.
export function pedestrianControl(k: Kit, at: Vec2, yaw: number) {
  const dark = '#181c1e'
  const yellow = 'enamel:#e6af28'
  const stop = '!#e54633'
  const unlit = '#3c4343'
  stand(k, at, yaw, () => {
    for (const y of [0.81, 1.61]) k.cyl(0, y, 0, 0.06, 0.06, 0.071, '#efecdf', 10)
    k.box(0, 1.07, 0.103, 0.187, 0.325, 0.135, yellow)
    k.box(0, 1.071, 0.173, 0.149, 0.287, 0.016, dark)
    k.box(0, 1.15, 0.183, 0.107, 0.056, 0.009, '#59372a')
    k.cyl(0, 1.016, 0.189, 0.044, 0.044, 0.025, 'metal:#b9b8ab', 12, Math.PI / 2)
    k.cyl(0, 0.893, 0.119, 0.022, 0.011, 0.045, dark, 8)
    // Red standing figure above an unlit walk symbol.
    k.box(0, 1.431, 0.102, 0.22, 0.347, 0.134, yellow)
    k.box(0, 1.431, 0.173, 0.19, 0.317, 0.025, dark)
    k.box(0, 1.583, 0.219, 0.19, 0.018, 0.083, dark)
    k.cyl(0, 1.548, 0.188, 0.014, 0.014, 0.007, stop, 9, Math.PI / 2)
    k.box(0, 1.505, 0.188, 0.032, 0.051, 0.006, stop)
    for (const s of [-1, 1]) {
      k.box(s * 0.01, 1.456, 0.188, 0.013, 0.05, 0.006, stop)
      k.box(s * 0.025, 1.506, 0.188, 0.009, 0.046, 0.006, stop, 0, 0, s * 0.12)
    }
    k.cyl(0.013, 1.392, 0.188, 0.015, 0.015, 0.007, unlit, 9, Math.PI / 2)
    k.box(0.002, 1.353, 0.188, 0.027, 0.052, 0.007, unlit, 0, 0, -0.27)
    for (const s of [-1, 1]) {
      k.box(0.015 * s, 1.311, 0.188, 0.014, 0.059, 0.007, unlit, 0, 0, s * 0.53)
      k.box(0.023 * s, 1.352, 0.188, 0.011, 0.059, 0.007, unlit, 0, 0, s * 0.94)
    }
  })
}
