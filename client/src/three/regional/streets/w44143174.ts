import type { StreetStudy } from '../streetStudies'

// The north path w1113776304 separates from the carriageway west of
// the refuge. Keep the asphalt drops by the Observatory Drive gates.
// https://www.geograph.org.uk/photo/385373 (April 2007)
// https://www.geograph.org.uk/photo/5788369 (May 2018)
export default {
  tarmac: true,
  walks: [
    [0, 1, 'asphalt:#b69d8f'],
    [1, 1, 'asphalt:#b69d8f'],
    [2, 1, 'grass:#9aa26a'],
    [3, 1, 'grass:#9aa26a'],
  ],
  // The strips end on either side of the n13333546542 ramps and
  // beyond the dropped entrance to Observatory Drive.
  verges: [
    [0, 1, 31.13, 36.55],
    [1, 1, 3.92, 17.86],
  ],
} satisfies StreetStudy
