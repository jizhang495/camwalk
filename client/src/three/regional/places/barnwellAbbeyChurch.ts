import type { Vec2 } from '../../../geo'
import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import plan, { boundary, gate, point, yaw } from './plans/barnwellAbbeyChurch'

// The main threshold is on the west side of the north vestry. Leave
// a clear opening between the two moulded piers and a branch to the
// south porch. Width, turns and worn flag finish are estimates.
export default {
  *paint(k) {
    for (const [, line, depth, height] of plan.walls) {
      gardenWall(k, line, height - 0.06, 'flint:#b3aca0', 'stone:#b9ae98', depth - 0.06)
      yield
    }
    for (const u of gate) {
      const [x, z] = point(u, boundary(u))
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, yaw, () => {
          const stone = 'stone:#c9bea7'
          k.box(0, 0.32, 0, 0.55, 0.88, 0.55, stone)
          k.box(0, 1.19, 0, 0.48, 0.89, 0.48, 'portland:#d7cdb7')
          for (const h of [0.77, 1.59, 1.73]) k.box(0, h, 0, 0.57, 0.08, 0.57, stone)
          k.box(0, 1.66, 0, 0.51, 0.08, 0.51, stone)
          k.cyl(0, 1.84, 0, 0.17, 0.42, 0.17, stone, 4, 0, Math.PI / 4)
        })
      )
    }
    yield
    const walk: Vec2[] = [
      [0.39, 10.25],
      [2.07, 10.25],
      [2.07, 4.36],
      [6.26, 4.36],
      [6.26, 2.31],
      [4.94, 2.31],
      [4.94, 2.9],
      [-1.42, 2.9],
      [-1.42, -8.9],
      [3.4, -8.9],
      [3.4, -10.48],
      [-2.9, -10.48],
      [-2.9, 4.36],
      [0.39, 4.36],
    ]
    pave(
      k,
      walk.map(([u, v]) => point(u, v)),
      -0.019,
      'flags:#bfb9aa'
    )
  },
} satisfies Place
