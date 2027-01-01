import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { cypress, doors, posts, yard, yaw } from './plans/hurstPair'

// No. 2 has metal strip windows. Narrow side casements admit light
// either side of a much wider pane with one small vent at its head.
// https://www.onthemarket.com/details/10332457/
function casement(k: Kit, x: number, up: boolean) {
  const top = up ? 4.966 : 2.331,
    h = up ? 0.978 : 1.214,
    low = top - h
  const paint = 'enamel:#e0ded5',
    bar = 'enamel:#d4d4cb'
  const rows = up ? 3 : 4
  const lintel = x > 8 ? 'render:#eceae0' : 'stone:#cabfa9'
  k.box(x, top + 0.108, 0.012, 2.872, 0.216, 0.058, lintel)
  for (const u of [-0.755, 0.755]) k.box(x + u, low + h / 2, -0.043, 0.049, h - 0.046, 0.052, paint)
  for (let i = 1; i < rows; i++) k.box(x, low + (i * h) / rows, -0.052, 2.48, 0.022, 0.038, bar)
  const rise = h / rows
  for (const d of [-1, 1]) {
    k.box(x + d * 0.136, top - rise / 2, -0.046, 0.024, rise, 0.031, paint)
    k.rod(x + d * 0.123, top - 0.067, -0.046, x, top - rise + 0.026, -0.046, 0.011, paint, 4)
  }
}

function porch(k: Kit, x: number, i: number) {
  const slab = 'stone:#b8ab91'
  k.box(x, 2.456, 0.461, 2.085, 0.138, 0.949, slab)
  k.box(x, 2.543, 0.451, 2.139, 0.041, 0.973, 'stone:#cdc1a5')
  k.box(posts[i], 1.056, 0.461, 0.245, 2.661, 0.734, masonry('gault:#cab98f'))
  k.box(x, -0.108, 0.207, 1.349, 0.372, 0.49, 'stone:#ad9a7f')
}

function evergreen(k: Kit) {
  const [x, z] = cypress,
    base = terrainHeight(x, z)
  k.cyl(x, base + 2.99, z, 0.056, 0.111, 6.18, 'weatheredOak:#514335', 7)
  for (const [dx, dz, y, w, h, tint] of [
    [0, 0, 0.04, 4.26, 5.104, '#657d35'],
    [0.82, 0.74, 1.59, 4.072, 4.249, '#698532'],
    [-0.19, 0.12, 2.55, 3.71, 3.671, '#617834'],
    [0.19, 0.18, 4.073, 2.281, 2.96, '#73883a'],
  ] as const)
    leafyShrub(k, [x + dx, base + y, z + dz], w, h, foliage(tint), {
      seed: y * 77,
      cards: Math.round(16 * w * h + 25),
      size: 0.32,
    })
}

export default {
  *paint(k) {
    // Foundation and opening levels are those of w170739124 in w4075970.
    k.at(835.2, 6.572, -1685.5, yaw, () => {
      for (const x of [1.848, 6.371, 10.83, 15.75]) {
        casement(k, x, false)
        casement(k, x, true)
      }
      doors.forEach((x, i) => porch(k, x, i))
      // The downpipes appear on the wall behind the neighbouring practice gate.
      for (const z of [-6.76, -9.96])
        k.cyl(17.616 - z * 0.005, 2.876, z, 0.036, 0.036, 6.08, 'enamel:#373432', 6)
    })
    yield
    yield* paintYard(k, yard)
    evergreen(k)
  },
} satisfies Place
