import type { Vec2 } from '../../../geo'
import { terrain } from '../../kit'
import { churchillDitch } from '../churchillDitch'
import { bollard } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { hedge, lampColumn, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import { wheeledBin } from '../yardParts'
import { bin, field, gardens, lamps, refuge } from './plans/churchillPlayingField'

// Hugh Venables, 17 December 2014, east along the path before Cowan Court.
// https://www.geograph.org.uk/photo/4350472
// N Chadwick, 14 January 2017, towards Hedgerley Close.
// https://www.geograph.org.uk/photo/5352613
// The low field hedges are described on p. 18 of the council's assessment.
// https://greatercambridgeplanning.org/media/sdse15zx/suburbs-and-approaches-madingley-road.pdf
// Environment Agency, TL4055, December 2019. The hollow is 0.3 to 0.75 m
// below the path and peters out near -1295. Estimate the overgrown edges,
// openings and depths of the hedges and the positions of the lamps.
const course: Vec2[] = [
  [-1185.6, -875.6],
  [-1198, -880.2],
  [-1210.8, -884.8],
  [-1234, -892.1],
  [-1246, -893.5],
  [-1258, -894.5],
  [-1280, -894.1],
  [-1294.3, -894.7],
]

export default {
  *paint(k) {
    yield* churchillDitch(k, course)
    for (const line of field) {
      hedge(k, line, 1.05, 0.82, '#758445')
      yield
    }
    for (const [i, line] of gardens.entries()) {
      if (i !== 1 && i !== 6 && i !== 9) hedge(k, line, 1.95, 1, '#455b33')
      else thicket(k, line, 1, 1.95, { sprays: 3, rough: 0.18, core: ['#415b34', '#425136', '#536435'] })
      yield
    }
    shrub(k, -1343.4, -877.98, 2.6, '#4b733b')
    shrub(k, -1340.6, -878.2, 2.1, '#426043')
    shrub(k, -1355.1, -877.8, 2.5, '#3c6038')
    wheeledBin(k, ...bin, 2.9, '#52595a')
    for (const [p, yaw] of lamps) lampColumn(k, ...p, yaw, 9.3)
    yield

    // Two ends of a pedestrian refuge just before Clerk Maxwell Road.
    // Keep the mapped path open between the noses. Exact lengths estimated.
    // https://files.cambridge.gov.uk/public/ldf/draft_submission/reps/27966%20-%20Access%20Strategy.pdf#page=6
    terrain(k, () => {
      for (const [x, z] of refuge) {
        k.cyl(x, 0.023, z, 0.58, 0.6, 0.114, 'stone:#a19882', 12)
        k.cyl(x, 0.079, z, 0.48, 0.48, 0.012, 'asphalt:#9a9890', 12)
        bollard(k, x, z, 1.22)
      }
    })
  },
} satisfies Place
