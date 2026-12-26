import { pairs } from '../catharineFences'
import { paintGardens } from '../catharineGardens'
import type { Place } from '../placePainters'
import { fences, plots, shrubs } from './plans/catharineGardensNorth'

const place: Place = {
  *paint(k) {
    yield* paintGardens(k, shrubs, [...fences, ...pairs(plots)])
  },
}
export default place
