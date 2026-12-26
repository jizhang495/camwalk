import type { Place } from '../placePainters'
import { boardFence, pave } from '../placeParts'
import { rigid } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { wheeledBin } from '../yardParts'
import { bins, fence, yard } from './plans/parkersYard'

// Old concrete slabs in front of Parker's Terrace, tarmac beyond them, wheeled bins along
// the wall of the works and a black boarded fence at the end. All of it is on
// https://www.geograph.org.uk/photo/4583241 (22 July 2015). Sizes are estimates.
const slabs = ['#9a978f', '#918e87', '#a09d95', '#8b8982', '#96938b']

export default {
  *paint(k) {
    // Dark joints show between the slabs.
    pave(k, [yard(0.2, 0.42), yard(24.2, 0.42), yard(24.2, 3.95), yard(0.2, 3.95)], 0.007, 'aggregate:#6b6558')
    // Tarmac from the end of the mapped way to the fence.
    pave(k, [yard(15.9, 3.95), yard(24.2, 3.95), yard(24.1, 7.2), yard(15.9, 6.95)], 0.007, 'asphalt:#9d968f')
    for (const [i, tint] of slabs.entries()) {
      const u = i * 4.75 + 0.3
      pave(k, [yard(u, 0.42), yard(u + 4.71, 0.42), yard(u + 4.71, 3.9), yard(u, 3.9)], 0.016, 'stone:' + tint)
    }
    yield
    boardFence(k, fence, 1.95, '#26282a')
    yield
    for (const [[x, z], tint] of bins) wheeledBin(k, x, z, Math.atan2(0.83, -0.5577), tint)
    yield
    // Weeds and small shrubs at the foot of the wall, between the doors.
    for (const [u, high, tint] of [
      [8.05, 0.55, '#6f8f45'],
      [13.55, 0.6, '#8d9a3c'],
      [16.9, 0.5, '#a3a53f'],
      [17.6, 0.45, '#7d9040'],
    ] as const) {
      const [x, z] = yard(u, 0.68)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.03, z], high, high, foliage(tint), { seed: u, size: 0.2, cards: 34 })
      )
      yield
    }
  },
} satisfies Place
