import { terrain } from '../../kit'
import { yawOf } from '../../roadPlan'
import type { Place } from '../placePainters'
import { gardenWall, lampColumn, pave, shrub } from '../placeParts'
import { doubleYellows } from '../residentialLines'
import plan, { bend, lamp, posts, west } from './plans/rathmoreBend'

// Paired yellows on both kerbs in the October 2024 view cited in the
// plan. Estimate their ends beyond the service lane w213140727 and
// before the turning head. Use the same mitres as the raised walks.
export default {
  *paint(k) {
    doubleYellows(k, 'w4196838', [1, 4.59], [3, 9.16])
    // Only the southern corner of the path to w172152136 reaches the
    // pavement. Turn the last flags across the 0.57 m gap at its centre
    // and tuck them just beneath the two existing finishes.
    pave(
      k,
      [west(5.024, 5.65), west(5.516, 4.37), west(4.03, 4.37), west(4.966, 5.628)],
      -0.041,
      'flags:#cfc8ba'
    )
    yield
    for (const [, line, depth, height] of plan.walls) {
      gardenWall(k, line, height - 0.06, 'brick:#ae7657', 'stone:#c5ae95', depth - 0.06)
      yield
    }
    lampColumn(k, ...lamp, yawOf(bend(0, 0), bend(1, 0)), 5.6, 'metal:#949da1')
    const iron = 'enamel:#212729'
    terrain(k, () => {
      for (const [x, z] of posts) {
        k.cyl(x, 0.35, z, 0.059, 0.072, 0.86, iron, 8)
        k.cyl(x, 0.063, z, 0.081, 0.087, 0.17, iron, 8)
        k.cyl(x, 0.734, z, 0.074, 0.074, 0.037, iron, 8)
        k.cyl(x, 0.808, z, 0.026, 0.075, 0.064, iron, 8)
      }
    })
    yield
    // The planting thins at the projecting corners and at the steps.
    for (const [point, height] of [
      [west(0.78, 5.94), 0.83],
      [west(1.73, 6.06), 0.93],
      [west(2.49, 5.83), 0.64],
      [bend(-0.94, 5.89), 0.78],
      [bend(-0.12, 5.78), 0.69],
      [bend(2.16, 5.81), 0.68],
      [bend(4.42, 5.95), 0.84],
      [bend(5.23, 5.79), 0.65],
      [bend(8.15, 5.82), 0.73],
    ] as const) {
      shrub(k, ...point, height, height > 0.72 ? '#526f39' : '#7b894c')
      yield
    }
  },
} satisfies Place
