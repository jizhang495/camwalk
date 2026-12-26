import { bins as drawBins, column as drawColumn, parked } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { laid, wallLamp } from '../richmondLay'
import { bins, bracket, cars, column } from './plans/johnsRoad'

// The photographs stand in plans/johnsRoad.ts and richmondStreets.ts.
export default {
  *paint(k) {
    yield* laid(k, 'johnsRoad')
    parked(k, cars.slice(0, 4))
    yield
    parked(k, cars.slice(4))
    yield
    drawBins(k, bins)
    drawColumn(k, column.at, column.yaw, 6)
    wallLamp(k, bracket.at, bracket.yaw, bracket.high)
  },
} satisfies Place
