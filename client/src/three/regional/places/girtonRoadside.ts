import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import { copse, exchange, station } from './plans/girtonRoadside'

// The drives at Girton Telephone Exchange and Girton Service Station.
// https://www.geograph.org.uk/photo/5151517 (3 June 2016)
// https://www.geograph.org.uk/photo/1849562 (9 May 2010)
const place: Place = {
  *paint(k) {
    thicket(k, exchange, 2.1, 3, { rough: 0.31, sprays: 2.6, size: 1.3 })
    yield
    thicket(k, copse, 2.2, 3.6, { rough: 0.35, sprays: 1.8, size: 1.5 })
    yield
    thicket(k, station, 1.5, 2.6, { rough: 0.19, sprays: 3.2, size: 0.95 })
  },
}
export default place
