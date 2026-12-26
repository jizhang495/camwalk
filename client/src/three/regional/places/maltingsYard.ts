import { bikes as drawBikes, parked, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { yardBin } from '../richmondLay'
import { alley, bikes, bins, cars, front, gate, post, service, shipLane, yard } from './plans/maltingsYard'

// The photographs stand in plans/maltingsYard.ts.
const blocks = 'pavers:#b9a596',
  grey = 'pavers:#c3c2b6',
  black = 'enamel:#1d2022'

export default {
  *paint(k) {
    pave(k, yard, -0.012, blocks)
    pave(k, shipLane, -0.013, blocks)
    pave(k, front, 0.004, grey)
    yield
    pave(k, service, -0.02, 'asphalt:#a5a29b')
    pave(k, alley, -0.025, 'flags:#e3dacc')
    yield
    parked(k, cars)
    drawBikes(k, bikes)
    yield
    for (const { at, yaw } of bins) yardBin(k, at, yaw, 'enamel:#2a6fb0')
    stand(k, gate.at, gate.yaw, () => {
      k.box(0, 0.52, 0, 0.26, 1.08, 0.26, '#e6e5df')
      k.box(0, 1.09, 0, 0.3, 0.06, 0.3, '#c9c8c1')
      for (let i = 0; i < 8; i++)
        k.box(-0.02, 1.15 + i * 0.4, 0.17, 0.1, 0.4, 0.05, i % 2 ? 'enamel:#c0312f' : '#eceae4')
    })
    // Squat iron post with a wide foot.
    stand(k, post, 0, () => {
      k.cyl(0, 0.09, 0, 0.13, 0.15, 0.2, black, 14)
      k.cyl(0, 0.4, 0, 0.055, 0.12, 0.44, black, 14)
      k.cyl(0, 0.74, 0, 0.035, 0.05, 0.28, black, 12)
      k.ball(0, 0.9, 0, 0.05, 0.045, 0.05, 'metal:#a98b4d')
    })
  },
} satisfies Place
