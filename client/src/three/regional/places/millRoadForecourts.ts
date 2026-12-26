import { terrain } from '../../kit'
import { millRoadPaving } from '../millRoadForecourts'
import type { Place } from '../placePainters'

// The shops of the Broadway and its neighbours open straight onto the pavement. It is one surface
// from the kerb to the fronts in the photographs named in romseyMillRoad.ts, so the tarmac of the
// footway continues here. The line between public and private paving is not known.
export default {
  *paint(k) {
    for (const run of millRoadPaving) {
      terrain(k, () => run((a, b, c) => k.tri(a, b, c, 'asphalt:#aaa6a0')))
      yield
    }
  },
} satisfies Place
