import { lantern } from '../kiteFurniture'
import { bicycles, columns, fairLantern, poles } from '../kiteStreetPlan'
import { bikes, column, wirePole } from '../parkerFurniture'
import type { Place } from '../placePainters'

export default {
  *paint(k) {
    for (const { at, high, ends } of poles) {
      wirePole(k, at, ends, high)
      yield
    }
    for (const { at, yaw, high, black } of columns) column(k, at, yaw, high, black ? '#26282a' : undefined)
    lantern(k, fairLantern, -Math.PI / 2, 4.6)
    yield
    bikes(k, bicycles)
  },
} satisfies Place
