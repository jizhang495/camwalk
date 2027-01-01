import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, forecourt, garden } from './plans/newnhamCoop'

// Two tall, narrow evergreens stand together at the junction between
// the buff flank and the lower white flats. The species is uncertain.
// https://www.geograph.org.uk/photo/7191671
// https://www.geograph.org.uk/photo/7353944
function evergreen(k: Kit, u: number, v: number, h: number) {
  const [x, z] = at(u, v)
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.84, z, 0.066, 0.094, 1.68, '#534534', 7)
    // A continuous taper above a broader, lower skirt.
    leafyShrub(k, [x, 0.49, z], 1.872, (h - 0.49) / 0.88, foliage('#638343'), {
      seed: 5 * u,
      cards: 416,
      size: 0.352,
    })
    leafyShrub(k, [x + 0.103, 0.287, z - 0.083], 2.018, 4.624, foliage('#546d36'), {
      seed: 7 * u,
      cards: 169,
      size: 0.299,
    })
  })
}

export default {
  *paint(k) {
    pave(k, [at(0.087, 0), at(0.087, 2.35), at(13.759, 2.05), at(13.759, 0)], 0.019, 'pavers:#aa795e')
    gardenWall(k, forecourt, 0.472, 'stock:#edf3e3', 'stone:#b1a186', 0.218)
    gardenWall(k, garden, 0.794, 'paintedStock:#f5ede3', 'stone:#b09c85', 0.222)
    thicket(k, [at(14.16, 1.329), at(16.612, 1.163)], 0.704, 1.459, { size: 0.255, sprays: 47 })
    yield
    evergreen(k, 17.431, 0.93, 6.975)
    evergreen(k, 18.074, 0.514, 7.088)
    yield
    thicket(k, [at(18.664, 0.661), at(20.873, 0.702)], 0.757, 1.41, { size: 0.317, sprays: 50 })
  },
} satisfies Place
