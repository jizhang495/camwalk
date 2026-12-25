import type { StreetLife } from '../districtRoster'

// Jesus Lane from Park Street to Malcolm Street. Both pavements are narrow, so
// people walk alone and nobody stands still. Nobody walks at the Park Street end:
// the single walkers of the cast are all in sight of it.
export default {
  walks: [
    [2, 3.62, 1, 13.5, 0.2, 1.33, 1],
    [5, -3.62, 1.5, 19.5, 1.05, 1.2, 1],
  ],
  stops: [],
} satisfies StreetLife
