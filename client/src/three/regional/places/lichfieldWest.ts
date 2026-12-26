import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { coat } from '../homeFinish'
import { stakes } from '../libraryParts'
import { atHome, hungGable } from '../lichfieldFronts'
import { garageDoor, hedge, pave, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { climber } from '../wychfieldParts'
import { noWaiting, paintYard } from '../yardParts'
import { drive, garage, yard } from './plans/lichfieldWest'

// What stands in front of the homes of Lichfield Road west of 37. The sources are in the plan.
//
// - The brown tiles over the west gable of 7 (photographs 7767425 and 7651506)
// - The wisteria of 31 over its door and side gate (6911155, July 2021)
// - The garage beside 4a: an ivy hedge as high as the survey of 2019 over red brick, with a
//   pale door toward the road (7651506, October 2023)
// - The stakes of the young cherry before 7 and 9 (8287163, April 2026)
// - Double yellow lines on the north side before 1 to 3 (7767425 and 7651506)
const road: Vec2[] = [
  [1957.6, 1633.8],
  [1964.7, 1634.7],
  [1972.4, 1634.7],
  [1982.8, 1633],
  [1998.9, 1629.2],
]
/** Its trunk stands in plans/lichfieldRoadTrees.ts. */
const cherry: Vec2 = [2005.2, 1622.9]
const spring = ['#8fae4c', '#a3bd5a', '#7f9f45', '#94ad52']

function wisteria(k: Kit) {
  atHome(k, 'w173043304', ({ wide }) => {
    climber(k, [3.1, wide], [2.45, 3.35], { seed: 31, leaves: 13, tints: spring, size: 0.55 })
    climber(k, [wide, wide + 2.1], [2.05, 3.1], { seed: 32, leaves: 15, tints: spring, size: 0.6, thick: 0.2 })
    // Leaves hang round the trunk below the door head.
    climber(k, [wide - 0.42, wide + 0.05], [1.75, 2.7], {
      seed: 34,
      leaves: 12,
      tints: spring,
      size: 0.45,
      thick: 0.22,
    })
    // It crosses the side gate on a wire, so close its back as well.
    k.at(wide + 1.05, 0, 0.14, Math.PI, () =>
      climber(k, [-1.05, 1.05], [2.1, 3], { seed: 33, leaves: 6, tints: spring, size: 0.5, thick: 0.02 })
    )
    const bark = 'matte:#8d8270'
    let from: P3 = [wide - 0.12, -0.05, 0.24]
    const bends: P3[] = [
      [wide - 0.32, 0.5, 0.2],
      [wide - 0.14, 1.05, 0.22],
      [wide - 0.38, 1.6, 0.18],
      [wide - 0.2, 2.1, 0.16],
      [wide - 0.55, 2.7, 0.12],
    ]
    for (const to of bends) {
      k.rod(...from, ...to, 0.055, bark, 6)
      from = to
    }
    k.rod(wide - 0.2, 2.1, 0.16, wide + 1.6, 2.5, 0.16, 0.03, bark, 6)
  })
}

function ivyGarage(k: Kit) {
  const { at, yaw, wide, deep, eaves, ivy } = garage,
    [x, z] = at
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, eaves / 2 - 0.1, 0, wide, eaves + 0.2, deep, coat('brick:#8d5f4b').tint)
      k.box(0, eaves + 0.04, 0, wide + 0.12, 0.1, deep + 0.12, '#4a4743')
      k.at(-0.55, 0, deep / 2, 0, () => garageDoor(k, 0, 0, 2.5, '#aeb9a8', '#d8d8ce'))
      k.box(0, 2.42, deep / 2 + 0.012, wide - 0.1, 0.2, 0.03, 'stone:#c9c0b0')
    })
  )
  // The ivy stands on the roof along its front and hangs over both sides.
  const back = z + deep / 2,
    front = z - deep / 2
  terrain(k, () =>
    k.at(0, eaves - 0.12, 0, 0, () =>
      hedge(
        k,
        [
          [x - wide / 2, front + 0.34],
          [x + wide / 2, front + 0.34],
        ],
        ivy - eaves + 0.12,
        0.95,
        '#7a7a3c'
      )
    )
  )
  hedge(
    k,
    [
      [x - wide / 2 - 0.05, front + 0.5],
      [x - wide / 2 - 0.05, back],
    ],
    ivy - 0.15,
    0.6,
    '#667a38'
  )
  hedge(
    k,
    [
      [x + wide / 2 + 0.05, front + 0.9],
      [x + wide / 2 + 0.05, back],
    ],
    ivy - 0.6,
    0.6,
    '#5f7d3a'
  )
}

export default {
  *paint(k) {
    pave(k, drive, 0.004, 'aggregate:#b9ab92')
    noWaiting(k, road, [8, 27], -3.2)
    stakes(k, ...cherry, 0.35)
    yield
    hungGable(k, 'w172660674', 'tile:#5c443a')
    yield
    wisteria(k)
    yield
    ivyGarage(k)
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
