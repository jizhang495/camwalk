import type { Place } from '../placePainters'
import { footwayBack, forecourt } from '../footwayBack'
import { forecourts } from './plans/millRoadForecourts'

// The shops of the Broadway and its neighbours open straight onto the pavement. It is one surface
// from the kerb to the fronts in the photographs named in romseyMillRoad.ts, so the tarmac of the
// footway continues here. The line between public and private paving is not known.
export default {
  *paint(k) {
    for (const { side, from, to, fronts } of forecourts) {
      forecourt(k, footwayBack('w143755556', side, from, to), fronts, 'asphalt:#aaa6a0')
      yield
    }
  },
} satisfies Place
