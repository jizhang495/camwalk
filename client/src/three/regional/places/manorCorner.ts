import { terrain } from '../../kit'
import { king, malcolmCorner } from '../kingStreetGround'
import { layRoad } from '../laidPavement'
import { kerb } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { tiled } from '../stationRoadParts'

// The photograph stands in plans/manorCorner.ts.
const place: Place = {
  *paint(k) {
    const { kerb: line, back, gutter } = malcolmCorner
    layRoad(k, gutter)
    tiled(k, [...line, ...back.slice().reverse()], 0.02, 'herringbone:#b3b1a9', king.yaw(60))
    terrain(k, () => kerb(k, { line, lift: line.map(() => 0.6) }, -1, false, 'stone:#b8babb'))
    yield
  },
}
export default place
