import { fieldGate, stockFence } from '../grantchesterGates'
import type { Place } from '../placePainters'
import { thicket, tuft } from '../ruralParts'
import { east, rail, turn, west, wire } from './plans/grantchesterCrossing'

// John Sutton, https://www.geograph.org.uk/photo/7639885, 30 October
// 2023. A higher, fuller hedge east of the gap, visible from the grid
// to the south. The silver gate posts are clear, the rail count estimated.
export default {
  *paint(k) {
    fieldGate(k, rail)
    yield* stockFence(k, wire)
    thicket(k, west, 3.2, 3.4, { sprays: 1.6, rough: 0.23 })
    yield
    thicket(k, east, 3.45, 4.1, { sprays: 1.45, core: ['#556c3a', '#618046', '#5b7132'] })
    yield
    thicket(k, turn, 2.6, 3.2, { sprays: 1.7 })
    yield
    // Small clumps break up the skyline of the longer runs.
    for (const [x, z, size] of [
      [-1393, 2352.1, 4.1],
      [-1362, 2356.7, 5.8],
      [-1322, 2356.3, 5.6],
      [-1297, 2354.4, 5.3],
    ]) {
      thicket(
        k,
        [
          [x - 2.5, z],
          [x, z - 0.6],
          [x + 2.5, z],
        ],
        3.38,
        size,
        { sprays: 1.6 }
      )
      yield
    }
    for (let i = 0; i < 35; i++)
      tuft(k, -1340 + i * 0.32, 2359 + 0.28 * Math.sin(i * 4.1), 0.29 + 0.09 * (i % 4), '#899346')
  },
} satisfies Place
