import { pairs } from '../catharineFences'
import { paintGardens } from '../catharineGardens'
import type { Place } from '../placePainters'
import { plots, shrubs } from './plans/catharineGardensMiddle'

const place: Place = {
  *paint(k) {
    yield* paintGardens(k, shrubs, pairs(plots))
  },
}
export default place
