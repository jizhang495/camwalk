import { combinedBoathouse } from '../combinedBoathouse'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// South elevation of the Combined Colleges boathouse, looking from Riverside.
// https://www.e-architect.com/cambridge/combined-colleges-boathouse-in-cambridge
// https://www.ribaj.com/buildings/combined-colleges-boathouse-cambridge-rh-partnership-riba-awards-2017-east
// The slope and extent of both launching aprons follow the 16 Dec 2026
// local OSM riverbank, stopping short of the water itself.

export default {
  *paint(k) {
    // The light concrete flares to the west. Keep the workshop's full
    // opening clear at the river. See the adjoining edge in combinedApron.
    pave(
      k,
      [
        [1486.5, -821.6],
        [1514.6, -827.5],
        [1515.3, -816.22],
        [1511.9, -815.33],
        [1486.45, -809.69],
      ],
      -0.028,
      'aggregate:#d3c6ad'
    )
    yield
    pave(
      k,
      [
        [1539.8, -833.8],
        [1557.1, -838.1],
        [1559.31, -829.89],
        [1542.42, -823.98],
      ],
      -0.028,
      'flags:#b4b1a8'
    )
    yield

    combinedBoathouse(k)
  },
} satisfies Place
