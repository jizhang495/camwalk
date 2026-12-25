import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { collegeLamp } from '../jesusGarden'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { lightBicycle } from '../stEdmundsCycles'
import { offset } from '../yardPlan'
import { at, board, bollards, cars, clipped, cycles, lamps, loose } from './plans/jesusDrive'

// Drive, hedges, bicycles and cars between the gate on Jesus Lane and East
// House. Sources and estimates stand with the plan.
const tarmac = 'asphalt:#c6c1b7',
  dark = 'aggregate:#8f887b',
  gravel = 'aggregate:#a89a80',
  setts = 'setts:#aaa59c',
  timber = 'wood:#6b5a48',
  iron = 'enamel:#1f2324'

function ground(k: Kit) {
  const [middle, end] = [8.95, 17.1]
  // The drive is wider than the mapped way and runs into the yard of the garages.
  pave(
    k,
    [
      offset(clipped, -1.2, 2.4),
      offset(clipped, middle, 2.4),
      offset(clipped, end, 2.4),
      [546.6, -465.4],
      [546.7, -472.2],
      [547.75, -483.5],
      at(40, -1.7),
      at(8.4, -1.7),
      // A bed with one tree lies beside the garages.
      [543.8, -455.4],
      [543.6, -460.2],
      [540.6, -460.2],
      [540.4, -459.6],
      [529.1, -462.1],
      [527.5, -462.5],
    ],
    -0.034,
    tarmac
  )
  pave(k, [at(8.4, 1.7), [548.8, -455.2], [550.2, -460.6], at(15.3, 1.7)], -0.034, tarmac)
  pave(
    k,
    [
      offset(clipped, -1.2, 0),
      offset(clipped, middle, 0),
      offset(clipped, end, 0),
      offset(clipped, end, 2.4),
      offset(clipped, middle, 2.4),
      offset(clipped, -1.2, 2.4),
    ],
    -0.034,
    dark
  )
  pave(
    k,
    [
      [527.4, -484],
      [546.7, -484],
      [545.9, -472.2],
      [545.9, -465.5],
      [537.4, -467.1],
      [527.4, -469.1],
    ],
    -0.036,
    gravel
  )
  // Flags of the path from the library. It runs out on the tarmac.
  pave(
    k,
    [
      [526.18, -485.1],
      [527.82, -485.1],
      [527.4, -466.2],
      [525.7, -466.2],
    ],
    -0.004,
    'pavement:#dbd6cb'
  )
  const [near, far]: Vec2[] = [
    [561.7, -458.4],
    [561, -475.3],
  ]
  pave(k, [at(15.3, 1.7), at(30.2, 1.7), far, near, [550.4, -460.9]], -0.034, setts)
  pave(k, [near, far, [561, -480.7], [581, -479.6], [589, -473], [589, -459.5], [579, -459]], -0.036, gravel)
}

/** Black board on two posts with yellow bands, as in both views of 2017. */
function notice(k: Kit) {
  const [x, z] = board.at
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.1, () => {
      for (const s of [-1, 1]) {
        k.box((s * board.w) / 2, 0.42, 0, 0.05, 0.94, 0.05, '#1c1d1e')
        for (const y of [0.3, 0.56, 0.82]) k.box((s * board.w) / 2, y, 0, 0.056, 0.1, 0.056, '#e0b62c')
      }
      k.box(0, 0.52, 0.02, board.w - 0.05, 0.5, 0.02, '#17181a')
      for (const [i, text] of ['NO', 'VEHICLES', 'BEYOND', 'THIS POINT'].entries())
        k.sign(0, 0.7 - 0.12 * i, 0.034, i ? 0.5 : 0.16, 0.1, text, '#17181a', '#e9e6dc')
    })
  )
}

export default {
  *paint(k) {
    ground(k)
    yield
    hedge(k, clipped, 1.3, 0.8, '#4c6a38')
    yield
    thicket(k, loose, 0.95, 1.15, {
      sprays: 10,
      size: 0.42,
      core: ['#54763a', '#5f8243', '#4a6a34'],
      tints: ['#6d9147', '#7ba054', '#5f8140'],
    })
    yield
    // A low rail in the gravel holds the front wheels.
    const turn = yawOf(clipped[0], clipped[1]) + Math.PI / 2,
      rail = [cycles.from, 8.95, cycles.to].map((s) => offset(clipped, s, 0.72))
    for (const [i, b] of rail.slice(1).entries())
      terrain(k, () => k.rod(rail[i][0], 0.72, rail[i][1], b[0], 0.72, b[1], 0.02, iron, 5))
    for (let i = 0; i < cycles.n; i++) {
      const s = cycles.from + ((cycles.to - cycles.from) * i) / (cycles.n - 1),
        [x, z] = offset(clipped, s, cycles.out)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, turn + 0.09 * Math.sin(i * 2.4), () => lightBicycle(k, (i * 5 + (i >> 2)) % 63))
      )
      if (i % 5 === 4) yield
    }
    notice(k)
    for (const [x, z, h] of lamps) collegeLamp(k, x, z, h)
    for (const [x, z] of bollards)
      rigid(k, k.ground(x, z), () => {
        k.box(x, 0.45, z, 0.2, 1.1, 0.2, timber)
        k.box(x, 0.8, z, 0.208, 0.07, 0.208, '#dedbd0')
      })
    yield
    for (const { at: centre, yaw, paint, scale } of cars ?? []) {
      parkedCar(k, { centre, yaw, paint, scale, height: paint % 2 ? 1.05 : 0.982 })
      yield
    }
  },
} satisfies Place
