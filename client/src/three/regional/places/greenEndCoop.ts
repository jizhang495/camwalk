import { bicycle } from '../../furniture'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { onGround } from '../brickWalls'
import { cycleStand, gardenWall, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { at, bikes, bin, racks, side, yaw } from './plans/greenEndCoop'

const steel = 'metal:#858887',
  charcoal = 'enamel:#282830',
  painted = 'enamel:#d0d6d6'

// Two weather hoods with open sides and folded newspapers on tilted shelves.
// Individual products, notice contents and the layout under the covers are estimates.
function rack(k: Kit) {
  k.box(0, 0.083, 0, 1.998, 0.19, 0.796, charcoal)
  k.box(0, 0.602, -0.379, 1.995, 0.904, 0.063, charcoal)
  k.box(0, 1.036, -0.035, 2.012, 0.084, 0.873, painted, 0.045)
  for (const s of [-1, 1]) {
    k.box(s * 0.962, 0.57, 0, 0.067, 0.89, 0.773, charcoal)
    k.box(s * 0.962, 0.561, 0.378, 0.085, 0.964, 0.096, painted, 0.177)
  }
  for (const y of [0.221, 0.605]) {
    k.box(0, y, 0, 1.935, 0.057, 0.717, charcoal, 0.142)
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.367
      const tint = ['#657677', '#cec3a6', '#a66256', '#e2d9bb', '#a6a293'][i]
      k.box(x, y + 0.118, 0.026, 0.324, 0.204, 0.449, tint, 0.143)
      k.box(x, y + 0.223, 0.045, 0.326, 0.023, 0.446, '#e8e2d6', 0.143)
    }
  }
}

function noticeWall(k: Kit) {
  gardenWall(k, side, 1.813, 'stock:#bea987', 'stone:#968775', 0.241)
  for (const v of [0.24, 3.612, 6.991, 10.398])
    onGround(k, at(12.351, v), yaw, () => {
      k.box(0, 0.849, 0, 0.357, 2.038, 0.345, 'brick:#885d48')
      k.box(0, 1.896, 0, 0.419, 0.076, 0.406, 'stone:#877562')
    })
  for (const v of [5.32, 8.707])
    onGround(k, at(12.214, v), yaw - Math.PI / 2, () => {
      k.box(0, 1.253, 0, 2.635, 0.786, 0.069, painted)
      panel(k, 0, 1.253, 0.04, 2.561, 0.722, '#148db2')
      for (let i = 0; i < 3; i++)
        panel(k, -0.119 * i, 1.347 - i * 0.106, 0.047, 1.914 - i * 0.24, 0.036, '#bbe5eb')
    })
}

export default {
  *paint(k) {
    // Keep the tapered apron inside w1327899791. The mulched bed
    // follows the newly planted tree rather than the temporary cones.
    pave(
      k,
      [at(-2.87, -0.107), at(0.345, 7.111), at(5.834, 12.144), at(12.354, 10.442), at(12.354, -0.107)],
      0.012,
      'flags:#a9a8a2'
    )
    pave(
      k,
      [
        at(2.584, 4.437),
        at(2.686, 5.416),
        at(3.022, 7.89),
        at(3.588, 9.762),
        at(5.536, 11.116),
        at(8.844, 11.18),
        at(9.605, 11.01),
        at(10.336, 10.044),
        at(10.086, 9.467),
        at(8.653, 8.394),
        at(4.473, 4.81),
        at(3.403, 4.115),
        at(2.974, 4.072),
      ],
      0.023,
      'aggregate:#543a28'
    )
    noticeWall(k)
    yield
    for (const position of racks) onGround(k, position, yaw, () => rack(k))
    onGround(k, bin, yaw, () => {
      k.box(0, 0.412, 0, 0.511, 0.877, 0.512, charcoal)
      for (const s of [-1, 1]) {
        k.box(0.214 * s, 0.905, 0, 0.071, 0.241, 0.493, charcoal)
        panel(k, 0, 0.907, s * 0.115, 0.39, 0.189, '#100f12')
      }
      k.box(0, 1.027, 0, 0.552, 0.079, 0.536, charcoal)
      panel(k, 0, 0.678, 0.261, 0.156, 0.146, '#aeb4aa')
    })
    yield
    onGround(k, bikes, yaw + Math.PI / 2, () => {
      for (const u of [-1.56, -0.52, 0.52, 1.56]) cycleStand(k, u, 0, steel)
      k.at(0.696, 0, 0, -0.048, () => bicycle(k, '#384b52', false))
    })
  },
} satisfies Place
