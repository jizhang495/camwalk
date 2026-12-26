import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { tiled } from '../hillsRoadStreet'
import { strip } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { alongParts, cycleStand, gardenWall, hedge, pave, shrub } from '../placeParts'
import { black, spears } from '../portugalDoors'
import { hytheGarden } from '../portugalPlan'
import { garden, hytheHedge, hytheWalls, lamps, stands } from './plans/portugalPlace'

// Portugal Place under foot: riven York flags from wall to wall with a stone
// channel down the middle, the garden behind bow-topped railings, the brick
// walls of Hythe House, and the ground round the Maypole.
// https://www.geograph.org.uk/photo/4448741 (26 April 2015), flags and channel
// https://www.geograph.org.uk/photo/7373042 (28 December 2022), north arm and garden
// https://www.geograph.org.uk/photo/6082347 (8 March 2019), Park Street
// The kinds and places of the shrubs, and the paving of the yard of No. 16, are estimates.
const flags = 'flags:#b3a99a',
  flat = -0.003,
  under = -0.03,
  brick = 'brick:#a5644a',
  slab = 'stone:#a8a69f'
/** Middle of the lane between its fronts, then of the north arm. */
const channel: Vec2[] = [
  [64.6, -590.7],
  [66.7, -594.5],
  [80.4, -618],
  [88.9, -633.4],
  [90.8, -635.6],
  [94, -636.6],
  [103, -636],
  [116, -636.8],
  [130.6, -636.2],
]

const lane: Vec2[] = [
  [64.6, -586.7],
  [68.4, -593.5],
  [82.2, -616.8],
  [83.5, -618.9],
  [92.2, -634],
  [87.95, -635.75],
  [80.5, -622.45],
  [80.2, -622],
  [67.3, -599.6],
  [62.9, -591.5],
]
const arm: Vec2[] = [
  [92.2, -634],
  [97, -633.5],
  [101.9, -631.6],
  [105.3, -631.5],
  [108.8, -631.3],
  [109.6, -633.4],
  [128.6, -634.5],
  [130.5, -634.6],
  [130.5, -638.6],
  [129.6, -640],
  [115.9, -638.9],
  [98.9, -639.8],
  [93, -640.6],
  [87.3, -640.4],
  [86.1, -638.7],
  [87.95, -635.75],
]

function lampPost(k: Kit) {
  k.cyl(0, 0.3, 0, 0.085, 0.12, 0.9, black, 10)
  k.cyl(0, 0.78, 0, 0.1, 0.1, 0.06, black, 10)
  k.cyl(0, 1.75, 0, 0.045, 0.065, 2.1, black, 10)
  k.box(0, 2.62, 0, 0.62, 0.03, 0.03, black)
  k.cyl(0, 2.83, 0, 0.12, 0.05, 0.1, black, 8)
  // Four glazed sides that widen upwards under a hood.
  k.cyl(0, 3.1, 0, 0.21, 0.13, 0.46, 'light:#f3e7c4', 4, 0, Math.PI / 4)
  for (let i = 0; i < 4; i++) {
    const [c, s] = [Math.cos((i * Math.PI) / 2 + Math.PI / 4), Math.sin((i * Math.PI) / 2 + Math.PI / 4)]
    k.rod(c * 0.13, 2.87, s * 0.13, c * 0.22, 3.34, s * 0.22, 0.013, black, 4)
  }
  k.cyl(0, 3.42, 0, 0.07, 0.27, 0.17, black, 4, 0, Math.PI / 4)
  k.cyl(0, 3.56, 0, 0.02, 0.05, 0.14, black, 6)
}

function* paint(k: Kit) {
  tiled(k, lane, flat, flags, [0.4887, -0.8724])
  yield
  tiled(k, arm, flat, flags, [1, 0])
  yield
  terrain(k, () => {
    strip(k, channel, -0.17, 0.17, -0.001, -0.001, 'flags:#a29c92')
    strip(k, channel, -0.045, 0.045, 0.001, 0.001, 'flags:#6d6961')
  })
  yield
  // Yard of 15 and 16, the terrace of the public house and the ground beside its bar.
  pave(
    k,
    [
      [82.2, -616.8],
      [88.7, -612.9],
      [98.4, -606.4],
      [99.8, -608.5],
      [90.5, -613.7],
      [90.9, -614.4],
      [83.5, -618.9],
    ],
    under,
    'flags:#b7ad9f'
  )
  pave(
    k,
    [
      [110, -621.2],
      [112.1, -625.8],
      [131, -627.3],
      [138.4, -624.6],
      [138, -621.2],
      [131, -620.6],
      [124.6, -622.4],
      [113, -618.5],
    ],
    under,
    'flags:#c0b8ab'
  )
  yield
  pave(
    k,
    [
      [131, -627.3],
      [138.4, -624.6],
      [138.9, -632],
      [138.4, -635],
      [137.2, -637.2],
      [132, -637.1],
      [130.5, -638.6],
      [130.5, -634.6],
    ],
    under,
    'asphalt:#8f8a86'
  )
  yield

  // Garden on the north arm.
  yield* alongParts(k, garden, 2.6, (size) => {
    k.box(0, 0.02, 0, size + 0.01, 0.16, 0.2, slab)
    spears(k, -size / 2, size / 2, 0, 0.08, 1.05, true)
  })
  pave(k, garden.slice(0, -1), under, 'soil:#6b5a48')
  for (const [x, z, size, tint] of [
    [100.4, -640.7, 1.2, '#6f8f3f'],
    [102.3, -640.8, 1.35, '#a9b84a'],
    [104.1, -640.6, 1.2, '#9cb046'],
    [106, -640.7, 1.3, '#557a3c'],
    [108, -640.4, 1.15, '#6b8c62'],
    [109.6, -640.2, 1, '#4c6f38'],
    [113.4, -639.7, 0.8, '#56783c'],
    [101.8, -643, 1.7, '#4b6b35'],
    [104.4, -643.4, 1.9, '#5a7d3e'],
    [107.1, -642.6, 1.6, '#486633'],
    [103.7, -645.4, 1.6, '#4f7038'],
  ] as [number, number, number, string][])
    shrub(k, x, z, size, tint)
  yield

  // Hythe House: low walls, piers at the gates, hedge and paths to the doors.
  for (const line of hytheWalls) gardenWall(k, line, 0.5, brick, 'brick:#b9785c', 0.22)
  for (const line of hytheHedge) hedge(k, line, 1.25, 0.5, '#5c8040')
  if (hytheGarden) {
    const { at, d, gates } = hytheGarden
    const [a, b] = [at(0), at(d)],
      yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
    for (const s of [0.1, ...gates.flat(), d]) {
      const [x, z] = at(s)
      terrain(k, () =>
        k.at(x, 0, z, yaw, () => {
          k.box(0, 0.38, 0, 0.36, 0.98, 0.36, brick)
          k.box(0, 0.91, 0, 0.44, 0.08, 0.44, 'stone:#b5ad9d')
          k.box(0, 0.98, 0, 0.3, 0.07, 0.3, 'stone:#b5ad9d')
        })
      )
    }
  }
  yield

  for (const [x, z] of lamps) terrain(k, () => k.at(x, 0, z, 0, () => lampPost(k)))
  for (const [x, z] of stands) cycleStand(k, x, z)
}

export default { paint } satisfies Place
