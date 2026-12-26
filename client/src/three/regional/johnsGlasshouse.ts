import { foundationLevel, roofProfiles } from '../foundations'
import { yawOf } from '../streetPlan'
import { glasshouse } from './botanicWestParts'
import type { Scenery } from './scenery'

// Glasshouse of St John's College behind the red wall on the drive from Northampton
// Street. The college ground survey of 2012 put it on the map as a glasshouse, building
// JOH061 of the university: https://www.openstreetmap.org/way/158932429
// It stands in a private yard and no photograph was found. The Environment Agency survey
// of 2022 looks through the glass on to benches 0.5 to 0.9 m high, with single returns
// of 2.6 m from the frame, so the ridge is set at 2.7 m. The brick base, the height of the
// eaves, the white bars and the door in the south-east end are estimates.
const size = { eaves: 1.65, ridge: 2.7 }

export const johnsGlasshouse: Scenery = {
  id: 'w158932429',
  paint(k, site) {
    // The long sides differ by 0.3 m and the ends by 0.5 m, so the house takes the mean.
    const [a, b, c, d] = site.points
    const middle = [0, 1].map((i) => (a[i] + b[i] + c[i] + d[i]) / 4)
    const span = (p: typeof a, q: typeof a) => Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at(middle[0], 0, middle[1], yawOf(c, b), () => {
      const long = (span(b, c) + span(d, a)) / 4,
        wide = (span(a, b) + span(c, d)) / 4
      glasshouse(k, { ...size, long, wide, plinth: 0.55, step: 0.7, brick: 'stock:#c7b18f', door: 'right' })
    })
    if (k.scope === 'district') roofProfiles.set(site, () => foundationLevel(site) + size.ridge)
  },
}
