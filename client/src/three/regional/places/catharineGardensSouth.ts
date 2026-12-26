import { paintGardens } from '../catharineGardens'
import type { Place } from '../placePainters'
import { shrubs } from './plans/catharineGardensSouth'

const place: Place = {
  *paint(k) {
    yield* paintGardens(k, shrubs)
  },
}
export default place
