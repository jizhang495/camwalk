import { rigid } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { wheeledBin } from '../yardParts'
import { bed, bins, court, on, strip } from './plans/geldartStreet'

// Shrubs under tall birches along the north side of Geldart Street, with the bins of the
// flats beside them. Seen on https://www.geograph.org.uk/photo/5309756 (13 March 2017) and
// https://www.geograph.org.uk/photo/734408 (23 March 2008). The place of each birch and
// shrub is an estimate from these two views. No picture shows the parking court of 19 and 20
// at the end of the service way, so its size is an estimate too.
const greens = ['#5f7d3f', '#7a8a4a', '#4f6d3c', '#6f6f45', '#54743f']

export default {
  *paint(k) {
    pave(k, court, 0.012, 'asphalt:#9d968f')
    pave(k, strip, 0.016, 'stone:#aca496')
    pave(k, bed, 0.02, 'aggregate:#5d4c3c')
    yield
    for (let i = 0; i < 15; i++) {
      const [x, z] = on(31.6 + i * 0.8, 5.55 + ((i * 7) % 4) * 0.3)
      const size = 1 + (((i * 5) % 6) - 2) * 0.09
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.05, z], 1.45 * size, 1.05 * size, foliage(greens[i % 5]), {
          seed: i * 1.7,
          size: 0.34,
          cards: 80,
        })
      )
      yield
    }
    for (const [[x, z], tint] of bins) wheeledBin(k, x, z, -Math.PI / 2, tint)
  },
} satisfies Place
