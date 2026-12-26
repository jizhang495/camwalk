import { terrain } from '../../kit'
import { bend, part, stationsOf, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { hedge, lampColumn, shrub } from '../placeParts'
import plan, { lamp } from './plans/goughFork'

// Follow the west kerb of w433457215 around the mouth of w3997814.
// Round the meeting of the two asphalt edges. Ends estimated from the
// April 2026 view in the plan.
const edge = bend([
  -1581.13, 429.6, 0, -1579, 436.26, 0.95, -1582.68, 439.48, 1.9, -1585.69, 443.51, 2.2, -1586.57, 448.8, 0,
])
const yellow = 'marking:#d1b259'

export default {
  *paint(k) {
    terrain(k, () => {
      const end = stationsOf(edge).at(-1)!
      const line = part(edge, 0.065, end - 0.065)
      for (const offset of [-0.31, -0.445]) stripe(k, line, offset, 0.065, yellow)
      stripe(k, part(edge, 0, 0.065), -0.3775, 0.27, yellow)
      stripe(k, part(edge, end - 0.065), -0.3775, 0.27, yellow)
    })
    lampColumn(k, ...lamp, -2.21)
    yield

    for (const [, line, depth, high] of plan.walls) hedge(k, line, high, depth, '#456733')
    yield
    // Taller growth in the 2019 survey just inside the clipped return.
    shrub(k, -1565.05, 436.87, 2.18, '#607b3d')
    shrub(k, -1563.8, 438.18, 2.71, '#426034')
    shrub(k, -1562.34, 438.68, 1.65, '#789044')
    yield
    shrub(k, -1561.64, 435.53, 2.82, '#5a7436')
    shrub(k, -1560.2, 434.01, 1.88, '#385b34')
  },
} satisfies Place
