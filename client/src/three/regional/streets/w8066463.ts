import type { StreetStudy } from '../streetStudies'

// The walk along the west side of Graham Road turns in front of the balcony
// block. Estimate the width from the gap to the hedge and the service turn.
// https://www.rightmove.co.uk/house-prices/details/ba66d2f4-e933-4506-a758-cc712e8c27ff
// https://www.rightmove.co.uk/house-prices/details/725a708a-7d15-4428-85c4-e5f52167b180
export default {
  footway: 2.46,
  walks: [[0, 1, 'asphalt:#a87968']],
} satisfies StreetStudy
