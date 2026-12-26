import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { gardenWall } from '../placeParts'
import { thicket } from '../ruralParts'
import plan, { cars } from './plans/wellbrookBend'

// The wellbrookGround ribbon carries the paving to the foot of the hedge.
export default {
  *paint(k) {
    for (const [name, line, depth, height] of plan.walls) {
      if (name === 'hedge') thicket(k, line, depth, height, { rough: 0.12, sprays: 1.5, size: 0.49 })
      else gardenWall(k, line, height - 0.06, 'gault:#9e815b', 'stone:#c8ba9f', depth - 0.06)
    }
    yield
    for (const car of cars) parkedCar(k, { ...car, scale: 1, height: 1 })
  },
} satisfies Place
