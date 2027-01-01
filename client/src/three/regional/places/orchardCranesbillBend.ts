import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel as strip } from '../../wallPanel'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { casement } from '../orchardAsterParts'
import { door, pipe } from '../orchardFacades'
import { at, mix } from '../orchardSweetpeaBends'
import { chalk } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { bend, blade, f, garden, hip, lamp, rear, yaw } from './plans/orchardCranesbillBend'

const slate = 'slate:#53545b'
const zinc = 'metal:#424140'
const cedar = coat('plank:#735344')
const low = 5.642
function entrance(k: Kit, x: number, finish: string) {
  door(k, x, finish, 'squares', false)
  k.box(x, 2.364, 0.443, 1.476, 0.143, 1.048, 'enamel:#f2e4cc')
  k.box(x, 2.455, 0.448, 1.595, 0.083, 1.13, zinc)
  for (const s of [-1, 1]) k.rod(x + 0.561 * s, 2.051, 0.093, x + 0.561 * s, 2.342, 0.752, 0.074, '#e5dbbe', 4)
}
function timber(k: Kit, site: Feature) {
  const top = 8.166
  const apex = at(f(2.779, -6.484), 10.197)
  for (let i = 0; i < 4; i++) {
    const a = at(hip[i], top),
      b = at(hip[(i + 1) % 4], top)
    sheet(k, [a, b, apex], slate)
    k.rod(...a, ...apex, 0.066, 'plain:#ad9169', 6)
  }
  walls(
    k,
    site,
    top,
    ({ w }, base, i) => {
      const lower = i === 1 || i === 2 ? low : base
      panel(k, -w / 2, w / 2, lower, top, 0, cedar)
      for (let j = 1; j < 51; j++) {
        const y = 0.161 * j
        if (y > lower) strip(k, 0, y, 0.026, w, 0.014, j % 4 === 0 ? '#967464' : '#4b372e')
      }
      k.box(0, top - 0.047, 0.117, w + 0.234, 0.128, 0.281, zinc)
      if (i === 0) {
        for (const x of [-1.378, 1.283])
          for (const y of [4.129, 6.943]) casement(k, x, y, 1.189, 1.256, 2, 'none')
        casement(k, -1.365, 1.49, 1.34, 1.092, 2, 'none')
        entrance(k, 1.359, 'enamel:#778990')
        k.box(2.294, 0.946, 0.047, 0.387, 0.532, 0.123, 'enamel:#d8d7d0')
        pipe(k, -w / 2 + 0.118, top)
      } else if (i === 3) {
        for (const x of [-1.279, 0, 1.279])
          for (const y of [4.184, 6.979]) casement(k, x, y, 0.588, 1.085, 1, 'none')
        casement(k, 0, 1.194, 3.485, 2.148, 4, 'none')
        k.box(0, 2.39, 0.171, 3.661, 0.177, 0.439, 'enamel:#d9cdb9')
      }
    },
    hip
  )
  const [a, b, c, d] = rear.map((v) => at(v, low))
  const topA = at(mix(rear[0], rear[1]), 7.186),
    topB = at(mix(rear[2], rear[3]), 7.186)
  sheet(k, [a, topA, topB, d], slate)
  sheet(k, [topA, b, c, topB], slate)
  sheet(k, [c, d, topB], chalk.tint)
  walls(
    k,
    site,
    low,
    ({ w }, base, i) => {
      if (i === 0) return
      panel(k, -w / 2, w / 2, base, low, 0, chalk)
      if (i !== 1) {
        casement(k, 0, 4.11, 1.217, 1.266)
        casement(k, 0, 1.344, 1.318, 1.117)
      }
    },
    rear
  )
}
// The side gable is turned onto the grass. Its short roof meets the
// shallower hip above the corner light.
function turn(k: Kit, site: Feature) {
  const p = bend.map((v) => at(v, low))
  const a = at(f(5.575, -6.381), 7.668)
  const b = at(f(10.536, -6.556), 7.668)
  const peak = at(mix(bend[3], bend[4]), 7.847)
  sheet(k, [p[0], p[1], b, a], slate)
  sheet(k, [p[1], p[2], b], slate)
  sheet(k, [p[2], p[3], peak, b], slate)
  sheet(k, [p[3], p[4], peak], chalk.tint)
  sheet(k, [p[4], p[5], b, peak], slate)
  sheet(k, [p[5], p[6], b], slate)
  sheet(k, [p[6], p[7], a, b], slate)
  sheet(k, [p[7], p[0], a], slate)
  for (const [u, v] of [
    [a, b],
    [b, peak],
    [peak, p[3]],
    [peak, p[4]],
  ])
    k.rod(...u, ...v, 0.081, zinc, 6)
  walls(
    k,
    site,
    low,
    ({ w }, base, i) => {
      if (i === 7) return
      panel(k, -w / 2, w / 2, base, low, 0, chalk)
      k.box(0, low - 0.03, 0.12, w + 0.067, 0.148, 0.219, zinc)
      if (i === 0) {
        casement(k, -1.504, 1.396, 1.206, 1.162, 1, 'none')
        casement(k, 0.107, 1.396, 0.611, 1.162, 1, 'none')
        k.box(-0.718, 0.765, 0.053, 0.429, 0.562, 0.133, 'enamel:#dfdcd6')
        k.box(-0.705, 0.265, 0.057, 0.058, 0.542, 0.061, 'metal:#77736a')
        for (const x of [-1.504, 1.441]) casement(k, x, 4.113, 1.025, 1.197, 1, 'none')
        entrance(k, 1.441, 'enamel:#222f4a')
        pipe(k, -w / 2 + 0.153, low)
      } else if (i === 1) casement(k, 0, 1.377, 0.473, 0.818, 1, 'none')
      else if (i === 3 || i === 4 || i === 6) {
        for (const y of [1.412, 4.151]) {
          casement(k, 0, y, 1.381, 1.427, 2, 'none')
          k.box(0, y + 0.073, 0.157, 1.382, 0.063, 0.056, zinc)
        }
      }
    },
    bend
  )
}
export default {
  homes: { w868696693: timber, w868696692: turn },
  *paint(k) {
    yield* paintYard(k, garden)
    lampColumn(k, ...lamp, yaw - Math.PI / 2, 5.258, 'metal:#646562')
    onGround(k, blade, yaw - Math.PI / 2, () => {
      for (const s of [-1, 1]) k.box(s * 0.566, 0.417, 0, 0.052, 1.095, 0.054, zinc)
      k.box(0, 0.841, 0, 1.256, 0.168, 0.052, 'enamel:#e9e5da')
      k.sign(0, 0.842, 0.033, 1.152, 0.146, 'CRANESBILL CLOSE', '#f4f0dc', '#444448', 0, { weight: 600 })
      k.box(0.593, 0.838, 0.042, 0.061, 0.141, 0.029, 'enamel:#47829a')
    })
  },
} satisfies Place
