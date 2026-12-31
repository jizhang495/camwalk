import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { homePlans, toWorld } from '../homePlan'
import { gravelUV, pave } from '../placeParts'
import { bayHeads } from '../suburbanHome'
import type { Place } from '../placePainters'

// 11 and 13, the 2023 brochure. Short red headers turn a string course
// up and down in steps. Follow each half of the surveyed party line.
function diamond(k: Kit, wide: number, sign: number) {
  for (let course = -10; course <= 10; course++) {
    const inset = (10 - Math.abs(course)) * 0.055
    const x = (sign > 0 ? 0 : wide) + sign * (inset + 0.079)
    const colour = course % 3 ? '#a94f32' : '#97422f'
    k.box(x, 4.58 + course * 0.095, 0.021, 0.158, 0.089, 0.048, colour)
  }
}

export default {
  *paint(k) {
    for (const [i, id] of ['w172667579', 'w173450849'].entries()) {
      const [{ frame, datum, wide }] = homePlans.get(id)!
      rigid(k, datum, () =>
        k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => diamond(k, wide, i ? 1 : -1))
      )
      yield
    }

    // Loose stone beside the tiled paths. Keep the front edges inside
    // the existing garden walls and drives.
    for (const id of ['w172667579', 'w172667536', 'w173450850', 'w173450846']) {
      const [{ frame, door, wide, side }] = homePlans.get(id)!
      const near = door + (side > 0 ? -0.62 : 0.62)
      const far = side > 0 ? 0.12 : wide - 0.12
      const end = id === 'w172667579' ? -4.32 : -5.41
      const at = (x: number, z: number) => toWorld(frame, [x, z])
      const tint = id === 'w172667579' ? '#625e5d' : '#c8ad82'
      pave(k, [at(near, 0), at(far, 0), at(far, end), at(near, end)], -0.007, 'aggregate:' + tint, gravelUV)
      yield
    }
    // Pale stone lintels bridge both sashes of each projecting brick bay.
    for (const id of ['w172667467', 'w173450846']) {
      const [home] = homePlans.get(id)!
      const { frame, datum, bay } = home
      if (!bay) continue
      const { lower, upper } = bayHeads(home, bay)
      rigid(k, datum, () =>
        k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
          for (const y of [lower, upper]) {
            const stone = id === 'w172667467' ? '#d7c49e' : '#ebe0c9'
            k.box(bay.centre, y + 0.11, bay.out + 0.01, bay.wide - 0.13, 0.227, 0.131, stone)
            k.box(bay.centre, y - 0.047, bay.out + 0.02, 0.234, 0.135, 0.146, stone)
          }
        })
      )
      yield
    }

    // No. 286 Cherry Hinton Road. A tall shrub grows against the bay,
    // tapering to a lower clipped hedge alongside the path.
    const [{ frame }] = homePlans.get('w171778352')!
    for (const [i, [u, v, width, height]] of [
      [4.287, -2.73, 1.371, 4.483],
      [4.29, -3.745, 1.743, 3.263],
      [4.321, -4.985, 1.215, 2.038],
      [2.994, -3.423, 1.307, 1.136],
      [0.281, -3.216, 1.372, 1.055],
      [7.767, -1.298, 1.053, 2.326],
      [8.126, -2.687, 0.982, 1.541],
    ].entries()) {
      const [x, z] = toWorld(frame, [u, v])
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.072, z], width, height, foliage(i % 2 ? '#4d672c' : '#617038'), {
          seed: 286 + i,
          cards: 76,
          size: 0.337,
        })
      )
      yield
    }

    // Ferns and clipped shrubs either side of the short tiled paths.
    for (const [i, [x, z, w, h]] of [
      [2220.13, 1965.07, 1.15, 0.65],
      [2220.5, 1967.51, 1.41, 2.65],
      [2214.34, 1977.4, 1.04, 1.13],
      [2213.21, 1977.33, 0.94, 0.96],
      [2209.25, 1998.02, 0.92, 0.89],
      [2220.63, 1968.06, 0.96, 2.41],
    ].entries()) {
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.04, z], w, h, foliage(i % 2 ? '#3f6134' : '#697744'), {
          seed: 18 + i,
          cards: 68,
          size: 0.32,
        })
      )
      yield
    }
  },
} satisfies Place
