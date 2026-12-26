import { pickets, shrubs } from '../bramptonGarden'
import type { Place } from '../placePainters'
import { back, front, pales } from './plans/bramptonGardensNorth'

const place: Place = {
  *paint(k) {
    yield* pickets(k, pales)
    yield* shrubs(k, front, 90)
    yield* shrubs(k, back, 46)
  },
}
export default place
