import { plots, links } from '../deaconPlots'
import { deaconHouse } from '../deaconHomes'
import { lowerBay } from '../ploughmanHouses'
import type { Place } from '../placePainters'
import { paintYard, rails } from '../yardParts'
import { gardenRails } from '../deaconGardens'
import { yards } from './plans/deaconDrive'

const homes: NonNullable<Place['homes']> = {}
for (const plot of plots) {
  const link = links.find((l) => l.n === plot.n)
  homes[plot.id] = (k, f) => {
    deaconHouse(k, f, plot)
    if (link) lowerBay(k, link)
  }
}
export default {
  homes,
  *paint(k) {
    yield* paintYard(k, yards)
    for (const { line, height, tint } of gardenRails) {
      rails(k, line, height, tint, 'castConcrete:#c7bba4', 0.073)
      yield
    }
  },
} satisfies Place
