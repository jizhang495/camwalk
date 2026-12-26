import type { Vec2 } from '../../../geo'
import { terrain } from '../../kit'
import { yawOf } from '../../streetPlan'
import {
  charger,
  columns,
  forecourts,
  levelStreet,
  meters,
  mullion,
  pavement,
  planting,
  sheds,
  blocks,
  tar,
} from '../claraFronts'
import { before } from '../claraFrontsPlan'
import type { Place } from '../placePainters'
import { coat } from '../homeFinish'
import { boardFence, gardenWall, pave } from '../placeParts'
import { boards, bricks, chargers, fronts, gardens, lamps, verges } from './plans/claraRackhamEast'

// Pavement and fronts of 1 to 53 Clara Rackham Street. Tarmac behind a pale kerb level
// with the road, block paving and beds up to the houses: Geograph 7281682 and 7281694, 13
// September 2022, and photographs with an offer of number 51, May 2025. The lamps stand in
// such pictures as well, but their places here are estimates.
const street: Vec2[] = [
  [1914.5, 227],
  [1920, 197.3],
  [1925.3, 122.6],
  [1929.6, 106.6],
  [1953.7, 51.8],
  [1959.8, 45.8],
  [1968.5, 46.7],
  [2015.5, 68.2],
]

export default {
  ribbon: levelStreet,
  *paint(k) {
    yield* pavement(k, street, 1, (i) => (i < 4 ? 4.9 : i === 4 ? 4.4 : 4.15))
    for (const [finish, outline] of verges) pave(k, outline, -0.013, finish === 'tarmac' ? tar : blocks)
    yield* forecourts(k, fronts.slice(1), street, {
      19: [0.7, 2.3, 5.8],
      21: [2.4, 0, 8.3],
      53: [1.2, 1.3, 0.86],
    })
    for (const front of fronts) {
      planting(k, front)
      yield
    }
    for (const front of fronts) if (!/^(1|19|21|23|53)$/.test(front[0])) meters(k, front)
    yield
    for (const front of chargers) charger(k, front)
    for (const front of fronts) if (/^(1|19|21|53)$/.test(front[0])) mullion(k, front)
    yield
    columns(k, lamps, street)
    sheds(k, gardens)
    yield
    for (const line of bricks) gardenWall(k, line, 1.85, coat('brick:#8f6e61').tint, 'brick:#7d5143', 0.24)
    for (const line of boards) boardFence(k, line, 1.8, '#a08b6c')
    yield
    // Canopy over the side door of 21, in the lane.
    const front = fronts.find(([name]) => name === '21')!
    const [a, b] = [before(front, 0, -8.3), before(front, 0, 0)]
    const [x, z] = before(front, 0, -2)
    terrain(k, () => k.at(x, 2.47, z, yawOf(a, b), () => k.box(0, 0, 0.34, 3.8, 0.12, 0.7, '#343e47')))
  },
} satisfies Place
