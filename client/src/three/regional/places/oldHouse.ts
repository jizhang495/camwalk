import { absolute, rigid, type Kit } from '../../kit'
import { serviceWire, timberPole } from '../kerbPosts'
import type { Place } from '../placePainters'
import { along, gardenWall, hedge, pave } from '../placeParts'
import { column, noWaiting } from '../yardParts'
import { oldHouse } from '../oldHouse'
import { lane, row } from './plans/churchLanePairs'
import { old, gate, house, wall, ivy, lamp, pole } from './plans/oldHouse'

// The warning sign is on the east lamp, facing traffic from High Street.
function pedestrians(k: Kit) {
  const dark = '#272726'
  k.tri([-0.362, 0, 0], [0.362, 0, 0], [0, 0.633, 0], '#ae2c28')
  k.tri([0.362, 0, -0.012], [-0.362, 0, -0.012], [0, 0.633, -0.012], 'metal:#90928e')
  k.tri([-0.275, 0.052, 0.006], [0.275, 0.052, 0.006], [0, 0.529, 0.006], '#eeebe1')
  for (const [x, height] of [
    [-0.072, 0.172],
    [0.049, 0.346],
  ]) {
    const y = 0.081
    const bar = (x1: number, y1: number, x2: number, y2: number, r: number) =>
      k.rod(
        x + x1 * height,
        y + y1 * height,
        0.017,
        x + x2 * height,
        y + y2 * height,
        0.017,
        r * height,
        dark,
        5
      )
    k.cyl(x, y + height * 0.945, 0.018, 0.067 * height, 0.067 * height, 0.009, dark, 8, Math.PI / 2)
    bar(0, 0.834, 0, 0.416, 0.086)
    for (const s of [-1, 1]) {
      bar(0, 0.44, s * 0.069, 0, 0.035)
      bar(0, 0.786, s * 0.16, 0.473, 0.034)
    }
  }
}

export default {
  homes: {
    w150907272(k) {
      k.at(old.origin[0], 0, old.origin[1], old.yaw, () => oldHouse(k))
    },
  },
  *paint(k) {
    const p = old.at
    const [x, z] = lamp
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, old.yaw + Math.PI, () => {
        column(k, 6.53, 'metal:#aab0ae')
        k.at(-0.084, 2.812, 0, -Math.PI / 2, () => pedestrians(k))
      })
    )
    rigid(k, k.ground(...pole.at), () =>
      k.at(pole.at[0], 0, pole.at[1], old.yaw, () => timberPole(k, 1, pole.height))
    )
    // The attachments on the two gable ends are estimated from the
    // overhead wires in the Church Lane views.
    absolute(k, () => {
      const gable = p(house[1], 2.586)
      const terrace = lane.at(row[0], row[2] + 0.731)
      serviceWire(k, pole, gable, k.ground(...gable) + 5.678)
      serviceWire(k, pole, terrace, k.ground(...terrace) + 5.412)
    })
    // Two faded yellow lines on each side up to the change of alignment.
    for (const s of [-1, 1])
      noWaiting(
        k,
        [
          [-501.7, 3339.4],
          [-493.2, 3334.7],
          [-474.1, 3315.6],
          [-431.4, 3263.2],
        ],
        [5.7, 45.3],
        s * 2.95
      )
    // The pavement widens on the northern bend. Carry the tar up
    // to the private walls without hiding the raised public walk.
    pave(
      k,
      [
        p(-0.377, 0.847),
        p(27.59, 0.316),
        p(37.261, -0.85),
        wall[2],
        wall[1],
        gate[1],
        gate[0],
        p(-0.377, 1.212),
      ],
      0.024,
      'asphalt:#898380'
    )
    yield
    const brick = 'stock:#e0c697:#a7967e:0.79'
    gardenWall(k, wall, 2.03, brick, 'stock:#c1a481', 0.327)
    hedge(k, ivy, 2.272, 0.832, '#345430')
    along(k, gate, 3, (w) => {
      k.box(0, 0.846, 0, w, 2.045, 0.114, '#221f1b')
      for (let j = 0; j < 30; j++)
        k.box(
          ((j + 0.5) / 30 - 0.5) * w,
          0.988,
          -0.062,
          w / 30 - 0.011,
          1.846,
          0.026,
          j % 3 ? '#332c27' : '#372e28'
        )
      k.box(0, 1.915, 0, w, 0.064, 0.144, '#28231e')
    })
    for (const [x, z] of gate) rigid(k, k.ground(x, z), () => k.box(x, 0.949, z, 0.15, 2.168, 0.15, '#231f19'))
  },
} satisfies Place
