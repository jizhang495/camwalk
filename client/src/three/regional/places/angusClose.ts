import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../roadPlan'
import { homePlans, longest, toWorld } from '../homePlan'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { roadSection } from '../roadSection'
import { strip, thicket } from '../ruralParts'
import plan, { apron, cars } from './plans/angusClose'

// Above the name board in N Chadwick's 1 December 2019 view (Geograph
// 6774855). Estimate its height and size from the brick courses.
function vent(k: Kit) {
  const [house] = homePlans.get('w134667519')!
  const { p, q } = longest(house.main, 'right')!
  const a = toWorld(house.frame, p)
  const b = toWorld(house.frame, q)
  rigid(k, house.datum, () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.box(1.04, 2.56, 0.013, 0.23, 0.3, 0.024, '#d8d3c3')
      k.box(1.04, 2.56, 0.027, 0.19, 0.26, 0.006, 'metal:#343936')
      for (let i = 0; i < 6; i++) k.box(1.04, 2.46 + i * 0.04, 0.036, 0.19, 0.014, 0.025, 'metal:#89908a', 0.3)
    })
  )
}

// Geograph 6538112, 16 February 2019. Estimate ends by the parking
// apron and bend. Carry a single worn line round each fitted kerb.
function lines(k: Kit) {
  const way = region.roads.find((f) => f.id === 'w4235444')!
  for (const index of [0, 1]) {
    const section = roadSection(way, index)
    const { d, half, bends = [] } = section
    for (const side of [-1, 1]) {
      const start = index ? 0 : 4.8 / d
      const end = index ? (side < 0 ? 8.35 : 15.3) / d : 1
      const cuts = [start, ...bends.filter((t) => t > start && t < end), end]
      const mark = (t: number, u: number, width = 0.075, tint = 'marking:#cdb052') =>
        strip(k, section, side * (half - 0.22), side * (half - 0.22 - width), tint, -0.002, t, u)
      for (let i = 1; i < cuts.length; i++) {
        const a = cuts[i - 1],
          b = cuts[i]
        const worn = a + (b - a) * (0.41 + side * 0.16 + i * 0.07)
        mark(a, worn)
        mark(worn, worn + 0.1 / d, 0.036, 'marking:#a79767')
        mark(worn + 0.1 / d, b)
      }
    }
  }
}

export default {
  *paint(k) {
    vent(k)
    terrain(k, () => lines(k))
    pave(k, apron, -0.009, 'asphalt:#aaa5a1')
    yield
    for (const car of cars) parkedCar(k, car)
    yield
    for (const [, line, depth, height] of plan.walls) {
      if (depth > 1) thicket(k, line, depth, height, { sprays: 2 })
      else thicket(k, line, depth, height, { rough: 0.04, sprays: 9, size: Math.min(depth, 0.23) })
      yield
    }
  },
} satisfies Place
