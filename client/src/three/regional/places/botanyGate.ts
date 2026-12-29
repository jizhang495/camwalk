import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { alongParts, lampColumn } from '../placeParts'
import { lamp, leaf, north, rail, south, yaw } from './plans/botanyGate'

const iron = 'enamel:#202124'
const coping = 'stone:#857868'

// Crossed strips keep the thin irons legible from the drive and along the street.
function pales(k: Kit, w: number, low: number, high: number) {
  for (const y of [low + 0.12, high - 0.28, high - 0.15]) k.box(0, y, 0, w, 0.033, 0.046, iron)
  const n = Math.round(w / 0.116)
  for (let i = 1; i < n; i++) {
    const u = w * (i / n - 0.5)
    const y = high - 0.085
    for (const [a, b] of [
      [0.011, 0],
      [0, 0.011],
    ]) {
      k.tri([u - a, low, -b], [u + a, low, b], [u + a, y, b], iron)
      k.tri([u - a, low, -b], [u + a, y, b], [u - a, y, -b], iron)
      k.tri([u - a * 2, y, -b * 2], [u + a * 2, y, b * 2], [u, high, 0], iron)
    }
  }
}

function pier(k: Kit, at: Vec2) {
  stand(k, at, yaw, () => {
    // The red-brown gate bricks darken under the cap and at ground level.
    const lower = 'brick:#9d9691:#665549:0.58'
    k.box(0, 1.197, 0, 0.55, 1.534, 0.55, 'brick:#b2a7a0:#76604f:0.68')
    k.box(0, 2, 0, 0.564, 0.081, 0.564, lower)
    k.box(0, 0.14, 0, 0.62, 0.5, 0.62, lower)
    k.box(0, 0.414, 0, 0.628, 0.055, 0.628, coping)
    k.box(0, 2.105, 0, 0.63, 0.13, 0.63, coping)
    if (at === north) {
      k.box(-0.296, 1.83, 0, 0.052, 0.2, 0.39, iron)
      k.box(-0.328, 1.83, 0, 0.014, 0.14, 0.33, '#cac1ac')
    }
  })
}

export default {
  *paint(k) {
    yield* alongParts(k, rail, 2.9, (w) => {
      const x = -w / 2
      k.box(0, 0.084, 0, w, 0.31, 0.286, 'brick:#9fa296:#85796a:0.63')
      k.box(0, 0.26, 0, w, 0.079, 0.33, coping)
      pales(k, w, 0.291, 1.76)
      k.box(x, 1.018, 0, 0.058, 1.47, 0.06, iron)
      if (w > 1) k.rod(x, 1.51, 0, x + 0.44, 0.28, -0.129, 0.018, iron, 5)
    })
    for (const at of [north, south]) pier(k, at)
    yield* alongParts(k, leaf, 3, (w) => {
      pales(k, w, 0.15, 1.92)
      for (const x of [-w / 2, w / 2]) k.box(x, 1, 0, 0.076, 1.83, 0.079, iron)
      k.box(0, 0.15, 0, w, 0.081, 0.055, iron)
      k.rod(-w / 2, 0.19, -0.028, w / 2, 1.64, -0.028, 0.018, iron, 5)
      // The small red notice is visible, its wording isn't legible.
      k.box(0.17, 1.36, 0.04, 0.395, 0.428, 0.021, '#e1dcd3')
      k.box(0.17, 1.36, 0.054, 0.361, 0.396, 0.013, 'enamel:#802130')
      for (const [y, w] of [
        [1.231, 0.248],
        [1.339, 0.187],
        [1.398, 0.266],
        [1.479, 0.157],
      ])
        k.box(0.17, y, 0.065, w, 0.019, 0.01, '#d4c4b9')
    })
    lampColumn(k, ...lamp, yaw - Math.PI / 2, 5.61, 'metal:#7c8586')
    stand(k, lamp, yaw, () => {
      k.cyl(0, 2.24, 0.075, 0.165, 0.165, 0.04, 'enamel:#872625', 16, Math.PI / 2)
      k.cyl(0, 2.24, 0.101, 0.13, 0.13, 0.02, '#cfccc3', 16, Math.PI / 2)
      k.sign(0, 2.24, 0.116, 0.204, 0.132, '20', '#cfccc3', '#222220', 0, {
        font: 'Arial,sans-serif',
        height: 0.92,
        border: false,
      })
    })
  },
} satisfies Place
