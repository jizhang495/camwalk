import type { Place } from '../placePainters'
import { parkedCar } from '../parking'
import { pave } from '../placeParts'
import { bay, cars, first, pitch, rows } from './plans/stationCarPark'

// Cambridge station, east of the walking and cycle approach. See the 2023
// application 23/01474/FUL §2.1 on the existing surface car park:
// https://democracy.cambridge.gov.uk/documents/s63038/23-01474-FUL%20B2%20F2%20Devonshire%20Quarter.pdf
// Use the four service lanes in OSM at b4224293, with estimated bay widths,
// finish and occupancy. No proposed multi-storey deck or changes to the lanes.
export default {
  *paint(k) {
    const last = first + 10 * pitch
    const aisles = [0, 15.3, 31.35, 47.42]
    for (const [i, row] of rows.entries()) {
      pave(k, bay(first, last, aisles[i], aisles[i + 1]), -0.028, 'asphalt:#a4a29d')
      pave(k, bay(first, last, row - 4.9, row + 4.9), -0.009, 'asphalt:#a4a29d')
      for (let slot = 0; slot <= 10; slot++) {
        const u = first + slot * pitch
        for (const side of [-1, 1])
          pave(k, bay(u - 0.04, u + 0.04, row + side * 0.045, row + side * 4.88), -0.004, 'marking:#ece9dc')
      }
      pave(k, bay(first, last, row - 0.045, row + 0.045), -0.004, 'marking:#ece9dc')
      yield
    }
    for (const car of cars) {
      parkedCar(k, car)
      yield
    }
  },
} satisfies Place
