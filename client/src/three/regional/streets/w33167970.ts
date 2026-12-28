import type { StreetStudy } from '../streetStudies'

// The shared asphalt path w87281291 runs behind this kerb. N Chadwick's
// Kelvin House view shows a continuous warm-grey surface along the school.
// https://www.geograph.org.uk/photo/3922385 (12 January 2014).
// Estimate its continuation on this side as far as the next bend.
export default {
  walks: [[1, 1, 'asphalt:#aea39e']],
} satisfies StreetStudy
