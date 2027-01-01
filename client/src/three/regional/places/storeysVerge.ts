import { absolute, terrain } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { busStop } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { thicket } from '../ruralParts'
import { lamps, lowTrees, planting, stops } from './plans/storeysVerge'

// Hugh Venables, Switching the lights on Madingley Road, 21 September
// 2016. Keep the taller replacement lamp. The barriers were temporary.
// https://www.geograph.org.uk/photo/5158451
// Positions of the two Storey's Way bus stops, adjusted for the track.
// https://bustimes.org/stops/0500CCITY055 and /stops/0500CCITY054
// Tree species, hedge heights and spacing of the other lamps are estimated.
export default {
  *paint(k) {
    for (const line of planting) {
      thicket(k, line, 1.35, 1.65, { rough: 0.26, sprays: 4, core: ['#4f6737', '#526938', '#425633'] })
      yield
    }
    // The bank runs into dense lower branches in front of the flats.
    // Leave the photographed view of the pale gable between them.
    absolute(k, () => {
      for (const [x, z, height, crown] of lowTrees)
        leafyShrub(k, [x, k.ground(x, z) - 0.09, z], 0.81 * crown, 0.55 * height, foliage('#476430'), {
          seed: x,
          cards: 112,
          size: 0.96,
        })
    })
    yield
    for (const [p, yaw] of lamps) lampColumn(k, ...p, yaw, 9.8)
    terrain(k, () => {
      busStop(k, ...stops[0], -Math.PI / 2)
      busStop(k, ...stops[1], Math.PI / 2)
    })
  },
} satisfies Place
