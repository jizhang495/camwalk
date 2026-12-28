import type { Place } from '../placePainters'
import { along, gardenWall, pave } from '../placeParts'
import plan from './plans/saxonStreet'

// Ballard's view east (Geograph 1615910, 19 February 2009) shows white
// boundary walls with a red foot on the north and buff brick opposite.
// The latter is still visible in Chadwick's 7200253 (24 December 2021).
// Fyson's 3988291 (21 May 2014) shows the worn apron on Brookside.
// The wall heights, paving edges and extent of the yards are estimates.
const place: Place = {
  *paint(k) {
    // Stay just under the ramps, including the turn at Panton Street.
    const tar = 'asphalt:#aaa6a0'
    pave(
      k,
      [
        [348.85, 696],
        [349.23, 688.65],
        [352.9, 688.65],
        [353.46, 695.8],
      ],
      -0.025,
      tar
    )
    pave(
      k,
      [
        [351.22, 695.16],
        [351.06, 689.82],
        [352.91, 689.82],
        [353.46, 695.6],
      ],
      -0.018,
      'aggregate:#afa18a'
    )
    pave(
      k,
      [
        [349, 700.38],
        [350.9, 700.66],
        [351.01, 701.72],
        [349, 701.55],
      ],
      -0.025,
      tar
    )
    pave(
      k,
      [
        [457.55, 685.32],
        [459.26, 684.54],
        [460.26, 682.98],
        [462.38, 683.24],
        [462.02, 685.54],
        [457.55, 685.88],
      ],
      -0.025,
      tar
    )
    yield
    // A narrow hardstanding between the two north returns.
    pave(
      k,
      [
        [374.47, 692.8],
        [374.28, 689.56],
        [387.67, 688.6],
        [387.9, 691.68],
      ],
      -0.018,
      'aggregate:#988e7e'
    )
    for (const [name, line, , height] of plan.walls) {
      if (name === 'terrace') {
        gardenWall(k, line, height - 0.06, 'brick:#eaffff:#b6a591:0.55', 'brick:#8b7565', 0.2)
      } else {
        gardenWall(k, line, height - 0.06, 'paintedStock:#e4dfd7', 'brick:#9a6757', 0.2)
        along(k, line, 3, (size) => k.box(0, 0.14, 0, size, 0.51, 0.22, 'paintedStock:#934d45'))
      }
      yield
    }
  },
}
export default place
